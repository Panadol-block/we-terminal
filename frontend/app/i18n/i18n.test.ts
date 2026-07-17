// Copyright 2026, Command Line Inc.
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, test } from "vitest";
import { DefaultLanguage, normalizeLanguage } from "./config";
import { translateContextMenuItems } from "./context-menu";
import { getAppTranslator } from "./main-translator";
import { AppI18n, changeAppLanguage } from "./react-i18n";

describe("application i18n", () => {
    test("normalizes supported languages", () => {
        expect(normalizeLanguage("en")).toBe("en");
        expect(normalizeLanguage("zh-CN")).toBe("zh-CN");
    });

    test("falls back for unsupported or malformed values", () => {
        expect(normalizeLanguage("zh-TW")).toBe(DefaultLanguage);
        expect(normalizeLanguage(null)).toBe(DefaultLanguage);
    });

    test("translates representative keys in both catalogs", () => {
        expect(getAppTranslator("en")("common.settings")).toBe("Settings");
        expect(getAppTranslator("zh-CN")("common.settings")).toBe("设置");
        expect(getAppTranslator("zh-CN")("settings.config.saveWithShortcut", { shortcut: "Cmd+S" })).toBe(
            "保存（Cmd+S）"
        );
        expect(getAppTranslator("zh-CN")("blocks.connection.connectedTo", { connection: "dev@example.com" })).toBe(
            "已连接到 dev@example.com"
        );
        expect(getAppTranslator("zh-CN")("dialogs.closeTabQuestion")).toBe("确定要关闭此标签页吗？");
        expect(getAppTranslator("zh-CN")("waveAi.welcome.title")).toBe("欢迎使用 Wave AI");
        expect(getAppTranslator("zh-CN")("widgets.terminal")).toBe("终端");
        expect(getAppTranslator("zh-CN")("menu.copy")).toBe("复制");
        expect(getAppTranslator("zh-CN")("onboarding.updateTitle", { version: "v0.14.6" })).toBe("Wave v0.14.6 更新");
        expect(getAppTranslator("zh-CN")("about.localizationMaintainer")).toContain("weDream Team");
        expect(getAppTranslator("zh-CN")("dialogs.quitQuestion")).toBe("确定要退出 Wave Terminal 吗？");
        expect(getAppTranslator("zh-CN")("quickTips.header.title")).toBe("标题栏图标");
        expect(getAppTranslator("zh-CN")("quickTips.keybindings.tabSwitching", { modifier: "Cmd" })).toBe(
            "标签页切换（Cmd）"
        );
        expect(getAppTranslator("zh-CN")("terminal.linkHint", { modifier: "Cmd" })).toBe(
            "按住 Cmd 点击以打开链接"
        );
    });

    test("uses English for an unsupported persisted locale", () => {
        expect(getAppTranslator("invalid")("common.language")).toBe("Language");
    });

    test("switches the renderer catalog at runtime", async () => {
        await changeAppLanguage("zh-CN");
        expect(AppI18n.t("tabs.new")).toBe("新建标签页");

        await changeAppLanguage("en");
        expect(AppI18n.t("tabs.new")).toBe("New Tab");
    });

    test("translates block context menus recursively", () => {
        const translated = translateContextMenuItems(
            [
                { label: "File Browser", submenu: [{ label: "Default (12px)" }, { label: "Open URL (example.com)" }] },
                { label: "Refresh Interval", submenu: [{ label: "5 seconds" }] },
            ],
            getAppTranslator("zh-CN")
        );

        expect(translated[0].label).toBe("文件浏览器");
        expect(translated[0].submenu?.map((item) => item.label)).toEqual(["默认（12px）", "打开网址（example.com）"]);
        expect(translated[1].label).toBe("刷新间隔");
        expect(translated[1].submenu?.[0].label).toBe("5 秒");
    });
});
