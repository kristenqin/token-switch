use tauri::Manager;

mod types;
mod store;
mod commands;

use store::AppState;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_os::init())
        .plugin(tauri_plugin_store::Builder::default().build())
        .plugin(tauri_plugin_process::init())
        .manage(AppState::new())
        .invoke_handler(tauri::generate_handler![
            commands::create_token,
            commands::get_tokens,
            commands::update_token,
            commands::delete_token,
            commands::activate_token,
            commands::get_config,
            commands::update_config,
        ])
        .setup(|app| {
            // 初始化存储
            if let Err(e) = store::init_store(&app.handle()) {
                eprintln!("Failed to initialize store: {}", e);
            }
            
            #[cfg(debug_assertions)]
            {
                let window = app.get_webview_window("main").unwrap();
                window.open_devtools();
            }
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

fn main() {
    run();
}