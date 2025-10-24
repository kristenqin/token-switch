import type {
  CreateTokenInput,
  TokenConfig,
  UpdateTokenInput,
} from "@token-switch/types";
import { useCallback, useEffect, useState } from "react";
import { handleTauriError, tokenApi } from "@/lib/tauri";

export function useTokens() {
  const [tokens, setTokens] = useState<TokenConfig[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 加载所有tokens
  const loadTokens = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await tokenApi.getAll();
      setTokens(data);
    } catch (err) {
      handleTauriError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // 创建token
  const createToken = useCallback(async (input: CreateTokenInput) => {
    try {
      setError(null);
      const newToken = await tokenApi.create(input);
      setTokens((prev) => [...prev, newToken]);
      return newToken;
    } catch (err) {
      const error =
        err instanceof Error ? err.message : "Failed to create token";
      setError(error);
      throw err;
    }
  }, []);

  // 更新token
  const updateToken = useCallback(async (input: UpdateTokenInput) => {
    try {
      setError(null);
      const updatedToken = await tokenApi.update(input);
      setTokens((prev) =>
        prev.map((token) => (token.id === input.id ? updatedToken : token))
      );
      return updatedToken;
    } catch (err) {
      const error =
        err instanceof Error ? err.message : "Failed to update token";
      setError(error);
      throw err;
    }
  }, []);

  // 删除token
  const deleteToken = useCallback(async (tokenId: string) => {
    try {
      setError(null);
      await tokenApi.delete(tokenId);
      setTokens((prev) => prev.filter((token) => token.id !== tokenId));
    } catch (err) {
      const error =
        err instanceof Error ? err.message : "Failed to delete token";
      setError(error);
      throw err;
    }
  }, []);

  // 激活token
  const activateToken = useCallback(async (tokenId: string) => {
    try {
      setError(null);
      await tokenApi.activate(tokenId);
      setTokens((prev) =>
        prev.map((token) => ({
          ...token,
          isActive: token.id === tokenId,
        }))
      );
    } catch (err) {
      const error =
        err instanceof Error ? err.message : "Failed to activate token";
      setError(error);
      throw err;
    }
  }, []);

  // 获取当前激活的token
  const activeToken = tokens.find((token) => token.isActive) || null;

  // 初始加载
  useEffect(() => {
    loadTokens();
  }, [loadTokens]);

  return {
    tokens,
    activeToken,
    loading,
    error,
    createToken,
    updateToken,
    deleteToken,
    activateToken,
    refreshTokens: loadTokens,
  };
}
