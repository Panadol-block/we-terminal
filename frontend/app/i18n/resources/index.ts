// Copyright 2026, Command Line Inc.
// SPDX-License-Identifier: Apache-2.0

import { EnglishTranslation } from "./en";
import { SimplifiedChineseTranslation } from "./zh-cn";

export const TranslationResources = {
    en: { translation: EnglishTranslation },
    "zh-CN": { translation: SimplifiedChineseTranslation },
} as const;

export { EnglishTranslation } from "./en";
export type { AppTranslationKey, AppTranslator } from "./en";
