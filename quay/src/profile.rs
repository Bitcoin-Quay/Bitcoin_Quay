use std::collections::BTreeSet;
use std::fs;
use std::path::Path;

use serde::Deserialize;

use crate::error::QuayError;
use crate::types::{ActionKind, Threshold};

pub const ALPHA_STABLE_CHANNELS: &str = "stable-channels";
/// Espresso PQSB vault lane. SegWit one-time locks only; spends stay refused
/// until a later activation.
pub const ALPHA_PQSB: &str = "pqsb";
/// Liquid read-only beachhead. L-BTC is not `sat`.
pub const ALPHA_LIQUID: &str = "liquid";
/// Ark read-only beachhead. VTXOs are not `sat`.
pub const ALPHA_ARK: &str = "ark";
/// Rootstock rBTC read-only beachhead. rBTC is not `sat`.
pub const ALPHA_ROOTSTOCK: &str = "rootstock";
/// Ethereum WBTC read-only beachhead. WBTC is not `sat`.
pub const ALPHA_WBTC_ETH: &str = "wbtc-eth";
pub const KNOWN_ALPHA_FEATURES: &[&str] = &[
    ALPHA_STABLE_CHANNELS,
    ALPHA_PQSB,
    ALPHA_LIQUID,
    ALPHA_ARK,
    ALPHA_ROOTSTOCK,
    ALPHA_WBTC_ETH,
];
/// Reserved for the Stable Channels door until a dollar rail is activated.
pub const UNIT_USD: &str = "usd";
pub const UNIT_LBTC: &str = "lbtc";
pub const UNIT_VTXO: &str = "vtxo";
pub const UNIT_RBTC: &str = "rbtc";
pub const UNIT_WBTC: &str = "wbtc";

