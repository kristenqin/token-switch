"use client";

import type { CreateTokenInput, TokenConfig } from "@token-switch/types";
import { Button, Input } from "@token-switch/ui";
import { useState } from "react";
import { TokenCard } from "@/components/TokenCard";
import { TokenForm } from "@/components/TokenForm";
import { useConfig } from "@/hooks/useConfig";
import { useTokens } from "@/hooks/useTokens";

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

  if (tokensLoading || configLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">正在加载...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">🔑</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Token Switch</h1>
          </div>

          <div className="space-y-6">
            {/* Token管理区域 */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  📝 Token管理
                </h2>
                <Button onClick={handleAddToken}>+ 添加新Token</Button>
              </div>

              {tokensError && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                  <p className="text-red-800 text-sm">{tokensError}</p>
                </div>
              )}

              {tokens.length === 0 ? (
                <div className="bg-gray-50 rounded-lg p-8 text-center">
                  <p className="text-gray-500 mb-4">还没有添加任何Token</p>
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
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                ⚙️ 设置
              </h2>

              {configError && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                  <p className="text-red-800 text-sm">{configError}</p>
                </div>
              )}

              <div className="space-y-4">
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-gray-700">环境变量路径</span>
                  <Input
                    value={config?.envFilePath || "~/.env"}
                    className="w-48"
                    readOnly
                  />
                </div>

                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-gray-700">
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
                  <span className="text-sm text-gray-700">主题</span>
                  <Button variant="outline" size="sm">
                    🌙 {config?.theme || "system"}
                  </Button>
                </div>

                {activeToken && (
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h3 className="font-medium text-blue-900 mb-2">
                      当前激活Token
                    </h3>
                    <p className="text-blue-700 text-sm">
                      {activeToken.name} ({activeToken.service})
                    </p>
                    <p className="text-blue-600 text-xs">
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
