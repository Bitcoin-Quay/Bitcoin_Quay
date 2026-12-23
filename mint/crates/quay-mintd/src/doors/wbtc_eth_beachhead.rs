//! Ethereum WBTC beachhead door. Compiled with `alpha-wbtc-eth`; every call
//! refuses. WBTC is not `sat`.

use async_trait::async_trait;
use mint_core::door::{Credit, Range};
use mint_core::{Cursor, DestinationName, Door, DoorError, DoorEvent, DoorRef, Unit};

use crate::doors::beachhead_watch::BeachheadWatch;

pub const FEATURE: &str = quay::ALPHA_WBTC_ETH;
pub const CONNECTOR: &str = quay::WBTC_ETH_BEACHHEAD;

pub struct WbtcEthBeachheadDoor {
    unit: Unit,
}

impl WbtcEthBeachheadDoor {
    pub fn new(unit: Unit) -> Self {
        Self { unit }
    }

    pub fn watch(&self) -> BeachheadWatch<'_> {
        BeachheadWatch::new(CONNECTOR, &self.unit)
    }
}

#[async_trait]
impl Door for WbtcEthBeachheadDoor {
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
        let door = WbtcEthBeachheadDoor::new(quay::UNIT_WBTC.parse().expect("unit"));
        assert_eq!(door.connector(), CONNECTOR);
        assert!(matches!(
            door.balance().await,
            Err(DoorError::AlphaDisabled(FEATURE))
        ));
        assert!(matches!(
            door.incoming(Cursor(0)).await,
            Err(DoorError::AlphaDisabled(FEATURE))
        ));
        assert!(matches!(
            door.history(Range {
                from: Cursor(0),
                limit: 10
            })
            .await,
            Err(DoorError::AlphaDisabled(FEATURE))
        ));
        assert!(matches!(
            door.request_outgoing(&"vault-reserve".parse().expect("name"), 1, "int-1")
                .await,
            Err(DoorError::AlphaDisabled(FEATURE))
        ));
    }

    #[test]
    fn watch_refuses_sat_credit() {
        let door = WbtcEthBeachheadDoor::new(quay::UNIT_WBTC.parse().expect("unit"));
        assert!(matches!(
            door.watch()
                .validate_credit_unit(&"sat".parse().expect("sat")),
            Err(DoorError::BeachheadSatCreditRefused { .. })
        ));
    }
}
