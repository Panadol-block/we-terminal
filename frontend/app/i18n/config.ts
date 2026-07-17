// Copyright 2026, Command Line Inc.
// SPDX-License-Identifier: Apache-2.0

import type { InitOptions } from "i18next";
import type { AppTranslationKey } from "./resources";
import { TranslationResources } from "./resources";

export const SupportedLanguages = ["en", "zh-CN"] as const;
export type SupportedLanguage = (typeof SupportedLanguages)[number];

export const DefaultLanguage: SupportedLanguage = "en";

export const LanguageOptions = [
    { value: "en", labelKey: "common.english" },
    { value: "zh-CN", labelKey: "common.simplifiedChinese" },
] as const satisfies ReadonlyArray<{ value: SupportedLanguage; labelKey: AppTranslationKey }>;

export function normalizeLanguage(language: unknown): SupportedLanguage {
    if (typeof language !== "string") {
        return DefaultLanguage;
    }
    return SupportedLanguages.find((supportedLanguage) => supportedLanguage === language) ?? DefaultLanguage;
}

export const AppI18nOptions = {
    resources: TranslationResources,
    supportedLngs: [...SupportedLanguages],
    fallbackLng: DefaultLanguage,
    lng: DefaultLanguage,
    defaultNS: "translation",
    load: "currentOnly",
    initAsync: false,
    returnNull: false,
    interpolation: {
        escapeValue: false,
    },
} satisfies InitOptions;
