// Copyright 2026, Command Line Inc.
// SPDX-License-Identifier: Apache-2.0

import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import { AppI18nOptions, normalizeLanguage } from "./config";

export const AppI18n = i18next.createInstance();

AppI18n.use(initReactI18next).init(AppI18nOptions);

export async function changeAppLanguage(language: unknown): Promise<void> {
    const normalizedLanguage = normalizeLanguage(language);
    if (AppI18n.resolvedLanguage !== normalizedLanguage) {
        await AppI18n.changeLanguage(normalizedLanguage);
    }
}
