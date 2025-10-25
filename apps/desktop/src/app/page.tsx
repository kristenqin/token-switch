"use client";

import type { CreateTokenInput, TokenConfig } from "@token-switch/types";
import { Button, Input } from "@token-switch/ui";
import { useState, useEffect } from "react";
import { TokenCard } from "@/components/TokenCard";
import { TokenForm } from "@/components/TokenForm";
import { useConfig } from "@/hooks/useConfig";
import { useEnv } from "@/hooks/useEnv";
import { useTokens } from "@/hooks/useTokens";
import { useTheme } from "@/components/ThemeProvider";

export default function Home() {
  const [showTokenForm, setShowTokenForm] = useState(false);
  const [editingToken, setEditingToken] = useState<TokenConfig | null>(null);

  const {
    tokens,
    activeToken,
    loading: tokensLoading,
    error: tokensError,
    createToken,
    updateToken,
    deleteToken,
    activateToken,
  } = useTokens();

  const {
    config,
    loading: configLoading,
    error: configError,
    updateConfig,
  } = useConfig();

  const {
    envStatus,
    loading: envLoading,
    error: envError,
    clearEnvVars,
    refreshStatus,
  } = useEnv();

  const { theme, setTheme } = useTheme();

  // 同步配置中的主题到ThemeProvider
  useEffect(() => {
    if (config?.theme && config.theme !== theme) {
      setTheme(config.theme as "light" | "dark" | "system");
    }
  }, [config?.theme, theme, setTheme]);

  const handleAddToken = () => {
    setEditingToken(null);
    setShowTokenForm(true);
  };

  const handleEditToken = (token: TokenConfig) => {
    setEditingToken(token);
    setShowTokenForm(true);
  };

  const handleSubmitToken = async (data: CreateTokenInput) => {
    try {
      if (editingToken) {
        await updateToken({ id: editingToken.id, ...data });
      } else {
        await createToken(data);
      }
      setShowTokenForm(false);
      setEditingToken(null);
    } catch (error) {
      console.error("Failed to save token:", error);
    }
  };

  const handleCancelForm = () => {
    setShowTokenForm(false);
    setEditingToken(null);
  };

  const toggleAutoRestart = async () => {
    if (!config) return;
    try {
      await updateConfig({
        autoRestartIde: !config.autoRestartIde,
      });
    } catch (error) {
      console.error("Failed to update config:", error);
    }
  };

  const toggleTheme = async () => {
    if (!config) return;
    const themes: Array<"light" | "dark" | "system"> = ["light", "dark", "system"];
    const currentIndex = themes.indexOf(theme);
    const nextTheme = themes[(currentIndex + 1) % themes.length];
    
    try {
      // 立即更新ThemeProvider状态
      setTheme(nextTheme);
      // 同步保存到后端配置
      await updateConfig({
        theme: nextTheme,
      });
    } catch (error) {
      console.error("Failed to update theme:", error);
      // 如果保存失败，回滚状态
      setTheme(theme);
    }
  };

  const getThemeIcon = (theme: string) => {
    switch (theme) {
      case "light": return "☀️";
      case "dark": return "🌙";
      case "system": return "🔄";
      default: return "🌙";
    }
  };

  const handleEnvPathChange = async (newPath: string) => {
    if (!config) return;
    
    try {
      await updateConfig({
        envFilePath: newPath,
      });
    } catch (error) {
      console.error("Failed to update env file path:", error);
    }
  };

  const handleClearEnvVars = async () => {
    if (!confirm("确定要清空所有环境变量吗？这将移除当前激活的Token。")) return;

    try {
      await clearEnvVars();
      await refreshStatus();
    } catch (error) {
      console.error("Failed to clear env vars:", error);
    }
  };

  if (tokensLoading || configLoading || envLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">正在加载...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-card text-card-foreground rounded-lg shadow-sm border p-6">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold">🔑</span>
            </div>
            <h1 className="text-2xl font-bold text-foreground">Token Switch</h1>
          </div>

          <div className="space-y-6">
            {/* Token管理区域 */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-foreground">
                  📝 Token管理
                </h2>
                <Button onClick={handleAddToken}>+ 添加新Token</Button>
              </div>

              {tokensError && (
                <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 mb-4">
                  <p className="text-destructive text-sm">{tokensError}</p>
                </div>
              )}

              {tokens.length === 0 ? (
                <div className="bg-muted rounded-lg p-8 text-center">
                  <p className="text-muted-foreground mb-4">还没有添加任何Token</p>
                  <Button onClick={handleAddToken}>添加第一个Token</Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {tokens.map((token) => (
                    <TokenCard
                      key={token.id}
                      token={token}
                      onActivate={activateToken}
                      onEdit={handleEditToken}
                      onDelete={deleteToken}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* 设置区域 */}
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-4">
                ⚙️ 设置
              </h2>

              {(configError || envError) && (
                <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 mb-4">
                  {configError && (
                    <p className="text-destructive text-sm">{configError}</p>
                  )}
                  {envError && (
                    <p className="text-destructive text-sm">{envError}</p>
                  )}
                </div>
              )}

              <div className="space-y-4">
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-muted-foreground">环境变量路径</span>
                  <Input
                    value={config?.envFilePath || "~/.zshrc"}
                    className="w-48"
                    onChange={(e) => handleEnvPathChange(e.target.value)}
                    placeholder="~/.zshrc"
                  />
                </div>

                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-muted-foreground">
                    自动重启Windsurf
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={toggleAutoRestart}
                  >
                    {config?.autoRestartIde ? "✅ 启用" : "❌ 禁用"}
                  </Button>
                </div>

                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-muted-foreground">主题</span>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={toggleTheme}
                  >
                    {getThemeIcon(theme)} {theme}
                  </Button>
                </div>

                {/* 环境变量状态 */}
                <div className="border-t pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-foreground">环境变量状态</h3>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleClearEnvVars}
                    >
                      清空
                    </Button>
                  </div>

                  {envStatus ? (
                    <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800/30 rounded-lg p-3">
                      <p className="text-green-800 dark:text-green-400 text-sm">
                        ✅ 已写入环境变量
                      </p>
                      <p className="text-green-600 dark:text-green-500 text-xs">
                        活动Token ID: {envStatus}
                      </p>
                    </div>
                  ) : (
                    <div className="bg-muted border rounded-lg p-3">
                      <p className="text-muted-foreground text-sm">
                        ⚪ 暂无活动的环境变量
                      </p>
                    </div>
                  )}
                </div>

                {activeToken && (
                  <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                    <h3 className="font-medium text-primary mb-2">
                      当前激活Token
                    </h3>
                    <p className="text-primary/80 text-sm">
                      {activeToken.name} ({activeToken.service})
                    </p>
                    <p className="text-primary/60 text-xs">
                      环境变量: {activeToken.envVar}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Token表单弹窗 */}
      {showTokenForm && (
        <TokenForm
          token={editingToken || undefined}
          onSubmit={handleSubmitToken}
          onCancel={handleCancelForm}
        />
      )}
    </div>
  );
}
