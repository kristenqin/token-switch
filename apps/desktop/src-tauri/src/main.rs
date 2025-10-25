use tauri::Manager;

mod types;
mod store;
mod commands;
mod env;


#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_os::init())
        .plugin(tauri_plugin_store::Builder::default().build())
        .plugin(tauri_plugin_process::init())
        .invoke_handler(tauri::generate_handler![
            commands::create_token,
            commands::get_tokens,
            commands::update_token,
            commands::delete_token,
            commands::activate_token,
            commands::get_config,
            commands::update_config,
            commands::validate_env_path,
            commands::get_default_env_path,
            commands::get_env_status,
            commands::clear_env_vars,
        ])
        .setup(|app| {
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