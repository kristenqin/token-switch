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
    return await invoke("create_token", { input });
  },

  // 获取所有tokens
  getAll: async (): Promise<TokenConfig[]> => {
    return await invoke("get_tokens");
  },

  // 更新token
  update: async (input: UpdateTokenInput): Promise<TokenConfig> => {
    return await invoke("update_token", { input });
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
    return await invoke("get_config");
  },

  // 更新应用配置
  update: async (config: AppConfig): Promise<void> => {
    return await invoke("update_config", { config });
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
