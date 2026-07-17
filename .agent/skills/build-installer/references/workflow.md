# build-installer · 构建与安装验证工作流

## 1. 权威入口与脚本

构建脚本唯一来源：

```text
.agent/skills/build-installer/scripts/build-dmg.sh
```

脚本会从自身路径回溯到仓库根目录，调用项目标准链路：

```text
task package -- --mac dmg --arm64
```

不要在根目录另复制一份脚本；如果命令、参数或产物路径发生变化，先更新脚本，再同步本 Skill、`source-build.md`（若涉及通用构建）、README/贡献指南链接和变更记录。

## 2. 当前已验证范围

| 平台 | 架构 | 格式 | 签名状态 | 结论 |
|---|---|---|---|---|
| macOS | Apple Silicon (`arm64`) | DMG | 默认不使用 Developer ID / notarization | 已验证，可用于本地安装测试 |
| macOS | Intel (`x64`) | DMG | 未确认 | 脚本支持参数，但在完成实机验证前不得宣称已支持 |
| Windows | 待定 | 待定 | 待定 | 不要提前复用 macOS 命令；新增独立脚本或明确的平台分支 |

“未签名”在这里表示没有配置公开分发所需的 Apple Developer ID 签名与 notarization。macOS 可能仍显示本地 ad-hoc 或未验证身份，首次打开应使用右键“打开”。

## 3. 前置依赖

脚本会拒绝缺少以下工具的环境：

```bash
sw_vers
node -v       # 至少 Node 20，推荐 Node 22 LTS
npm -v
go version
task --version
```

首次构建前在仓库根目录安装依赖：

```bash
npm install
```

macOS 可用 Homebrew 准备基础工具：

```bash
brew install node@22 go go-task
brew link --overwrite --force node@22
```

## 4. 构建命令

先从仓库根目录赋予脚本执行权限：

```bash
chmod +x .agent/skills/build-installer/scripts/build-dmg.sh
```

默认构建 arm64 DMG：

```bash
.agent/skills/build-installer/scripts/build-dmg.sh
```

常用选项：

```bash
# 构建前跑全量测试，并在完成后打开 Finder
.agent/skills/build-installer/scripts/build-dmg.sh --test --open

# 显式选择 Apple Silicon
.agent/skills/build-installer/scripts/build-dmg.sh --arch arm64

# x64 仅作为预留目标，完成实机验证前不要作为已支持发行物
.agent/skills/build-installer/scripts/build-dmg.sh --arch x64

# 设置版本或按 SemVer bump；不会自动 commit/tag
.agent/skills/build-installer/scripts/build-dmg.sh --version 0.14.6
.agent/skills/build-installer/scripts/build-dmg.sh --bump patch

# 构建前要求 [Unreleased] 至少有一条更新记录
.agent/skills/build-installer/scripts/build-dmg.sh --check-changelog

# 本机明确要使用 Keychain 证书时才开启
.agent/skills/build-installer/scripts/build-dmg.sh --allow-keychain-signing
```

完整参数：

```bash
.agent/skills/build-installer/scripts/build-dmg.sh --help
```

## 5. 版本与更新日志

版本唯一源头是根目录 `package.json` 的 `version`。脚本通过 `version.cjs` 或 `npm version` 同步 `package-lock.json`，不会自动创建 Git commit/tag。

发布前先在根目录 `CHANGELOG.md` 的 `[Unreleased]` 中填写新增、修复和变更，再执行：

```bash
.agent/skills/build-installer/scripts/build-dmg.sh --check-changelog
```

确认产物后，再将 `[Unreleased]` 改为版本号和日期，并同步 GitHub Release。不要在构建脚本里写入密钥、证书密码或 Apple 账号。

## 6. 产物与安装验证

以版本 `0.14.6` 为例：

```text
make/Wave-darwin-arm64-0.14.6.dmg
make/Wave-darwin-arm64-0.14.6.dmg.sha256
```

校验并挂载：

```bash
shasum -a 256 make/Wave-darwin-arm64-0.14.6.dmg
cat make/Wave-darwin-arm64-0.14.6.dmg.sha256
hdiutil verify make/Wave-darwin-arm64-0.14.6.dmg
open make/Wave-darwin-arm64-0.14.6.dmg
```

手动验收：

1. 将 `Wave.app` 拖入 `Applications`。
2. 从“应用程序”启动。
3. 若 Gatekeeper 拦截，右键应用选择“打开”。
4. 验证窗口、终端、Wave AI、设置、语言切换和退出流程。
5. 记录芯片型号、macOS 版本、构建版本、DMG 路径和是否出现安全拦截。

## 7. 签名边界

本地脚本默认关闭 Keychain 自动签名，适合自己安装测试。公开分发需要受控环境提供 Developer ID、notarization 和凭据，正式发布应走项目 release workflow，不要把本地测试 DMG 当作公开发行包。

## 8. 变更同步门

以下任一变化必须在同一提交中更新本 Skill 及本参考文档：

- 构建脚本路径、参数、Node/Go/Task 版本要求
- `Taskfile.yml`、`electron-builder.config.cjs` 或产物命名变化
- 支持的 OS、CPU 架构、DMG/安装格式变化
- 签名、notarization、Gatekeeper 或安装验证结论变化
- 版本 bump、CHANGELOG 或发布入口变化

如果验证过程中改动了 i18n 入口、语言列表、catalog 结构或用户可见页面，必须同时更新 `.agent/skills/add-i18n/SKILL.md` 及其参考流程，并运行对应 i18n 测试。技能文档不是一次性说明，而是构建与验证结果的版本化记录。

## 9. 许可证与商业分发

仓库源码主体使用 Apache-2.0。允许修改、制作衍生作品、收费销售或分发，但再分发时必须附带 `LICENSE`，保留 `NOTICE`、版权与归属声明，并在修改过的文件中标注改动。该许可证不自动授予 `Wave`、`Command Line Inc.` 等名称、Logo 或其他商标的使用权；商业产品应使用自己的产品名和图标，避免造成官方背书误解。

第三方资源仍需单独核对。当前已移除 `public/fontawesome/` 中的 Font Awesome Pro/Kit 字体，使用宿主系统字体渲染的图标兼容层；新增图标应使用自有 SVG 或已核实许可的开放资源，并检查 `ACKNOWLEDGEMENTS.md`。

资源授权与 Apple Developer ID / notarization 不是一回事：前者决定源码、字体、图标能否分发，后者决定 macOS Gatekeeper 是否信任 App Store 外的安装包。

## 10. 正式发布入口

本地 DMG 只用于安装测试。正式版本应：

1. 填写 `CHANGELOG.md`；
2. 通过 `Bump Version` workflow 修改版本并创建 tag；
3. 等待 `Build Helper` 生成各平台产物和 Draft Release；
4. 安装测试 Draft Release 中的 DMG；
5. 将同一份更新日志写入 GitHub Release，确认后发布。

签名与发布配置位于 `.github/workflows/build-helper.yml`；完整发布策略以仓库当前 workflow 为准。
