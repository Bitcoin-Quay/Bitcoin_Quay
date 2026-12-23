use std::net::SocketAddr;
use std::path::PathBuf;

use quay::console::ConsoleError;
use quay::console::http::{
    AppState, ServiceConfig, parse_bind, parse_node_rpc, parse_origin, router,
};
use quay::console::store::{BootstrapSecrets, Store, bootstrap, credit_union_profile};

#[tokio::main]
async fn main() {
    match run().await {
        Ok(()) => {}
        Err(err) => {
            let body = match err {
                ConsoleError::BadRequest { message, .. }
                | ConsoleError::Unauthorized { message, .. }
                | ConsoleError::Forbidden { message, .. }
                | ConsoleError::NotFound { message, .. }
                | ConsoleError::Conflict { message, .. }
                | ConsoleError::Unavailable { message, .. } => message,
            };
            eprintln!("{body}");
            std::process::exit(2);
        }
    }
}

async fn run() -> Result<(), ConsoleError> {
    let args: Vec<String> = std::env::args().skip(1).collect();
    match args.first().map(String::as_str) {
        Some("init") => {
            let opts = InitOpts::parse(&args[1..])?;
            let profile = if let Some(ref path) = opts.profile {
                quay::Profile::load(path).map_err(|_| {
                    ConsoleError::unavailable("profile", "credit-union profile is missing.")
                })?
            } else {
                credit_union_profile()?
            };
            let secrets = load_secrets(&opts)?;
            bootstrap(opts.data_dir.join("lab.sqlite"), profile, &secrets)?;
            Ok(())
        }
        Some("serve") => {
            let opts = ServeOpts::parse(&args[1..])?;
            let store = Store::open(opts.data_dir.join("lab.sqlite"))?;
            let config = ServiceConfig::bind_loopback(opts.bind, opts.origin, opts.node_rpc)?;
            let listener = tokio::net::TcpListener::bind(config.bind)
                .await
                .map_err(|_| {
                    ConsoleError::unavailable("bind", "The lab service could not bind loopback.")
                })?;
            let app = router(AppState { store, config });
            axum::serve(listener, app)
                .await
                .map_err(|_| ConsoleError::unavailable("serve", "The lab service stopped."))?;
            Ok(())
        }
        _ => Err(ConsoleError::bad_request(
            "usage",
            "usage: quay-console-service <init|serve> [options]",
        )),
    }
}

struct InitOpts {
    data_dir: PathBuf,
    profile: Option<PathBuf>,
    secrets_file: Option<PathBuf>,
}

impl InitOpts {
    fn parse(args: &[String]) -> Result<Self, ConsoleError> {
        let mut data_dir = None;
        let mut profile = None;
        let mut secrets_file = None;
        let mut i = 0;
        while i < args.len() {
            match args[i].as_str() {
                "--data-dir" => {
                    data_dir = Some(PathBuf::from(need(args, i + 1)?));
                    i += 2;
                }
                "--profile" => {
                    profile = Some(PathBuf::from(need(args, i + 1)?));
                    i += 2;
                }
                "--secrets-file" => {
                    secrets_file = Some(PathBuf::from(need(args, i + 1)?));
                    i += 2;
                }
                other => {
                    return Err(ConsoleError::bad_request(
                        "usage",
                        format!("unknown flag {other}"),
                    ));
                }
            }
        }
        Ok(Self {
            data_dir: data_dir
                .ok_or_else(|| ConsoleError::bad_request("usage", "--data-dir is required"))?,
            profile,
            secrets_file,
        })
    }
}

fn load_secrets(opts: &InitOpts) -> Result<BootstrapSecrets, ConsoleError> {
    if let Some(path) = &opts.secrets_file {
        let text = std::fs::read_to_string(path).map_err(|_| {
            ConsoleError::unavailable("secrets", "Lab secrets file could not be read.")
        })?;
        return parse_secrets_file(&text);
    }
    Ok(BootstrapSecrets {
        maker: std::env::var("QUAY_LAB_MAKER_SECRET").map_err(|_| {
            ConsoleError::bad_request(
                "usage",
                "--secrets-file or QUAY_LAB_MAKER_SECRET is required",
            )
        })?,
        checker: std::env::var("QUAY_LAB_CHECKER_SECRET").map_err(|_| {
            ConsoleError::bad_request("usage", "QUAY_LAB_CHECKER_SECRET is required")
        })?,
        viewer: std::env::var("QUAY_LAB_VIEWER_SECRET").map_err(|_| {
            ConsoleError::bad_request("usage", "QUAY_LAB_VIEWER_SECRET is required")
        })?,
    })
}

fn parse_secrets_file(text: &str) -> Result<BootstrapSecrets, ConsoleError> {
    let mut maker = None;
    let mut checker = None;
    let mut viewer = None;
    for line in text.lines() {
        let line = line.trim();
        if line.is_empty() || line.starts_with('#') {
            continue;
        }
        if let Some((key, value)) = line.split_once('=') {
            match key.trim() {
                "MAKER_SECRET" => maker = Some(value.trim().to_string()),
                "CHECKER_SECRET" => checker = Some(value.trim().to_string()),
                "VIEWER_SECRET" => viewer = Some(value.trim().to_string()),
                _ => {}
            }
        }
    }
    Ok(BootstrapSecrets {
        maker: maker.ok_or_else(|| {
            ConsoleError::bad_request("usage", "MAKER_SECRET is missing from the secrets file")
        })?,
        checker: checker.ok_or_else(|| {
            ConsoleError::bad_request("usage", "CHECKER_SECRET is missing from the secrets file")
        })?,
        viewer: viewer.ok_or_else(|| {
            ConsoleError::bad_request("usage", "VIEWER_SECRET is missing from the secrets file")
        })?,
    })
}

struct ServeOpts {
    data_dir: PathBuf,
    bind: SocketAddr,
    origin: String,
    node_rpc: Option<SocketAddr>,
}

impl ServeOpts {
    fn parse(args: &[String]) -> Result<Self, ConsoleError> {
        let mut data_dir = None;
        let mut bind = "127.0.0.1:8787".to_string();
        let mut origin = "http://127.0.0.1:3100".to_string();
        let mut node_rpc = None;
        let mut i = 0;
        while i < args.len() {
            match args[i].as_str() {
                "--data-dir" => {
                    data_dir = Some(PathBuf::from(need(args, i + 1)?));
                    i += 2;
                }
                "--bind" => {
                    bind = need(args, i + 1)?.to_string();
                    i += 2;
                }
                "--origin" => {
                    origin = need(args, i + 1)?.to_string();
                    i += 2;
                }
                "--node-rpc" => {
                    node_rpc = Some(parse_node_rpc(need(args, i + 1)?)?);
                    i += 2;
                }
                other => {
                    return Err(ConsoleError::bad_request(
                        "usage",
                        format!("unknown flag {other}"),
                    ));
                }
            }
        }
        Ok(Self {
            data_dir: data_dir
                .ok_or_else(|| ConsoleError::bad_request("usage", "--data-dir is required"))?,
            bind: parse_bind(&bind)?,
            origin: parse_origin(&origin)?,
            node_rpc,
        })
    }
}

fn need(args: &[String], index: usize) -> Result<&str, ConsoleError> {
    args.get(index)
        .map(String::as_str)
        .ok_or_else(|| ConsoleError::bad_request("usage", "missing flag value"))
}
