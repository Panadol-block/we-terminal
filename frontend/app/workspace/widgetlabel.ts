// Copyright 2026, Command Line Inc.
// SPDX-License-Identifier: Apache-2.0

import type { AppTranslationKey, AppTranslator } from "@/app/i18n/resources";

const DefaultWidgetLabelKeys = {
    "defwidget@terminal": "widgets.terminal",
    "defwidget@files": "widgets.files",
    "defwidget@web": "widgets.web",
    "defwidget@sysinfo": "widgets.systemInfo",
    "defwidget@processviewer": "widgets.processes",
} as const satisfies Record<string, AppTranslationKey>;

export function getWidgetDisplayLabel(widgetId: string, widget: WidgetConfigType, t: AppTranslator): string {
    const translationKey = DefaultWidgetLabelKeys[widgetId as keyof typeof DefaultWidgetLabelKeys];
    return translationKey == null ? (widget.label ?? "") : t(translationKey);
}
