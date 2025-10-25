import type { TokenConfig } from "@token-switch/types";
import { Button } from "@token-switch/ui";
import { useState } from "react";

interface TokenCardProps {
  token: TokenConfig;
  onActivate: (id: string) => Promise<void>;
  onEdit: (token: TokenConfig) => void;
  onDelete: (id: string) => Promise<void>;
}

export function TokenCard({
  token,
  onActivate,
  onEdit,
  onDelete,
}: TokenCardProps) {
  const [isActivating, setIsActivating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleActivate = async () => {
    if (token.isActive) return;

    setIsActivating(true);
    try {
      await onActivate(token.id);
    } finally {
      setIsActivating(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm(`确定要删除 "${token.name}" 吗？`)) return;

    setIsDeleting(true);
    try {
      await onDelete(token.id);
    } finally {
      setIsDeleting(false);
    }
  };

  // 获取服务图标
  const getServiceIcon = (service: string) => {
    switch (service.toLowerCase()) {
      case "openai":
        return "🤖";
      case "claude":
        return "🔮";
      case "gemini":
        return "💎";
      default:
        return "🔑";
    }
  };

  // 隐藏token的敏感部分
  const maskToken = (token: string) => {
    if (token.length <= 8) return token;
    return `${token.slice(0, 4)}***${token.slice(-4)}`;
  };

  return (
    <div
      className={`rounded-lg p-4 border transition-colors ${
        token.isActive
          ? "bg-primary/10 border-primary/20"
          : "bg-card border-border hover:border-border/80"
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">{getServiceIcon(token.service)}</span>
            <h3 className="font-medium text-foreground">{token.name}</h3>
            {token.isActive && (
              <span className="bg-primary/20 text-primary text-xs px-2 py-1 rounded-full">
                当前激活
              </span>
            )}
          </div>
          <p className="text-sm text-muted-foreground mb-1">{maskToken(token.token)}</p>
          <p className="text-xs text-muted-foreground/80">环境变量: {token.envVar}</p>
        </div>

        <div className="flex items-center gap-2">
          {!token.isActive && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleActivate}
              disabled={isActivating}
            >
              {isActivating ? "激活中..." : "激活"}
            </Button>
          )}

          <Button variant="outline" size="sm" onClick={() => onEdit(token)}>
            编辑
          </Button>

          <Button
            variant="destructive"
            size="sm"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting ? "删除中..." : "删除"}
          </Button>
        </div>
      </div>
    </div>
  );
}
