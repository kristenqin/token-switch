use crate::types::{AppData, TokenConfig, CreateTokenInput, UpdateTokenInput, AppConfig};
use chrono::Utc;
use std::collections::HashMap;
use tauri::{AppHandle, Manager, State};
use tauri_plugin_store::{Store, StoreExt};
use uuid::Uuid;

pub struct AppState {
    pub store: std::sync::Mutex<Option<Store<tauri::Wry>>>,
}

impl AppState {
    pub fn new() -> Self {
        Self {
            store: std::sync::Mutex::new(None),
        }
    }
}

pub fn init_store(app: &AppHandle) -> Result<(), Box<dyn std::error::Error>> {
    let mut store = StoreExt::store(app, "tokens.json".parse()?)?;
    
    // 初始化默认数据
    if !store.has("app_data") {
        let default_data = AppData::default();
        store.set("app_data".to_string(), serde_json::to_value(default_data)?);
        store.save()?;
    }

    // 存储到全局状态
    let app_state: State<AppState> = app.state();
    *app_state.store.lock().unwrap() = Some(store);
    
    Ok(())
}

pub fn get_app_data(app: &AppHandle) -> Result<AppData, Box<dyn std::error::Error>> {
    let app_state: State<AppState> = app.state();
    let store_guard = app_state.store.lock().unwrap();
    
    if let Some(store) = store_guard.as_ref() {
        let value = store.get("app_data").unwrap_or_default();
        let app_data: AppData = serde_json::from_value(value)?;
        Ok(app_data)
    } else {
        Ok(AppData::default())
    }
}

pub fn save_app_data(app: &AppHandle, data: &AppData) -> Result<(), Box<dyn std::error::Error>> {
    let app_state: State<AppState> = app.state();
    let mut store_guard = app_state.store.lock().unwrap();
    
    if let Some(store) = store_guard.as_mut() {
        store.set("app_data".to_string(), serde_json::to_value(data)?);
        store.save()?;
    }
    
    Ok(())
}

pub fn create_token(app: &AppHandle, input: CreateTokenInput) -> Result<TokenConfig, Box<dyn std::error::Error>> {
    let mut app_data = get_app_data(app)?;
    
    // 如果这是第一个token，自动设为激活
    let is_first_token = app_data.tokens.is_empty();
    
    let token = TokenConfig {
        id: Uuid::new_v4().to_string(),
        name: input.name,
        service: input.service,
        token: input.token,
        env_var: input.env_var,
        is_active: is_first_token,
        created_at: Utc::now().to_rfc3339(),
        updated_at: Utc::now().to_rfc3339(),
    };
    
    // 如果设为激活，取消其他token的激活状态
    if is_first_token {
        app_data.active_token_id = Some(token.id.clone());
    }
    
    app_data.tokens.insert(token.id.clone(), token.clone());
    save_app_data(app, &app_data)?;
    
    Ok(token)
}

pub fn get_tokens(app: &AppHandle) -> Result<Vec<TokenConfig>, Box<dyn std::error::Error>> {
    let app_data = get_app_data(app)?;
    Ok(app_data.tokens.values().cloned().collect())
}

pub fn update_token(app: &AppHandle, input: UpdateTokenInput) -> Result<TokenConfig, Box<dyn std::error::Error>> {
    let mut app_data = get_app_data(app)?;
    
    if let Some(token) = app_data.tokens.get_mut(&input.id) {
        if let Some(name) = input.name {
            token.name = name;
        }
        if let Some(service) = input.service {
            token.service = service;
        }
        if let Some(token_value) = input.token {
            token.token = token_value;
        }
        if let Some(env_var) = input.env_var {
            token.env_var = env_var;
        }
        token.updated_at = Utc::now().to_rfc3339();
        
        let updated_token = token.clone();
        save_app_data(app, &app_data)?;
        Ok(updated_token)
    } else {
        Err("Token not found".into())
    }
}

pub fn delete_token(app: &AppHandle, token_id: &str) -> Result<(), Box<dyn std::error::Error>> {
    let mut app_data = get_app_data(app)?;
    
    if app_data.tokens.remove(token_id).is_some() {
        // 如果删除的是激活的token，清除激活状态
        if app_data.active_token_id.as_ref() == Some(&token_id.to_string()) {
            app_data.active_token_id = None;
        }
        save_app_data(app, &app_data)?;
        Ok(())
    } else {
        Err("Token not found".into())
    }
}

pub fn activate_token(app: &AppHandle, token_id: &str) -> Result<(), Box<dyn std::error::Error>> {
    let mut app_data = get_app_data(app)?;
    
    if app_data.tokens.contains_key(token_id) {
        // 取消所有token的激活状态
        for token in app_data.tokens.values_mut() {
            token.is_active = false;
        }
        
        // 激活指定token
        if let Some(token) = app_data.tokens.get_mut(token_id) {
            token.is_active = true;
            token.updated_at = Utc::now().to_rfc3339();
        }
        
        app_data.active_token_id = Some(token_id.to_string());
        save_app_data(app, &app_data)?;
        Ok(())
    } else {
        Err("Token not found".into())
    }
}

pub fn get_config(app: &AppHandle) -> Result<AppConfig, Box<dyn std::error::Error>> {
    let app_data = get_app_data(app)?;
    Ok(app_data.config)
}

pub fn update_config(app: &AppHandle, config: AppConfig) -> Result<(), Box<dyn std::error::Error>> {
    let mut app_data = get_app_data(app)?;
    app_data.config = config;
    save_app_data(app, &app_data)?;
    Ok(())
}