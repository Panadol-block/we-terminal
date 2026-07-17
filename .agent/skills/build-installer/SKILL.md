---
name: build-installer
description: 按 Wave Terminal 已验证的构建链路生成 macOS Apple Silicon DMG，维护版本、更新日志、校验和安装验证，并为未来 Windows 构建保留清晰扩展边界。
user-invocable: true
argument-hint: [--test] [--open] [--version <semver>] [--bump patch|minor|major]
---

# 构建安装包

> 当前已验证路径是 macOS Apple Silicon（`arm64`）本地 DMG；默认不使用 Developer ID 证书和 notarization，不把本地产物当作公开发布包。

## 何时使用

- 需要从当前源码构建可安装 DMG
- 需要变更版本号、检查 `CHANGELOG.md` 或生成校验文件
- 需要验证 DMG 能否挂载、安装和启动
- 需要修改打包脚本、Taskfile、electron-builder 配置或未来增加 Windows 目标

## 何时不使用

- 只运行开发服务器、单元测试或前端预览，不需要安装包时
- 需要 Apple Developer ID 签名、notarization 或正式多平台发布时；应走受控 release workflow

## 主流程

1. 先读 `references/workflow.md`，确认目标平台、版本和更新日志状态。
2. 从仓库根目录运行 `.agent/skills/build-installer/scripts/build-dmg.sh`，不要复制脚本到其他目录。
3. 检查 `make/` 中的 DMG、SHA-256 校验文件，并完成挂载、安装、启动验证。
4. 若构建链路、产物命名、签名策略或验证结论改变，同一变更中同步更新本 Skill 和参考流程。
5. 若验证涉及 i18n 代码、支持语言或页面文案，同步更新 `.agent/skills/add-i18n/`，不能只改实现不改技能。

## 当前状态

| 目标 | 状态 | 产物 |
|---|---|---|
| macOS arm64 | 已验证 | `make/Wave-darwin-arm64-<version>.dmg` |
| macOS x64 | 脚本预留，未完成验证 | 待确认 |
| Windows | 尚未接入 | 待新增独立流程 |

## 完成门槛

- 版本号、更新日志和构建目标明确。
- 构建命令返回成功，DMG 与 `.sha256` 存在。
- `hdiutil verify`、挂载、拖入 Applications、首次启动均完成，或明确记录阻塞点。
- 未把未签名/未公证包描述为正式发行包。

完整安装包命令、版本策略、签名边界、故障排查和未来平台扩展见 [references/workflow.md](references/workflow.md)；通用源码构建与开发运行见 [references/source-build.md](references/source-build.md)。
