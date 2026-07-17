// Copyright 2026, Command Line Inc.
// SPDX-License-Identifier: Apache-2.0

import type { AppTranslationKey, AppTranslator } from "./resources";

const ContextMenuLabelKeys: Partial<Record<string, AppTranslationKey>> = {
    Advanced: "blocks.menu.advanced",
    "Allow Bracketed Paste Mode": "blocks.menu.allowBracketedPaste",
    Bar: "blocks.menu.bar",
    "Bar (Blinking)": "blocks.menu.barBlinking",
    Block: "blocks.menu.block",
    "Block (Blinking)": "blocks.menu.blockBlinking",
    "Clear Cookies and Storage (All Web Widgets)": "blocks.menu.clearCookiesStorage",
    "Clear History": "blocks.menu.clearHistory",
    "Clear Output On Restart": "blocks.menu.clearOutputOnRestart",
    "Close DevTools": "blocks.menu.closeDevTools",
    "Close Toolbar": "blocks.menu.closeToolbar",
    "Copy File Name": "blocks.menu.copyFileName",
    "Copy File Name (Shell Quoted)": "blocks.menu.copyFileNameShellQuoted",
    "Copy Full File Name": "blocks.menu.copyFullFileName",
    "Copy Full File Name (Shell Quoted)": "blocks.menu.copyFullFileNameShellQuoted",
    "Copy Full Path": "blocks.menu.copyFullPath",
    "Copy PID": "blocks.menu.copyPid",
    "Copy URL to Clipboard": "blocks.menu.copyUrlToClipboard",
    "Debug Connection": "blocks.menu.debugConnection",
    Default: "blocks.menu.default",
    "Default Settings": "blocks.menu.defaultSettings",
    Delete: "blocks.menu.delete",
    "Directory Sort Order": "blocks.menu.directorySortOrder",
    "Download File": "blocks.menu.downloadFile",
    "Editor Font Size": "blocks.menu.editorFontSize",
    "File Browser": "blocks.menu.fileBrowser",
    "Font Size": "blocks.menu.fontSize",
    "Force Restart Controller": "blocks.menu.forceRestartController",
    "Hide Navigation": "blocks.menu.hideNavigation",
    Info: "blocks.menu.info",
    "Kill Process": "blocks.menu.killProcess",
    "Mobile: Android": "blocks.menu.mobileAndroid",
    "Mobile: iPhone": "blocks.menu.mobileIphone",
    "No Transparency": "blocks.menu.noTransparency",
    Off: "blocks.menu.off",
    On: "blocks.menu.on",
    "Open DevTools": "blocks.menu.openDevTools",
    "Open Preview in New Block": "blocks.menu.openPreviewNewBlock",
    "Open Terminal Here": "blocks.menu.openTerminalHere",
    "Open URL": "blocks.menu.openUrl",
    "Open URL in External Browser": "blocks.menu.openUrlExternal",
    "Plot Type": "blocks.menu.plotType",
    "Refresh Interval": "blocks.menu.refreshInterval",
    "1 second": "blocks.menu.refreshOneSecond",
    "2 seconds": "blocks.menu.refreshTwoSeconds",
    "5 seconds": "blocks.menu.refreshFiveSeconds",
    "Remix WaveApp in Builder": "blocks.menu.remixWaveApp",
    "Restart Session in Durable Mode": "blocks.menu.restartSessionDurable",
    "Restart Session in Standard Mode": "blocks.menu.restartSessionStandard",
    "Restart WaveApp": "blocks.menu.restartWaveApp",
    "Restart WaveApp and Force Rebuild": "blocks.menu.restartWaveAppForceRebuild",
    "Revert File": "blocks.menu.revertFile",
    "Save File": "blocks.menu.saveFile",
    "Save Session As...": "blocks.menu.saveSessionAs",
    "Send to Wave AI": "blocks.menu.sendToWaveAi",
    "Session Durability": "blocks.menu.sessionDurability",
    "Set Block Homepage": "blocks.menu.setBlockHomepage",
    "Set Default Homepage": "blocks.menu.setDefaultHomepage",
    "Set Zoom Factor": "blocks.menu.setZoomFactor",
    Signal: "blocks.menu.signal",
    Cursor: "blocks.menu.cursor",
    Transparency: "blocks.menu.transparency",
    "Run On Startup": "blocks.menu.runOnStartup",
    "Split Horizontally": "blocks.menu.splitHorizontally",
    "Split Vertically": "blocks.menu.splitVertically",
    Name: "blocks.menu.directoryName",
    "Last Modified": "blocks.menu.lastModified",
    "Show Hidden Files": "blocks.menu.showHiddenFiles",
    "New File": "blocks.menu.newFile",
    "New Folder": "blocks.menu.newFolder",
    Rename: "blocks.menu.rename",
    "Stop WaveApp": "blocks.menu.stopWaveApp",
    Themes: "blocks.menu.themes",
    "Transparent Background": "blocks.menu.transparentBackground",
    Underline: "blocks.menu.underline",
    "Underline (Blinking)": "blocks.menu.underlineBlinking",
    "Un-Hide Navigation": "blocks.menu.unhideNavigation",
    "User Agent Type": "blocks.menu.userAgentType",
    "Word Wrap": "blocks.menu.wordWrap",
    Copy: "menu.copy",
    Paste: "menu.paste",
    Reset: "blocks.menu.reset",
    "Magnify Block": "blocks.actions.magnify",
    "Un-Magnify Block": "blocks.actions.unMagnify",
};

function translateContextMenuLabel(label: string, t: AppTranslator): string {
    const directKey = ContextMenuLabelKeys[label];
    if (directKey) {
        return t(directKey);
    }

    const defaultFontSizeMatch = /^Default \((\d+)px\)$/.exec(label);
    if (defaultFontSizeMatch) {
        return t("blocks.menu.defaultWithFontSize", { size: defaultFontSizeMatch[1] });
    }

    const defaultStateMatch = /^Default \((On|Off)\)$/.exec(label);
    if (defaultStateMatch) {
        return t("blocks.menu.defaultWithState", {
            state: t(defaultStateMatch[1] === "On" ? "blocks.menu.on" : "blocks.menu.off"),
        });
    }

    const openUrlMatch = /^Open URL \((.+)\)$/.exec(label);
    if (openUrlMatch) {
        return t("blocks.menu.openUrlWithHost", { hostname: openUrlMatch[1] });
    }

    const nativeLabelMatch = /^(Reveal|Open File) in (Finder|Explorer|File Manager|Default Application)$/.exec(label);
    if (nativeLabelMatch) {
        const manager = nativeLabelMatch[2];
        return t(nativeLabelMatch[1] === "Reveal" ? "blocks.menu.revealInManager" : "blocks.menu.openFileInManager", {
            manager,
        });
    }

    return label;
}

export function translateContextMenuItems(items: ContextMenuItem[], t: AppTranslator): ContextMenuItem[] {
    return items.map((item) => ({
        ...item,
        label: item.label == null ? item.label : translateContextMenuLabel(item.label, t),
        submenu: item.submenu ? translateContextMenuItems(item.submenu, t) : item.submenu,
    }));
}
