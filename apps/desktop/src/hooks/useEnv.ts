import { useCallback, useEffect, useState } from "react";
import { envApi, handleTauriError } from "@/lib/tauri";

export function useEnv() {
  const [envStatus, setEnvStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 加载环境变量状态
  const loadEnvStatus = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const status = await envApi.getStatus();
      setEnvStatus(status);
    } catch (err) {
      const error =
        err instanceof Error ? err.message : "Failed to load env status";
      setError(error);
    } finally {
      setLoading(false);
    }
  }, []);

  // 验证环境变量路径
  const validateEnvPath = useCallback(
    async (path: string): Promise<boolean> => {
      try {
        setError(null);
        return await envApi.validatePath(path);
      } catch (err) {
        const error =
          err instanceof Error ? err.message : "Failed to validate path";
        setError(error);
        return false;
      }
    },
    []
  );

  // 获取默认路径
  const getDefaultPath = useCallback(async (): Promise<string> => {
    try {
      setError(null);
      return await envApi.getDefaultPath();
    } catch (err) {
      const error =
        err instanceof Error ? err.message : "Failed to get default path";
      setError(error);
      return "~/.env";
    }
  }, []);

  // 清空环境变量
  const clearEnvVars = useCallback(async () => {
    try {
      setError(null);
      await envApi.clear();
      setEnvStatus(null);
    } catch (err) {
      const error =
        err instanceof Error ? err.message : "Failed to clear env vars";
      setError(error);
      throw err;
    }
  }, []);

  // 初始加载
  useEffect(() => {
    loadEnvStatus();
  }, [loadEnvStatus]);

  return {
    envStatus,
    loading,
    error,
    validateEnvPath,
    getDefaultPath,
    clearEnvVars,
    refreshStatus: loadEnvStatus,
  };
}
