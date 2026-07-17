// Copyright 2026, Command Line Inc.
// SPDX-License-Identifier: Apache-2.0

import { getAppTranslator } from "@/app/i18n/main-translator";
import { describe, expect, test } from "vitest";
import { getWidgetDisplayLabel } from "./widgetlabel";

describe("getWidgetDisplayLabel", () => {
    test("translates built-in sidebar widgets", () => {
        const t = getAppTranslator("zh-CN");
        expect(getWidgetDisplayLabel("defwidget@terminal", { label: "terminal", blockdef: { meta: {} } }, t)).toBe(
            "终端"
        );
        expect(getWidgetDisplayLabel("defwidget@files", { label: "files", blockdef: { meta: {} } }, t)).toBe("文件");
        expect(getWidgetDisplayLabel("defwidget@web", { label: "web", blockdef: { meta: {} } }, t)).toBe("网页");
    });

    test("preserves labels for user-defined widgets", () => {
        const t = getAppTranslator("zh-CN");
        expect(getWidgetDisplayLabel("custom@terminal", { label: "Production", blockdef: { meta: {} } }, t)).toBe(
            "Production"
        );
    });
});
