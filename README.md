# Token Switch

AI Token 切换管理工具 - 基于 Tauri + Next.js 的桌面应用

## 🎯 项目特性

- 🔑 **多AI服务支持** - 管理 OpenAI、Claude、Gemini 等 AI 服务的 Token
- 🎛️ **可视化切换** - 简洁直观的桌面面板快速切换 Token
- ⚙️ **自动环境变量** - 自动写入环境变量文件，无需手动配置
- 🔄 **IDE集成** - 支持触发 Windsurf 等 IDE 重启刷新
- 🏗️ **独立桌面应用** - 基于 Tauri 打包，无需额外服务器

## 🛠 技术栈

- **前端框架**: Next.js 15.5.2 + React 19.1.0
- **桌面框架**: Tauri 2.8.3
- **语言**: TypeScript 5.x
- **样式**: Tailwind CSS 4.0
- **构建工具**: Turbo + Bun
- **代码规范**: Biome

## 📁 项目结构

```
token-switch/
├── apps/
│   └── desktop/              # Tauri 桌面应用
│       ├── src/             # Next.js 前端代码
│       ├── src-tauri/       # Rust 后端代码
│       └── package.json
├── packages/
│   ├── ui/                  # 共享 UI 组件库
│   └── types/               # TypeScript 类型定义
├── package.json             # 根配置
├── turbo.json              # Turbo 配置
└── README.md
```

## 🚀 快速开始

### 环境要求

- Node.js >= 18
- Rust (最新稳定版)
- Bun >= 1.2.21

### 安装依赖

```bash
# 克隆项目
git clone <your-repo>
cd token-switch

# 安装依赖
bun install
```

### 开发模式

```bash
# 启动开发环境
bun dev

# 或者单独启动前端
cd apps/desktop
bun dev:next
```

### 构建应用

```bash
# 构建桌面应用
bun build

# 或者
cd apps/desktop
bun build
```

## 📖 功能说明

### Token 管理
- 添加新的 AI Token
- 编辑已有 Token 信息
- 删除不需要的 Token
- 可视化 Token 列表

### 环境变量配置
- 自定义环境变量文件路径
- 自动写入选中的 Token
- 支持多种环境变量格式

### IDE 集成
- 自动检测 Windsurf 进程
- 触发 IDE 重启刷新
- 确保新 Token 生效

### 应用设置
- 明暗主题切换
- 窗口大小调整
- 通知偏好设置

## 🔧 开发命令

```bash
# 开发环境
bun dev                    # 启动所有应用
bun dev:next              # 仅启动前端

# 构建
bun build                 # 构建所有应用
bun build:next           # 仅构建前端

# 代码质量
bun lint                  # 代码检查和格式化
bun clean                 # 清理构建文件

# Tauri 相关
bun tauri dev            # Tauri 开发模式
bun tauri build          # 构建桌面应用
```

## 📦 打包分发

### macOS
```bash
bun tauri build
# 输出: src-tauri/target/release/bundle/macos/
```

### Windows
```bash
bun tauri build
# 输出: src-tauri/target/release/bundle/msi/
```

### Linux
```bash
bun tauri build
# 输出: src-tauri/target/release/bundle/deb/
```

## 🔒 安全考虑

- Token 使用 Tauri Store 加密存储
- 最小化文件系统访问权限
- 严格的输入验证和错误处理
- 避免敏感信息泄露到日志

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'Add amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 创建 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 🐛 问题反馈

如果您遇到问题或有功能建议，请在 [Issues](https://github.com/your-username/token-switch/issues) 中创建新的 issue。

## 🔄 更新日志

### v0.0.1
- 初始项目框架搭建
- 基础 UI 组件实现
- Tauri + Next.js 集成配置