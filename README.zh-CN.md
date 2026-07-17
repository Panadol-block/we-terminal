<p align="center">
  <a href="https://www.waveterm.dev">
    <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./assets/wave-dark.png">
        <source media="(prefers-color-scheme: light)" srcset="./assets/wave-light.png">
        <img alt="Wave Terminal Logo" src="./assets/wave-light.png" width="240">
    </picture>
  </a>
  <br/>
</p>

# Wave Terminal

<div align="center">

[English](README.md) | [简体中文](README.zh-CN.md)

</div>

[![FOSSA Status](https://app.fossa.com/api/projects/git%2Bgithub.com%2Fwavetermdev%2Fwaveterm.svg?type=shield)](https://app.fossa.com/projects/git%2Bgithub.com%2Fwavetermdev%2Fwaveterm?ref=badge_shield)

Wave 是一款开源、集成 AI 的终端，支持 macOS、Linux 和 Windows。它可以使用任意 AI 模型：你可以接入 OpenAI、Claude 或 Gemini 的 API 密钥，也可以通过 Ollama 和 LM Studio 运行本地模型，无需注册账号。

Wave 还支持可持久化的 SSH 会话，即使网络中断或应用重启，会话也能自动重新连接。你可以使用内置图形编辑器编辑远程文件，并在不离开终端的情况下直接预览文件。

![WaveTerm Screenshot](./assets/wave-screenshot.webp)

## 主要功能

- **Wave AI**：具备上下文能力的终端助手，可读取终端输出、分析组件并执行文件操作
- **持久 SSH 会话**：网络中断、网络切换或 Wave 重启后，会话仍可自动重新连接
- **灵活的拖放界面**：自由组织终端区块、编辑器、网页浏览器和 AI 助手
- **内置编辑器**：支持语法高亮和现代编辑功能，可编辑远程文件
- **丰富的文件预览**：支持 Markdown、图片、视频、PDF、CSV 和目录
- **区块全屏切换**：放大终端、编辑器或预览内容后，可立即返回多区块视图
- **AI 聊天组件**：支持 OpenAI、Claude、Azure、Perplexity、Ollama 等多种模型
- **Command Blocks**：隔离并监控独立命令
- **一键远程连接**：完整访问远程终端和文件系统
- **安全的密钥存储**：使用系统原生后端在本地保存 API 密钥和凭据，并可跨 SSH 会话使用
- **丰富的自定义选项**：标签页主题、终端样式和背景图片
- **强大的 `wsh` 命令系统**：通过 CLI 管理工作区并在终端会话之间共享数据
- **`wsh file` 文件管理**：在本地与远程 SSH 主机之间复制和同步文件

## Wave AI

Wave AI 是具备工作区上下文能力的终端助手：

- **终端上下文**：读取终端输出和滚动缓冲区，用于调试与分析
- **文件操作**：在自动备份和用户审批下读取、写入和编辑文件
- **CLI 集成**：使用 `wsh ai` 从命令行传递输出或附加文件
- **BYOK 支持**：接入 OpenAI、Claude、Gemini、Azure 及其他服务商的 API 密钥
- **本地模型**：通过 Ollama、LM Studio 和其他 OpenAI 兼容服务运行本地模型
- **免费 Beta**：体验优化期间提供 AI 额度
- **即将推出**：命令执行功能（需要用户审批）

详细信息请查看 [Wave AI 文档](https://docs.waveterm.dev/waveai) 和 [Wave AI Modes 文档](https://docs.waveterm.dev/waveai-modes)。

## 安装

Wave Terminal 支持 macOS、Linux 和 Windows。

各平台安装说明请查看[官方文档](https://docs.waveterm.dev/gettingstarted)。

也可以直接从 [www.waveterm.dev/download](https://www.waveterm.dev/download) 下载 Wave Terminal。

### 最低系统要求

Wave Terminal 支持以下平台：

- macOS 11 或更高版本（arm64、x64）
- Windows 10 1809 或更高版本（x64）
- 基于 glibc-2.28 或更高版本的 Linux（Debian 10、RHEL 8、Ubuntu 20.04 等）（arm64、x64）

WSH helper 支持以下平台：

- macOS 11 或更高版本（arm64、x64）
- Windows 10 或更高版本（x64）
- Linux Kernel 2.6.32 或更高版本（x64），Linux Kernel 3.1 或更高版本（arm64）

## 路线图

Wave 正在持续改进，路线图会随版本目标不断更新，详见[路线图](./ROADMAP.md)。

欢迎通过 [Discord](https://discord.gg/XfvZ334gwU) 或提交 [Feature Request](https://github.com/wavetermdev/waveterm/issues/new/choose) 为后续版本提供建议。

## 相关链接

- 官方网站 &mdash; https://www.waveterm.dev
- 下载页面 &mdash; https://www.waveterm.dev/download
- 文档 &mdash; https://docs.waveterm.dev
- X &mdash; https://x.com/wavetermdev
- Discord 社区 &mdash; https://discord.gg/XfvZ334gwU

## 从源码构建

请参阅 [build-installer skill](.agent/skills/build-installer/SKILL.md)，其中包含源码构建、本地 DMG 打包和安装验证流程。

## 参与贡献

Wave 使用 GitHub Issues 跟踪问题。

更多信息请查看[贡献指南](CONTRIBUTING.md)，其中包括：

- [参与方式](CONTRIBUTING.md#contributing-to-wave-terminal)
- [贡献规范](CONTRIBUTING.md#before-you-start)

### 赞助 Wave ❤️

如果 Wave Terminal 对你或你的公司有帮助，欢迎赞助项目开发与维护：

- https://github.com/sponsors/wavetermdev

## 许可证

Wave Terminal 使用 Apache-2.0 许可证。依赖项信息请查看 [ACKNOWLEDGEMENTS.md](./ACKNOWLEDGEMENTS.md)。
