export interface TokenConfig {
  id: string;
  name: string; // 用户自定义名称
  service: string; // 服务类型 (openai, claude, etc)
  token: string; // 加密存储的token
  envVar: string; // 环境变量名称
  isActive: boolean; // 是否当前激活
  createdAt: Date;
  updatedAt: Date;
}

export interface AppConfig {
  envFilePath: string; // .env文件路径
  autoRestartIDE: boolean; // 自动重启IDE
  theme: "light" | "dark" | "system";
}

export interface CreateTokenInput {
  name: string;
  service: string;
  token: string;
  envVar: string;
}

export interface UpdateTokenInput {
  id: string;
  name?: string;
  service?: string;
  token?: string;
  envVar?: string;
}

export type ServiceType = "openai" | "claude" | "gemini" | "custom";

export interface ServiceConfig {
  type: ServiceType;
  label: string;
  defaultEnvVar: string;
  icon?: string;
}
