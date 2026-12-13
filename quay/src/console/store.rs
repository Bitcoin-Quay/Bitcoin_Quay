use std::path::{Path, PathBuf};
use std::time::Duration;

use rusqlite::{Connection, OptionalExtension, TransactionBehavior, params};
use sha2::{Digest, Sha256};

use crate::console::error::ConsoleError;
use crate::types::{Actor, Role};
use crate::{Ledger, Profile};

pub const PROFILE_NAME: &str = "credit-union";
pub const ACTOR_MAKER: &str = "lab-maker";
pub const ACTOR_CHECKER: &str = "lab-checker";
pub const ACTOR_VIEWER: &str = "lab-viewer";
const SESSION_TTL_SECS: i64 = 8 * 60 * 60;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum LabRole {
    Maker,
    Checker,
    Viewer,
}

impl LabRole {
    pub fn parse(value: &str) -> Result<Self, ConsoleError> {
        match value {
            "maker" => Ok(Self::Maker),
            "checker" => Ok(Self::Checker),
            "viewer" => Ok(Self::Viewer),
            "compliance" | "examiner" | "service" => Err(ConsoleError::forbidden(
                "role_not_in_lab",
                "This lab uses Maker, Checker, and Viewer only.",
            )),
            _ => Err(ConsoleError::bad_request(
                "invalid_role",
                "Role must be maker, checker, or viewer.",
            )),
        }
    }

    pub fn as_str(self) -> &'static str {
        match self {
            Self::Maker => "maker",
            Self::Checker => "checker",
            Self::Viewer => "viewer",
        }
    }

    pub fn cookie_name(self) -> &'static str {
        match self {
            Self::Maker => "quay_lab_maker",
            Self::Checker => "quay_lab_checker",
            Self::Viewer => "quay_lab_viewer",
        }
    }

    pub fn actor_id(self) -> &'static str {
        match self {
            Self::Maker => ACTOR_MAKER,
            Self::Checker => ACTOR_CHECKER,
            Self::Viewer => ACTOR_VIEWER,
        }
    }

    pub fn kernel(self) -> Role {
        match self {
            Self::Maker => Role::Maker,
            Self::Checker => Role::Checker,
            Self::Viewer => Role::Viewer,
        }
    }

    pub fn actor(self) -> Actor {
        crate::actor(self.actor_id(), self.kernel())
    }

    pub fn all() -> [Self; 3] {
        [Self::Maker, Self::Checker, Self::Viewer]
    }
}

#[derive(Debug, Clone)]
pub struct Session {
    pub role: LabRole,
    pub actor_id: String,
    pub csrf: String,
}

#[derive(Debug, Clone)]
pub struct Snapshot {
    pub revision: u64,
    pub ledger: Ledger,
    pub report: crate::VerifyReport,
}

#[derive(Clone, Debug)]
pub struct Store {
    path: PathBuf,
}

#[derive(Debug, Clone)]
pub struct BootstrapSecrets {
    pub maker: String,
    pub checker: String,
    pub viewer: String,
}

pub fn credit_union_profile() -> Result<Profile, ConsoleError> {
    let path = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("profiles/credit-union.toml");
    Profile::load(&path)
        .map_err(|_| ConsoleError::unavailable("profile", "credit-union profile is missing."))
}

