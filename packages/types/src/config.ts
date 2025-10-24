export interface IDEConfig {
  name: string;
  executable: string;
  restartCommand?: string;
  processName?: string;
}

export interface SystemConfig {
  platform: "macos" | "windows" | "linux";
  homeDir: string;
  envFilePath: string;
}

export interface NotificationConfig {
  enabled: boolean;
  showSuccess: boolean;
  showErrors: boolean;
  duration: number; // milliseconds
}

export interface UIConfig {
  theme: "light" | "dark" | "system";
  windowWidth: number;
  windowHeight: number;
  minimizeToTray: boolean;
}

export interface AppSettings {
  ui: UIConfig;
  system: SystemConfig;
  ide: IDEConfig;
  notifications: NotificationConfig;
  autoSave: boolean;
  checkForUpdates: boolean;
}
