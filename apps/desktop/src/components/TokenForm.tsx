import type {
  CreateTokenInput,
  ServiceType,
  TokenConfig,
} from "@token-switch/types";
import { Button, Input } from "@token-switch/ui";
import { useState } from "react";

interface TokenFormProps {
  token?: TokenConfig;
  onSubmit: (data: CreateTokenInput) => Promise<void>;
  onCancel: () => void;
}

const SERVICE_OPTIONS: {
  value: ServiceType;
  label: string;
  defaultEnvVar: string;
}[] = [
  { value: "openai", label: "OpenAI", defaultEnvVar: "OPENAI_API_KEY" },
  { value: "claude", label: "Claude", defaultEnvVar: "CLAUDE_API_KEY" },
  { value: "gemini", label: "Gemini", defaultEnvVar: "GEMINI_API_KEY" },
  { value: "custom", label: "自定义", defaultEnvVar: "CUSTOM_API_KEY" },
];

export function TokenForm({ token, onSubmit, onCancel }: TokenFormProps) {
  const [formData, setFormData] = useState({
    name: token?.name || "",
    service: token?.service || "openai",
    token: token?.token || "",
    envVar: token?.envVar || "OPENAI_API_KEY",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleServiceChange = (service: string) => {
    const serviceOption = SERVICE_OPTIONS.find((opt) => opt.value === service);
    setFormData((prev) => ({
      ...prev,
      service,
      envVar: serviceOption?.defaultEnvVar || "CUSTOM_API_KEY",
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.token.trim() ||
      !formData.envVar.trim()
    ) {
      alert("请填写所有必填字段");
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(formData);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-card rounded-lg p-6 w-full max-w-md mx-4 border shadow-lg">
        <h2 className="text-lg font-semibold mb-4 text-foreground">
          {token ? "编辑 Token" : "添加新 Token"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              名称 *
            </label>
            <Input
              value={formData.name}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, name: e.target.value }))
              }
              placeholder="例如: 我的 OpenAI Token"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              服务类型 *
            </label>
            <select
              value={formData.service}
              onChange={(e) => handleServiceChange(e.target.value)}
              className="w-full h-10 px-3 py-2 border border-input bg-background rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
            >
              {SERVICE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Token *
            </label>
            <Input
              type="password"
              value={formData.token}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, token: e.target.value }))
              }
              placeholder="粘贴您的 API Token"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              环境变量名 *
            </label>
            <Input
              value={formData.envVar}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, envVar: e.target.value }))
              }
              placeholder="例如: OPENAI_API_KEY"
              required
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isSubmitting}
            >
              取消
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "保存中..." : token ? "更新" : "添加"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