pub fn bootstrap(
    db_path: impl AsRef<Path>,
    profile: Profile,
    secrets: &BootstrapSecrets,
) -> Result<Store, ConsoleError> {
    if profile.name != PROFILE_NAME {
        return Err(ConsoleError::bad_request(
            "profile_locked",
            "This lab is locked to the credit-union profile.",
        ));
    }
    if secrets.maker == secrets.checker
        || secrets.maker == secrets.viewer
        || secrets.checker == secrets.viewer
    {
        return Err(ConsoleError::bad_request(
            "secrets_not_unique",
            "Each lab role needs its own secret.",
        ));
    }
    for secret in [&secrets.maker, &secrets.checker, &secrets.viewer] {
        if secret.trim().len() < 12 {
            return Err(ConsoleError::bad_request(
                "secret_too_short",
                "Lab secrets must be at least 12 characters.",
            ));
        }
    }

    if let Some(parent) = db_path.as_ref().parent() {
        std::fs::create_dir_all(parent).map_err(|_| {
            ConsoleError::unavailable("store", "The lab store could not be created.")
        })?;
    }

    let store = Store {
        path: db_path.as_ref().to_path_buf(),
    };
    let conn = store.connect()?;
    conn.execute_batch(
        "
        PRAGMA journal_mode = WAL;
        PRAGMA foreign_keys = ON;
        CREATE TABLE IF NOT EXISTS meta (
            id INTEGER PRIMARY KEY CHECK (id = 1),
            profile_name TEXT NOT NULL CHECK (profile_name = 'credit-union'),
            created_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS snapshot (
            id INTEGER PRIMARY KEY CHECK (id = 1),
            revision INTEGER NOT NULL,
            ledger_json TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS credentials (
            role TEXT PRIMARY KEY CHECK (role IN ('maker', 'checker', 'viewer')),
            actor_id TEXT NOT NULL UNIQUE,
            salt_hex TEXT NOT NULL,
            secret_hash TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS sessions (
            token_hash TEXT PRIMARY KEY,
            role TEXT NOT NULL,
            actor_id TEXT NOT NULL,
            csrf_hash TEXT NOT NULL,
            created_at TEXT NOT NULL,
            expires_at TEXT NOT NULL
        );
        ",
    )
    .map_err(|_| ConsoleError::unavailable("store", "The lab store could not be created."))?;

    let ledger = Ledger::from_profile(profile);
    ledger.verify().map_err(ConsoleError::from_kernel)?;
    let json = ledger.to_json().map_err(ConsoleError::from_kernel)?;
    let now = rfc3339_utc();
    conn.execute(
        "INSERT OR REPLACE INTO meta (id, profile_name, created_at) VALUES (1, ?1, ?2)",
        params![PROFILE_NAME, now],
    )
    .map_err(|_| ConsoleError::unavailable("store", "The lab store could not be created."))?;
    conn.execute(
        "INSERT OR REPLACE INTO snapshot (id, revision, ledger_json) VALUES (1, 0, ?1)",
        params![json],
    )
    .map_err(|_| ConsoleError::unavailable("store", "The lab store could not be created."))?;
    conn.execute("DELETE FROM credentials", [])
        .map_err(|_| ConsoleError::unavailable("store", "The lab store could not be created."))?;
    conn.execute("DELETE FROM sessions", [])
        .map_err(|_| ConsoleError::unavailable("store", "The lab store could not be created."))?;

    for (role, secret) in [
        (LabRole::Maker, secrets.maker.as_str()),
        (LabRole::Checker, secrets.checker.as_str()),
        (LabRole::Viewer, secrets.viewer.as_str()),
    ] {
        let salt = random_bytes::<16>();
        let hash = hash_secret(secret, &salt);
        conn.execute(
            "INSERT INTO credentials (role, actor_id, salt_hex, secret_hash) VALUES (?1, ?2, ?3, ?4)",
            params![role.as_str(), role.actor_id(), to_hex(&salt), hash],
        )
        .map_err(|_| ConsoleError::unavailable("store", "The lab store could not be created."))?;
    }
    Ok(store)
}

impl Store {
    pub fn open(db_path: impl AsRef<Path>) -> Result<Self, ConsoleError> {
        let store = Self {
            path: db_path.as_ref().to_path_buf(),
        };
        let conn = store.connect()?;
        let profile_name: String = conn
            .query_row("SELECT profile_name FROM meta WHERE id = 1", [], |row| {
                row.get(0)
            })
            .map_err(|_| ConsoleError::unavailable("store", "The lab has not been initialized."))?;
        if profile_name != PROFILE_NAME {
            return Err(ConsoleError::unavailable(
                "profile_locked",
                "This lab is locked to the credit-union profile.",
            ));
        }
        drop(conn);
        let _ = store.read_verified()?;
        Ok(store)
    }

    pub fn path(&self) -> &Path {
        &self.path
    }

    pub fn roles_ready(&self) -> Result<bool, ConsoleError> {
        let conn = self.connect()?;
        let count: i64 = conn
            .query_row("SELECT COUNT(*) FROM credentials", [], |row| row.get(0))
            .map_err(|_| ConsoleError::unavailable("store", "The lab store is unavailable."))?;
        Ok(count == 3)
    }

    pub fn plaintext_secret_present(&self) -> Result<bool, ConsoleError> {
        let conn = self.connect()?;
        let mut stmt = conn
            .prepare("SELECT salt_hex, secret_hash FROM credentials")
            .map_err(|_| ConsoleError::unavailable("store", "The lab store is unavailable."))?;
        let rows = stmt
            .query_map([], |row| {
                Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?))
            })
            .map_err(|_| ConsoleError::unavailable("store", "The lab store is unavailable."))?;
        for row in rows {
            let (salt, hash) = row
                .map_err(|_| ConsoleError::unavailable("store", "The lab store is unavailable."))?;
            if salt.len() != 32 || hash.len() != 64 {
                return Ok(true);
            }
        }
        Ok(false)
    }

    pub fn read_verified(&self) -> Result<Snapshot, ConsoleError> {
        let conn = self.connect()?;
        read_verified_conn(&conn)
    }

    /// Apply a kernel `change` inside `BEGIN IMMEDIATE`. Returns the value
    /// together with the committed revision, or leaves the snapshot unchanged.
    pub fn transact<F, T>(&self, change: F) -> Result<(T, u64), ConsoleError>
    where
        F: FnOnce(&mut Ledger) -> Result<T, ConsoleError>,
    {
        let mut conn = self.connect()?;
        let tx = conn
            .transaction_with_behavior(TransactionBehavior::Immediate)
            .map_err(|_| ConsoleError::conflict("busy", "The lab store is busy. Retry."))?;
        let outcome = (|| {
            let snapshot = read_verified_conn(&tx)?;
            let mut ledger = snapshot.ledger;
            let value = change(&mut ledger)?;
            ledger.verify().map_err(ConsoleError::from_kernel)?;
            let json = ledger.to_json().map_err(ConsoleError::from_kernel)?;
            let next_revision = snapshot.revision + 1;
            tx.execute(
                "UPDATE snapshot SET revision = ?1, ledger_json = ?2 WHERE id = 1",
                params![next_revision as i64, json],
            )
            .map_err(|_| ConsoleError::unavailable("store", "The lab store is unavailable."))?;
            Ok((value, next_revision))
        })();
        match outcome {
            Ok(value) => {
                tx.commit().map_err(|_| {
                    ConsoleError::unavailable("store", "The lab store is unavailable.")
                })?;
                Ok(value)
            }
            Err(err) => {
                let _ = tx.rollback();
                Err(err)
            }
        }
    }

    pub fn authenticate(&self, role: LabRole, secret: &str) -> Result<Actor, ConsoleError> {
        let conn = self.connect()?;
        let row: Option<(String, String, String)> = conn
            .query_row(
                "SELECT actor_id, salt_hex, secret_hash FROM credentials WHERE role = ?1",
                params![role.as_str()],
                |row| Ok((row.get(0)?, row.get(1)?, row.get(2)?)),
            )
            .optional()
            .map_err(|_| ConsoleError::unavailable("store", "The lab store is unavailable."))?;
        let Some((actor_id, salt_hex, expected)) = row else {
            return Err(ConsoleError::unauthorized(
                "unauthenticated",
                "Sign in with a lab role secret.",
            ));
        };
        let salt = from_hex(&salt_hex)
            .ok_or_else(|| ConsoleError::unavailable("store", "The lab store is unavailable."))?;
        let actual = hash_secret(secret, &salt);
        if !constant_eq(&actual, &expected) {
            return Err(ConsoleError::unauthorized(
                "unauthenticated",
                "Sign in with a lab role secret.",
            ));
        }
        Ok(Actor {
            id: actor_id,
            role: role.kernel(),
        })
    }

    pub fn create_session(&self, role: LabRole) -> Result<(String, Session), ConsoleError> {
        let token = to_hex(&random_bytes::<32>());
        let csrf = to_hex(&random_bytes::<32>());
        let now = chrono::Utc::now();
        let expires = now + chrono::Duration::seconds(SESSION_TTL_SECS);
        let conn = self.connect()?;
        conn.execute(
            "DELETE FROM sessions WHERE role = ?1",
            params![role.as_str()],
        )
        .map_err(|_| ConsoleError::unavailable("store", "The lab store is unavailable."))?;
        conn.execute(
            "INSERT INTO sessions (token_hash, role, actor_id, csrf_hash, created_at, expires_at)
             VALUES (?1, ?2, ?3, ?4, ?5, ?6)",
            params![
                sha256_hex(token.as_bytes()),
                role.as_str(),
                role.actor_id(),
                csrf,
                now.to_rfc3339_opts(chrono::SecondsFormat::Secs, true),
                expires.to_rfc3339_opts(chrono::SecondsFormat::Secs, true),
            ],
        )
        .map_err(|_| ConsoleError::unavailable("store", "The lab store is unavailable."))?;
        Ok((
            token,
            Session {
                role,
                actor_id: role.actor_id().to_string(),
                csrf,
            },
        ))
    }

    pub fn lookup_session(&self, token: &str) -> Result<Session, ConsoleError> {
        let conn = self.connect()?;
        let row: Option<(String, String, String, String)> = conn
            .query_row(
                "SELECT role, actor_id, csrf_hash, expires_at FROM sessions WHERE token_hash = ?1",
                params![sha256_hex(token.as_bytes())],
                |row| Ok((row.get(0)?, row.get(1)?, row.get(2)?, row.get(3)?)),
            )
            .optional()
            .map_err(|_| ConsoleError::unavailable("store", "The lab store is unavailable."))?;
        let Some((role, actor_id, csrf_hash, expires_at)) = row else {
            return Err(ConsoleError::unauthorized(
                "unauthenticated",
                "Sign in with a lab role secret.",
            ));
        };
        if expires_at < rfc3339_utc() {
            let _ = conn.execute(
                "DELETE FROM sessions WHERE token_hash = ?1",
                params![sha256_hex(token.as_bytes())],
            );
            return Err(ConsoleError::unauthorized(
                "unauthenticated",
                "Sign in with a lab role secret.",
            ));
        }
        Ok(Session {
            role: LabRole::parse(&role)?,
            actor_id,
            csrf: csrf_hash,
        })
    }

    pub fn csrf_ok(&self, session: &Session, csrf: &str) -> bool {
        constant_eq(csrf, &session.csrf)
    }

    pub fn delete_session(&self, token: &str) -> Result<(), ConsoleError> {
        let conn = self.connect()?;
        conn.execute(
            "DELETE FROM sessions WHERE token_hash = ?1",
            params![sha256_hex(token.as_bytes())],
        )
        .map_err(|_| ConsoleError::unavailable("store", "The lab store is unavailable."))?;
        Ok(())
    }

    pub fn review_reference_taken(&self, reference: &str) -> Result<bool, ConsoleError> {
        let snapshot = self.read_verified()?;
        Ok(snapshot
            .ledger
            .intents()
            .iter()
            .any(|intent| intent.vendor_decision_id.as_deref() == Some(reference)))
    }

    fn connect(&self) -> Result<Connection, ConsoleError> {
        let conn = Connection::open(&self.path)
            .map_err(|_| ConsoleError::unavailable("store", "The lab store is unavailable."))?;
        conn.busy_timeout(Duration::from_secs(5))
            .map_err(|_| ConsoleError::unavailable("store", "The lab store is unavailable."))?;
        conn.execute_batch("PRAGMA foreign_keys = ON; PRAGMA journal_mode = WAL;")
            .map_err(|_| ConsoleError::unavailable("store", "The lab store is unavailable."))?;
        Ok(conn)
    }
}

fn read_verified_conn(conn: &Connection) -> Result<Snapshot, ConsoleError> {
    let (revision, json): (i64, String) = conn
        .query_row(
            "SELECT revision, ledger_json FROM snapshot WHERE id = 1",
            [],
            |row| Ok((row.get(0)?, row.get(1)?)),
        )
        .map_err(|_| ConsoleError::unavailable("store", "The lab snapshot is missing."))?;
    let ledger = Ledger::from_json(&json).map_err(|_| {
        ConsoleError::unavailable(
            "evidence_mismatch",
            "The lab snapshot does not verify. Fail closed.",
        )
    })?;
    let report = ledger.verify().map_err(|_| {
        ConsoleError::unavailable(
            "evidence_mismatch",
            "The lab snapshot does not verify. Fail closed.",
        )
    })?;
    if ledger.profile_name() != PROFILE_NAME {
        return Err(ConsoleError::unavailable(
            "profile_locked",
            "This lab is locked to the credit-union profile.",
        ));
    }
    Ok(Snapshot {
        revision: u64::try_from(revision).unwrap_or(0),
        ledger,
        report,
    })
}

pub fn rfc3339_utc() -> String {
    chrono::Utc::now().to_rfc3339_opts(chrono::SecondsFormat::Secs, true)
}

fn hash_secret(secret: &str, salt: &[u8]) -> String {
    let mut hasher = Sha256::new();
    hasher.update(b"quay-lab-v1");
    hasher.update(salt);
    hasher.update(secret.as_bytes());
    to_hex(&hasher.finalize())
}

fn sha256_hex(bytes: &[u8]) -> String {
    to_hex(&Sha256::digest(bytes))
}

fn random_bytes<const N: usize>() -> [u8; N] {
    let mut bytes = [0u8; N];
    rand::RngCore::fill_bytes(&mut rand::thread_rng(), &mut bytes);
    bytes
}

fn to_hex(bytes: &[u8]) -> String {
    let mut out = String::with_capacity(bytes.len() * 2);
    for byte in bytes {
        out.push_str(&format!("{byte:02x}"));
    }
    out
}

fn from_hex(text: &str) -> Option<Vec<u8>> {
    if !text.len().is_multiple_of(2) {
        return None;
    }
    (0..text.len())
        .step_by(2)
        .map(|i| u8::from_str_radix(text.get(i..i + 2)?, 16).ok())
        .collect()
}

fn constant_eq(a: &str, b: &str) -> bool {
    if a.len() != b.len() {
        return false;
    }
    a.bytes()
        .zip(b.bytes())
        .fold(0u8, |acc, (x, y)| acc | (x ^ y))
        == 0
}
