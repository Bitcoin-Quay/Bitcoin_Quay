//! Watch-only beachhead helpers. Sidechain doors keep their own unit; they must
//! never credit the enclosed mint's native `sat` ledger.

use mint_core::{DoorError, Unit};

pub struct BeachheadWatch<'a> {
    connector: &'static str,
    door_unit: &'a Unit,
}

impl<'a> BeachheadWatch<'a> {
    pub fn new(connector: &'static str, door_unit: &'a Unit) -> Self {
        Self {
            connector,
            door_unit,
        }
    }

    pub fn door_unit(&self) -> &Unit {
        self.door_unit
    }

    /// Validates a watch credit stays on the beachhead unit, never `sat`.
    pub fn validate_credit_unit(&self, credit_unit: &Unit) -> Result<(), DoorError> {
        if credit_unit.as_str() == "sat" {
            return Err(DoorError::BeachheadSatCreditRefused {
                door: self.connector.to_string(),
                credit: credit_unit.to_string(),
            });
        }
        if credit_unit != self.door_unit {
            return Err(DoorError::Backend(format!(
                "beachhead door `{0}` watches `{1}` only",
                self.connector, self.door_unit
            )));
        }
        Ok(())
    }
}
