import { invoke } from "@tauri-apps/api/core";
import type {
  AppConfig,
  CreateTokenInput,
  TokenConfig,
  UpdateTokenInput,
} from "@token-switch/types";

// Token相关API
export const tokenApi = {
  // 创建新token
  create: async (input: CreateTokenInput): Promise<TokenConfig> => {
    // 转换字段名从camelCase到snake_case
    const rustInput = {
      name: input.name,
      service: input.service,
      token: input.token,
      env_var: input.envVar, // camelCase -> snake_case
    };
    const result = await invoke("create_token", { input: rustInput });
    // 转换返回结果的字段名从snake_case到camelCase
    return {
      ...result,
      envVar: result.env_var,
      isActive: result.is_active,
      createdAt: new Date(result.created_at),
      updatedAt: new Date(result.updated_at),
    };
  },

  // 获取所有tokens
  getAll: async (): Promise<TokenConfig[]> => {
    const results = await invoke("get_tokens");
    return results.map((token: any) => ({
      ...token,
      envVar: token.env_var,
      isActive: token.is_active,
      createdAt: new Date(token.created_at),
      updatedAt: new Date(token.updated_at),
    }));
  },

  // 更新token
  update: async (input: UpdateTokenInput): Promise<TokenConfig> => {
    // 转换字段名从camelCase到snake_case
    const rustInput = {
      id: input.id,
      name: input.name,
      service: input.service,
      token: input.token,
      env_var: input.envVar,
    };
    const result = await invoke("update_token", { input: rustInput });
    // 转换返回结果的字段名从snake_case到camelCase
    return {
      ...result,
      envVar: result.env_var,
      isActive: result.is_active,
      createdAt: new Date(result.created_at),
      updatedAt: new Date(result.updated_at),
    };
  },

  // 删除token
  delete: async (tokenId: string): Promise<void> => {
    return await invoke("delete_token", { tokenId });
  },

  // 激活token
  activate: async (tokenId: string): Promise<void> => {
    return await invoke("activate_token", { tokenId });
  },
};

// 配置相关API
export const configApi = {
  // 获取应用配置
  get: async (): Promise<AppConfig> => {
    const result = await invoke("get_config");
    return {
      envFilePath: result.env_file_path,
      autoRestartIde: result.auto_restart_ide,
      theme: result.theme,
    };
  },

  // 更新应用配置
  update: async (config: AppConfig): Promise<void> => {
    const rustConfig = {
      env_file_path: config.envFilePath,
      auto_restart_ide: config.autoRestartIde,
      theme: config.theme,
    };
    return await invoke("update_config", { config: rustConfig });
  },
};

// 环境变量相关API
export const envApi = {
  // 验证环境变量文件路径
  validatePath: async (envPath: string): Promise<boolean> => {
    return await invoke("validate_env_path", { envPath });
  },

  // 获取默认环境变量路径
  getDefaultPath: async (): Promise<string> => {
    return await invoke("get_default_env_path");
  },

  // 获取当前环境变量状态
  getStatus: async (): Promise<string | null> => {
    return await invoke("get_env_status");
  },

  // 清空环境变量
  clear: async (): Promise<void> => {
    return await invoke("clear_env_vars");
  },
};

// 通用错误处理
export class TauriError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "TauriError";
  }
}

export const handleTauriError = (error: unknown): never => {
  if (typeof error === "string") {
    throw new TauriError(error);
  }
  if (error instanceof Error) {
    throw new TauriError(error.message);
  }
  throw new TauriError("Unknown error occurred");
};
