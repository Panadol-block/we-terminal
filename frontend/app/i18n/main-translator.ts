// Copyright 2026, Command Line Inc.
// SPDX-License-Identifier: Apache-2.0

import i18next from "i18next";
import { AppI18nOptions, normalizeLanguage } from "./config";
import type { AppTranslator } from "./resources";

const MainI18n = i18next.createInstance();
MainI18n.init(AppI18nOptions);

export function getAppTranslator(language: unknown): AppTranslator {
    return MainI18n.getFixedT(normalizeLanguage(language)) as AppTranslator;
}
