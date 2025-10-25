use serde::{Deserialize, Serialize};
use std::collections::HashMap;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TokenConfig {
    pub id: String,
    pub name: String,
    pub service: String,
    pub token: String,
    pub env_var: String,
    pub is_active: bool,
    pub created_at: String,
    pub updated_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CreateTokenInput {
    pub name: String,
    pub service: String,
    pub token: String,
    pub env_var: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct UpdateTokenInput {
    pub id: String,
    pub name: Option<String>,
    pub service: Option<String>,
    pub token: Option<String>,
    pub env_var: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AppConfig {
    pub env_file_path: String,
    pub auto_restart_ide: bool,
    pub theme: String,
}

impl Default for AppConfig {
    fn default() -> Self {
        Self {
            env_file_path: crate::env::get_default_env_path(),
            auto_restart_ide: true,
            theme: "system".to_string(),
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AppData {
    pub tokens: HashMap<String, TokenConfig>,
    pub config: AppConfig,
    pub active_token_id: Option<String>,
}

impl Default for AppData {
    fn default() -> Self {
        Self {
            tokens: HashMap::new(),
            config: AppConfig::default(),
            active_token_id: None,
        }
    }
}