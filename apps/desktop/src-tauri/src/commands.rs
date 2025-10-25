use crate::types::{TokenConfig, CreateTokenInput, UpdateTokenInput, AppConfig};
use crate::store;
use crate::env::{EnvManager, expand_path};
use tauri::AppHandle;

#[tauri::command]
pub async fn create_token(
    app: AppHandle,
    input: CreateTokenInput,
) -> Result<TokenConfig, String> {
    store::create_token(&app, input).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn get_tokens(app: AppHandle) -> Result<Vec<TokenConfig>, String> {
    store::get_tokens(&app).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn update_token(
    app: AppHandle,
    input: UpdateTokenInput,
) -> Result<TokenConfig, String> {
    store::update_token(&app, input).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn delete_token(app: AppHandle, token_id: String) -> Result<(), String> {
    store::delete_token(&app, &token_id).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn activate_token(app: AppHandle, token_id: String) -> Result<(), String> {
    // 更新Store中的激活状态
    store::activate_token(&app, &token_id).map_err(|e| e.to_string())?;
    
    // 获取激活的Token和配置
    let tokens = store::get_tokens(&app).map_err(|e| e.to_string())?;
    let config = store::get_config(&app).map_err(|e| e.to_string())?;
    
    if let Some(token) = tokens.iter().find(|t| t.id == token_id) {
        // 写入环境变量
        let env_path = expand_path(&config.env_file_path);
        let env_manager = EnvManager::new(env_path);
        env_manager.activate_token(token).map_err(|e| e.to_string())?;
    }
    
    Ok(())
}

#[tauri::command]
pub async fn get_config(app: AppHandle) -> Result<AppConfig, String> {
    store::get_config(&app).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn update_config(app: AppHandle, config: AppConfig) -> Result<(), String> {
    store::update_config(&app, config).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn validate_env_path(env_path: String) -> Result<bool, String> {
    let expanded_path = expand_path(&env_path);
    let env_manager = EnvManager::new(expanded_path);
    env_manager.validate_path().map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn get_default_env_path() -> Result<String, String> {
    Ok(crate::env::get_default_env_path())
}

#[tauri::command]
pub async fn get_env_status(app: AppHandle) -> Result<Option<String>, String> {
    let config = store::get_config(&app).map_err(|e| e.to_string())?;
    let env_path = expand_path(&config.env_file_path);
    let env_manager = EnvManager::new(env_path);
    env_manager.get_current_status().map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn clear_env_vars(app: AppHandle) -> Result<(), String> {
    let config = store::get_config(&app).map_err(|e| e.to_string())?;
    let env_path = expand_path(&config.env_file_path);
    let env_manager = EnvManager::new(env_path);
    
    // 清空环境变量文件（保留注释）
    use std::collections::HashMap;
    let empty_vars = HashMap::new();
    env_manager.write_env_file(&empty_vars).map_err(|e| e.to_string())
}