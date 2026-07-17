# Wave Terminal 更新日志

所有面向用户的版本变更先写入 `[Unreleased]`，发布时再改为具体版本和日期，并同步到 GitHub Release。

## [Unreleased]

### 新增

- 为区块设置、预览、进程、网页与 WaveApp 菜单增加递归翻译，动态字号、状态与 URL 标签也会随语言切换。
- 将“使用技巧”页面的快捷键、wsh 命令说明、更多技巧与帮助链接接入当前语言。
- 移除 Font Awesome Pro/Kit 字体，改用宿主系统字体渲染的图标兼容层，保留旧图标名称配置的兼容性。

### 修复

- 汉化原生检查更新通知、无可用更新提示及重启安装确认框。

### 变更

- 将 macOS DMG 构建脚本与根目录 BUILD 文档迁移到 `.agent/skills/build-installer/`，集中维护源码构建、Apple Silicon 打包、版本、更新日志、校验和与安装验收流程。
- README 语言入口调整为 English / 简体中文，新增 `README.zh-CN.md` 并移除韩文与繁体中文版本。

## [0.14.6] - 2026-07-15

### 新增

- 增加 English / 简体中文双语支持，可在设置中切换应用语言。
- 引入基于 `i18next` 与 `react-i18next` 的 typed i18n 基础设施，语言选择会持久化到 `app:language`。
- 为核心工作区界面、标签页、区块、连接状态、持久化 SSH 会话和原生菜单补充中文翻译。
- 补充 Wave AI 欢迎页、模式菜单、遥测提示、文件操作提示、侧边栏 Terminal/Web/Files 等界面的中文翻译。
- 补齐首次启动、升级引导、持久 SSH 会话和 Star 提示中的中文文案，并同步演示对话标签。
- 将 GitHub Star 提示页与退出确认对话框接入当前应用语言。
- 新增 v0.14.6 中文发行说明，并在 About 页面保留 Command Line Inc. 原始署名、增加 weDream Team 汉化维护署名。

### 修复

- 非法或缺失的语言配置现在会安全回退到 English。

### 变更

- 将核心 workspace chrome、设置页面和关闭/删除确认对话框统一改为语义化 translation keys。
- 原生 macOS File、Edit、View、Window 菜单及 Cut/Copy/Paste 等标准操作改为随应用语言显示。
