# build-installer · 从源码构建与开发运行

本文件承接原根目录 `BUILD.md` 的通用内容。具体安装包、版本、签名和验收流程见同目录的 `workflow.md`。

## 支持平台与依赖

### macOS

macOS 没有额外的平台依赖。构建 DMG 仍需要 Node.js、npm、Go 和 Task。

### Linux

开发与静态 CGO 链接需要 `zip` 与 Zig：

```bash
# Debian / Ubuntu
sudo apt install zip snapd
sudo snap install zig --classic --beta

# Fedora / RHEL
sudo dnf install zip zig

# Arch
sudo pacman -S zip snapd
sudo snap install zig --classic --beta
```

Linux 打包还可能需要 `fpm`、`rpm`、`snapcraft`、`lxd`、`libarchive-tools`、`binutils`、`libopenjp2-tools` 和 `squashfs-tools`。ARM64 使用 `fpm` 时可通过 RubyGems 安装；具体发行版命令以目标系统为准。

### Windows

Windows 开发需要 Zig 以完成静态 CGO 链接。Windows 安装包尚未纳入当前已验证流程；新增时应单独记录 PowerShell、目标架构、安装格式和签名策略。

## 通用工具

项目使用 Task 协调构建，使用 Node.js 22 LTS、Go 和 npm：

```bash
task --version
node -v
go version
npm -v
```

安装 Task：<https://taskfile.dev/installation/>

安装 Node.js：<https://nodejs.org/en/download>

安装 Go：<https://go.dev/doc/install>

首次进入仓库后：

```bash
task init
```

如果依赖状态异常，重新执行 `task init`，不要手动改 generated 文件或 lockfile。

## 获取源码

```bash
git clone git@github.com:wavetermdev/waveterm.git
# 或
git clone https://github.com/wavetermdev/waveterm.git
cd waveterm
```

## 开发运行

从仓库根目录执行：

```bash
# Vite 开发服务器与 Hot Module Reloading
task dev

# 构建后独立运行，不启用开发服务器
task start

# 直接生成生产构建并打包，产物进入 make/
task package
```

查看全部 Task 目标：

```bash
task --list
```

开发版后端日志位置：

```text
~/.waveterm-dev/waveapp.log
```

前端日志使用 Electron / Chrome DevTools 查看：macOS 为 `Cmd+Option+I`，Linux 和 Windows 为 `Ctrl+Option+I`。

## 维护边界

- 本文件只描述通用源码构建；平台安装包的参数与产物以 `workflow.md` 为准。
- 修改 `Taskfile.yml`、依赖版本、平台依赖或开发命令时，必须同步本文件与上层 `SKILL.md`。
- 新增 Windows 或 Linux 安装包时，不要把未验证的命令写成已支持结论，先完成目标环境验证。
