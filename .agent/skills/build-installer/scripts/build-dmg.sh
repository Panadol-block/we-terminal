#!/usr/bin/env bash
# Copyright 2026, Command Line Inc.
# SPDX-License-Identifier: Apache-2.0

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/../../../.." && pwd)"
ARCH="arm64"
OPEN_DMG=0
RUN_TESTS=0
CHECK_CHANGELOG=0
VERSION_ACTION=""
EXACT_VERSION=""
ALLOW_KEYCHAIN_SIGNING=0

usage() {
    cat <<'EOF'
用法：.agent/skills/build-installer/scripts/build-dmg.sh [选项]

默认构建 Apple Silicon（arm64）DMG，产物写入 make/。

选项：
  --arch arm64|x64       选择 macOS 架构，默认 arm64
  --version 0.14.6       更新版本后再构建（不创建 commit/tag）
  --bump patch|minor|major
                         按 SemVer 更新版本后再构建
  --test                  构建前运行 npm test -- --run
  --check-changelog       要求 CHANGELOG.md 的 [Unreleased] 有至少一条条目
  --open                  构建成功后用 Finder 打开 DMG
  --allow-keychain-signing
                         允许 electron-builder 使用本机 Keychain 证书签名
  -h, --help              显示帮助

示例：
  .agent/skills/build-installer/scripts/build-dmg.sh
  .agent/skills/build-installer/scripts/build-dmg.sh --test --open
  .agent/skills/build-installer/scripts/build-dmg.sh --arch x64
  .agent/skills/build-installer/scripts/build-dmg.sh --bump patch --check-changelog
EOF
}

die() {
    printf '错误：%s\n' "$1" >&2
    exit 1
}

while (($# > 0)); do
    case "$1" in
        --arch)
            (($# >= 2)) || die "--arch 缺少参数"
            ARCH="$2"
            shift 2
            ;;
        --version)
            (($# >= 2)) || die "--version 缺少参数"
            EXACT_VERSION="$2"
            shift 2
            ;;
        --bump)
            (($# >= 2)) || die "--bump 缺少参数"
            VERSION_ACTION="$2"
            shift 2
            ;;
        --test)
            RUN_TESTS=1
            shift
            ;;
        --check-changelog)
            CHECK_CHANGELOG=1
            shift
            ;;
        --open)
            OPEN_DMG=1
            shift
            ;;
        --allow-keychain-signing)
            ALLOW_KEYCHAIN_SIGNING=1
            shift
            ;;
        -h|--help)
            usage
            exit 0
            ;;
        *)
            die "未知参数：$1（使用 --help 查看用法）"
            ;;
    esac
done

[[ "$ARCH" == "arm64" || "$ARCH" == "x64" ]] || die "架构只能是 arm64 或 x64"
[[ -z "$VERSION_ACTION" || "$VERSION_ACTION" == "patch" || "$VERSION_ACTION" == "minor" || "$VERSION_ACTION" == "major" ]] || die "--bump 只能是 patch、minor 或 major"
[[ -z "$EXACT_VERSION" || "$EXACT_VERSION" =~ ^[0-9]+\.[0-9]+\.[0-9]+(-[0-9A-Za-z.-]+)?$ ]] || die "版本必须是 SemVer，例如 0.14.6 或 0.14.6-beta.1"
[[ -z "$VERSION_ACTION" || -z "$EXACT_VERSION" ]] || die "--version 与 --bump 只能二选一"

cd "$ROOT_DIR"

[[ "$(uname -s)" == "Darwin" ]] || die "此脚本只构建 macOS DMG，请在 macOS 上执行"
command -v node >/dev/null 2>&1 || die "未找到 Node.js；请安装 Node.js 22 LTS"
command -v npm >/dev/null 2>&1 || die "未找到 npm；请安装 Node.js 22 LTS"
command -v go >/dev/null 2>&1 || die "未找到 Go；请先安装 Go"
command -v task >/dev/null 2>&1 || die "未找到 Task；请先安装 go-task（https://taskfile.dev/installation/）"

NODE_MAJOR="$(node -p 'process.versions.node.split(".")[0]')"
if ((NODE_MAJOR < 20)); then
    die "Node.js 版本过低：${NODE_MAJOR}；至少需要 Node.js 20，推荐 Node.js 22 LTS"
fi
if ((NODE_MAJOR < 22)); then
    printf '警告：当前 Node.js 为 %s，项目 CI 使用 Node.js 22 LTS；建议升级后再发布正式版本。\n' "$NODE_MAJOR" >&2
fi

if ((CHECK_CHANGELOG)); then
    [[ -f CHANGELOG.md ]] || die "未找到 CHANGELOG.md；请先填写 [Unreleased] 更新日志"
    UNRELEASED="$(awk '
        /^##[[:space:]]+\[Unreleased\]/{inside=1; next}
        inside && /^##[[:space:]]+/{exit}
        inside{print}
    ' CHANGELOG.md)"
    printf '%s\n' "$UNRELEASED" | grep -Eq '^[[:space:]]*-[[:space:]]+[^[:space:]]' || die "CHANGELOG.md 的 [Unreleased] 还没有实际条目"
fi

if [[ -n "$VERSION_ACTION" ]]; then
    printf '正在按 %s bump 版本……\n' "$VERSION_ACTION"
    node version.cjs "$VERSION_ACTION" false
    npm install --package-lock-only --ignore-scripts --no-audit --no-fund >/dev/null
elif [[ -n "$EXACT_VERSION" ]]; then
    printf '正在设置版本为 %s……\n' "$EXACT_VERSION"
    npm version "$EXACT_VERSION" --no-git-tag-version --allow-same-version --ignore-scripts >/dev/null
fi

if ((ALLOW_KEYCHAIN_SIGNING)); then
    export CSC_IDENTITY_AUTO_DISCOVERY=true
elif [[ -z "${CSC_LINK:-}" && -z "${CSC_IDENTITY_AUTO_DISCOVERY:-}" ]]; then
    export CSC_IDENTITY_AUTO_DISCOVERY=false
    printf '本地构建默认关闭 Keychain 自动签名；若要使用证书，请加 --allow-keychain-signing。\n'
fi

VERSION="$(node version.cjs)"
printf '版本：%s\n架构：%s\n' "$VERSION" "$ARCH"
if ((RUN_TESTS)); then
    printf '\n==> 运行测试\n'
    npm test -- --run
fi

printf '\n==> 开始构建 DMG\n'
task package -- --mac dmg "--${ARCH}"

DMG_PATH="${ROOT_DIR}/make/Wave-darwin-${ARCH}-${VERSION}.dmg"
[[ -f "$DMG_PATH" ]] || die "构建完成但找不到 DMG：$DMG_PATH"

CHECKSUM_PATH="${DMG_PATH}.sha256"
(cd "$(dirname "$DMG_PATH")" && shasum -a 256 "$(basename "$DMG_PATH")" > "$(basename "$CHECKSUM_PATH")")
printf '\n构建完成：%s\n' "$DMG_PATH"
printf 'SHA-256：%s\n' "$(cut -d ' ' -f 1 "$CHECKSUM_PATH")"
printf '校验文件：%s\n' "$CHECKSUM_PATH"

if ((OPEN_DMG)); then
    open "$DMG_PATH"
fi
