use std::io::{Read, Write};
use std::net::{SocketAddr, TcpStream};
use std::time::Duration;

use serde_json::Value;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum NodeStatus {
    Simulated,
    Verified,
    Unverified,
    Unsupported,
}

impl NodeStatus {
    pub fn as_str(self) -> &'static str {
        match self {
            Self::Simulated => "simulated",
            Self::Verified => "verified",
            Self::Unverified => "unverified",
            Self::Unsupported => "unsupported",
        }
    }

    pub fn label(self) -> &'static str {
        match self {
            Self::Simulated => "Simulated · Regtest",
            Self::Verified => "Verified · Regtest",
            Self::Unverified => "Not verified",
            Self::Unsupported => "Unsupported",
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct NodeProbe {
    pub state: NodeStatus,
    pub network: Option<String>,
    pub version: Option<String>,
}

pub fn probe(rpc: Option<SocketAddr>) -> NodeProbe {
    let Some(addr) = rpc else {
        return NodeProbe {
            state: NodeStatus::Simulated,
            network: Some("regtest".to_string()),
            version: None,
        };
    };
    if !addr.ip().is_loopback() {
        return NodeProbe {
            state: NodeStatus::Unsupported,
            network: None,
            version: None,
        };
    }
    match json_rpc(addr, "getnetworkinfo") {
        Ok(network) => {
            let version = network.get("version").and_then(|v| {
                v.as_u64()
                    .map(|n| n.to_string())
                    .or_else(|| v.as_str().map(ToString::to_string))
            });
            if chain_is_mainnet(&network) {
                return NodeProbe {
                    state: NodeStatus::Unsupported,
                    network: Some("main".to_string()),
                    version,
                };
            }
            match json_rpc(addr, "getblockchaininfo") {
                Ok(chain) => {
                    let network_name = chain
                        .get("chain")
                        .and_then(Value::as_str)
                        .map(ToString::to_string);
                    if chain_is_mainnet(&chain) {
                        NodeProbe {
                            state: NodeStatus::Unsupported,
                            network: network_name.or(Some("main".to_string())),
                            version,
                        }
                    } else {
                        NodeProbe {
                            state: NodeStatus::Verified,
                            network: network_name,
                            version,
                        }
                    }
                }
                Err(_) => NodeProbe {
                    state: NodeStatus::Verified,
                    network: None,
                    version,
                },
            }
        }
        Err(_) => NodeProbe {
            state: NodeStatus::Unverified,
            network: None,
            version: None,
        },
    }
}

fn chain_is_mainnet(value: &Value) -> bool {
    matches!(
        value.get("chain").and_then(Value::as_str),
        Some("main") | Some("mainnet")
    )
}

fn json_rpc(addr: SocketAddr, method: &str) -> Result<Value, ()> {
    let body = format!(r#"{{"jsonrpc":"2.0","id":"quay-lab","method":"{method}","params":[]}}"#);
    let request = format!(
        "POST / HTTP/1.1\r\nHost: {addr}\r\nContent-Type: application/json\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{body}",
        body.len()
    );
    let mut stream =
        TcpStream::connect_timeout(&addr, Duration::from_millis(750)).map_err(|_| ())?;
    stream
        .set_read_timeout(Some(Duration::from_millis(750)))
        .map_err(|_| ())?;
    stream
        .set_write_timeout(Some(Duration::from_millis(750)))
        .map_err(|_| ())?;
    stream.write_all(request.as_bytes()).map_err(|_| ())?;
    let mut buf = Vec::new();
    stream.read_to_end(&mut buf).map_err(|_| ())?;
    let text = String::from_utf8_lossy(&buf);
    let json_start = text.find('{').ok_or(())?;
    let payload: Value = serde_json::from_str(&text[json_start..]).map_err(|_| ())?;
    if payload.get("error").is_some_and(|err| !err.is_null()) {
        return Err(());
    }
    payload.get("result").cloned().ok_or(())
}
