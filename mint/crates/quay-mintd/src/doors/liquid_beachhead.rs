//! Liquid beachhead door. Compiled with `alpha-liquid`; spends refuse. Watch
//! helpers keep L-BTC in `lbtc` and never credit `sat`.

use async_trait::async_trait;
use mint_core::door::{Credit, Range};
use mint_core::{Cursor, DestinationName, Door, DoorError, DoorEvent, DoorRef, Unit};

use crate::doors::beachhead_watch::BeachheadWatch;

pub const FEATURE: &str = quay::ALPHA_LIQUID;
pub const CONNECTOR: &str = quay::LIQUID_BEACHHEAD;

pub struct LiquidBeachheadDoor {
    unit: Unit,
}

impl LiquidBeachheadDoor {
    pub fn new(unit: Unit) -> Self {
        Self { unit }
    }

    /// Watch-only lane for lab Elements tracking (still refuses live credits).
    pub fn watch(&self) -> BeachheadWatch<'_> {
        BeachheadWatch::new(CONNECTOR, &self.unit)
    }
}

#[async_trait]
impl Door for LiquidBeachheadDoor {
    fn connector(&self) -> &str {
        CONNECTOR
    }

    fn unit(&self) -> &Unit {
        &self.unit
    }

    async fn incoming(&self, _since: Cursor) -> Result<Vec<Credit>, DoorError> {
        Err(DoorError::AlphaDisabled(FEATURE))
    }

    async fn request_outgoing(
        &self,
        _destination: &DestinationName,
        _amount: u64,
        _intent_id: &str,
    ) -> Result<DoorRef, DoorError> {
        Err(DoorError::AlphaDisabled(FEATURE))
    }

    async fn history(&self, _range: Range) -> Result<Vec<DoorEvent>, DoorError> {
        Err(DoorError::AlphaDisabled(FEATURE))
    }

    async fn balance(&self) -> Result<u64, DoorError> {
        Err(DoorError::AlphaDisabled(FEATURE))
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[tokio::test]
    async fn refuses_every_call() {
        let door = LiquidBeachheadDoor::new(quay::UNIT_LBTC.parse().expect("unit"));
        assert_eq!(door.connector(), CONNECTOR);
        assert!(matches!(
            door.balance().await,
            Err(DoorError::AlphaDisabled(FEATURE))
        ));
        assert!(matches!(
            door.incoming(Cursor(0)).await,
            Err(DoorError::AlphaDisabled(FEATURE))
        ));
    }

    #[test]
    fn watch_refuses_sat_credit() {
        let door = LiquidBeachheadDoor::new(quay::UNIT_LBTC.parse().expect("unit"));
        assert_eq!(door.watch().door_unit().as_str(), quay::UNIT_LBTC);
        assert!(
            door.watch()
                .validate_credit_unit(&"sat".parse().expect("sat"))
                .is_err()
        );
        assert!(matches!(
            door.watch()
                .validate_credit_unit(&"sat".parse().expect("sat")),
            Err(DoorError::BeachheadSatCreditRefused { door, credit })
                if door == CONNECTOR && credit == "sat"
        ));
        door.watch()
            .validate_credit_unit(&quay::UNIT_LBTC.parse().expect("lbtc"))
            .expect("lbtc ok");
    }
}
