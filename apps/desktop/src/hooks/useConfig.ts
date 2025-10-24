import type { AppConfig } from "@token-switch/types";
import { useCallback, useEffect, useState } from "react";
import { configApi, handleTauriError } from "@/lib/tauri";

export function useConfig() {
  const [config, setConfig] = useState<AppConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 加载配置
  const loadConfig = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await configApi.get();
      setConfig(data);
    } catch (err) {
      handleTauriError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // 更新配置
  const updateConfig = useCallback(
    async (newConfig: Partial<AppConfig>) => {
      if (!config) return;

      try {
        setError(null);
        const updatedConfig = { ...config, ...newConfig };
        await configApi.update(updatedConfig);
        setConfig(updatedConfig);
        return updatedConfig;
      } catch (err) {
        const error =
          err instanceof Error ? err.message : "Failed to update config";
        setError(error);
        throw err;
      }
    },
    [config]
  );

  // 初始加载
  useEffect(() => {
    loadConfig();
  }, [loadConfig]);

  return {
    config,
    loading,
    error,
    updateConfig,
    refreshConfig: loadConfig,
  };
}