fn reserved_unit_alpha(unit: &str) -> Option<&'static str> {
    match unit {
        UNIT_USD => Some(ALPHA_STABLE_CHANNELS),
        UNIT_LBTC => Some(ALPHA_LIQUID),
        UNIT_VTXO => Some(ALPHA_ARK),
        UNIT_RBTC => Some(ALPHA_ROOTSTOCK),
        UNIT_WBTC => Some(ALPHA_WBTC_ETH),
        _ => None,
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct CrosswalkEntry {
    pub control: String,
    pub criteria: String,
}

#[derive(Debug, Clone, PartialEq, Eq, serde::Serialize, serde::Deserialize)]
pub struct MiningLimits {
    pub device_class: String,
    pub max_mainnet_devices: u32,
    pub max_signet_devices: u32,
    pub max_testnet_devices: u32,
    pub max_regtest_devices: u32,
    pub commons_pool_networks: Vec<String>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Profile {
    pub name: String,
    pub mask_member_data: bool,
    pub require_vendor_decision_id: bool,
    pub allowed_kinds: Vec<ActionKind>,
    pub connectors: Vec<String>,
    pub destinations: Vec<String>,
    pub units: Vec<String>,
    pub alpha_features: Vec<String>,
    pub thresholds: Vec<Threshold>,
    pub crosswalk: Vec<CrosswalkEntry>,
    pub mining: Option<MiningLimits>,
}

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
struct ProfileFile {
    name: String,
    mask_member_data: bool,
    require_vendor_decision_id: bool,
    allowed_kinds: Vec<ActionKind>,
    connectors: Vec<String>,
    #[serde(default)]
    destinations: Vec<String>,
    #[serde(default)]
    units: Vec<String>,
    #[serde(default)]
    alpha_features: Vec<String>,
    #[serde(default)]
    thresholds: Vec<ThresholdFile>,
    #[serde(default)]
    attestation: bool,
    #[serde(default)]
    crosswalk: Vec<CrosswalkFile>,
    #[serde(default)]
    mining: Option<MiningLimits>,
}

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
struct ThresholdFile {
    unit: String,
    amount_minor: u64,
}

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
struct CrosswalkFile {
    control: String,
    criteria: String,
}

impl Profile {
    pub fn from_toml_str(text: &str) -> Result<Self, QuayError> {
        let file: ProfileFile =
            toml::from_str(text).map_err(|err| QuayError::Profile(err.to_string()))?;
        if file.attestation {
            return Err(QuayError::AttestationClaim);
        }
        if file.name.trim().is_empty() {
            return Err(QuayError::Profile("name is empty".to_string()));
        }
        let lists_mining = crate::mining::profile_lists_mining_connector(&file.connectors);
        if lists_mining && file.mining.is_none() {
            return Err(QuayError::MiningProfileMissing);
        }
        crate::mempool::validate_mint_explorer_profile(&file.connectors)?;

        unique("destinations", &file.destinations)?;
        for name in &file.destinations {
            if !is_destination_name(name) {
                return Err(QuayError::Profile(format!(
                    "destination `{name}` must be a kebab-case name of two or more words, at most 32 characters. Addresses and invoices are not destinations."
                )));
            }
        }

        unique("alpha_features", &file.alpha_features)?;
        for feature in &file.alpha_features {
            if !KNOWN_ALPHA_FEATURES.contains(&feature.as_str()) {
                return Err(QuayError::Profile(format!(
                    "alpha feature `{feature}` is not known"
                )));
            }
        }

        unique("units", &file.units)?;
        for unit in &file.units {
            if !is_unit_name(unit) {
                return Err(QuayError::Profile(format!(
                    "unit `{unit}` must be 2 to 8 lowercase letters"
                )));
            }
            if let Some(feature) = reserved_unit_alpha(unit)
                && !file.alpha_features.iter().any(|listed| listed == feature)
            {
                return Err(QuayError::Profile(format!(
                    "unit `{unit}` is reserved for the `{feature}` alpha feature"
                )));
            }
        }

        let mut threshold_units = BTreeSet::new();
        for threshold in &file.thresholds {
            if !file.units.contains(&threshold.unit) {
                return Err(QuayError::Profile(format!(
                    "threshold unit `{}` is not in units",
                    threshold.unit
                )));
            }
            if threshold.amount_minor == 0 {
                return Err(QuayError::Profile(format!(
                    "threshold for `{}` must be greater than zero",
                    threshold.unit
                )));
            }
            if !threshold_units.insert(threshold.unit.clone()) {
                return Err(QuayError::Profile(format!(
                    "unit `{}` has more than one threshold",
                    threshold.unit
                )));
            }
        }

        Ok(Self {
            name: file.name,
            mask_member_data: file.mask_member_data,
            require_vendor_decision_id: file.require_vendor_decision_id,
            allowed_kinds: file.allowed_kinds,
            connectors: file.connectors,
            destinations: file.destinations,
            units: file.units,
            alpha_features: file.alpha_features,
            thresholds: file
                .thresholds
                .into_iter()
                .map(|threshold| Threshold {
                    unit: threshold.unit,
                    amount_minor: threshold.amount_minor,
                })
                .collect(),
            crosswalk: file
                .crosswalk
                .into_iter()
                .map(|entry| CrosswalkEntry {
                    control: entry.control,
                    criteria: entry.criteria,
                })
                .collect(),
            mining: file.mining,
        })
    }

    pub fn load(path: impl AsRef<Path>) -> Result<Self, QuayError> {
        let text = fs::read_to_string(path.as_ref())?;
        Self::from_toml_str(&text)
    }

    pub fn alpha_enabled(&self, feature: &str) -> bool {
        self.alpha_features.iter().any(|enabled| enabled == feature)
    }

    pub fn threshold_for(&self, unit: &str) -> Option<u64> {
        self.thresholds
            .iter()
            .find(|threshold| threshold.unit == unit)
            .map(|threshold| threshold.amount_minor)
    }
}

/// Kebab-case with at least two words, so a Bitcoin address, a Lightning
/// invoice, or an offer can never pass as a destination name.
pub fn is_destination_name(name: &str) -> bool {
    if name.is_empty() || name.len() > 32 {
        return false;
    }
    let mut words = name.split('-');
    let Some(first) = words.next() else {
        return false;
    };
    let starts_with_letter = first
        .chars()
        .next()
        .is_some_and(|ch| ch.is_ascii_lowercase());
    let word_ok = |word: &str| {
        !word.is_empty()
            && word
                .chars()
                .all(|ch| ch.is_ascii_lowercase() || ch.is_ascii_digit())
    };
    let rest: Vec<&str> = words.collect();
    starts_with_letter && word_ok(first) && !rest.is_empty() && rest.iter().all(|w| word_ok(w))
}

pub fn is_unit_name(unit: &str) -> bool {
    (2..=8).contains(&unit.len()) && unit.chars().all(|ch| ch.is_ascii_lowercase())
}

fn unique(field: &str, values: &[String]) -> Result<(), QuayError> {
    let mut seen = BTreeSet::new();
    for value in values {
        if !seen.insert(value.as_str()) {
            return Err(QuayError::Profile(format!(
                "`{value}` appears more than once in {field}"
            )));
        }
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn destination_names_exclude_addresses_and_invoices() {
        assert!(is_destination_name("till-onchain"));
        assert!(is_destination_name("vault-reserve-2"));
        for bad in [
            "till",
            "bcrt1qw508d6qejxtdg4y5r3zarvary0c5xw7kygt080",
            "tb1qw508d6qejxtdg4y5r3zarvary0c5xw7kxpjzsx",
            "lnbcrt10u1pjexample",
            "mzBc4XEFSdzCDcTxAgf6EZXgsZWpztRhef",
            "Till-Onchain",
            "-till",
            "till-",
            "till--vault",
            "2till-vault",
        ] {
            assert!(!is_destination_name(bad), "{bad} should be refused");
        }
    }
}
