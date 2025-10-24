use crate::types::{TokenConfig, CreateTokenInput, UpdateTokenInput, AppConfig};
use crate::store;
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
    store::activate_token(&app, &token_id).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn get_config(app: AppHandle) -> Result<AppConfig, String> {
    store::get_config(&app).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn update_config(app: AppHandle, config: AppConfig) -> Result<(), String> {
    store::update_config(&app, config).map_err(|e| e.to_string())
}