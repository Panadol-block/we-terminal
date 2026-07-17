// Copyright 2026, Command Line Inc.
// SPDX-License-Identifier: Apache-2.0

import { atoms } from "@/app/store/global";
import { useAtomValue } from "jotai";
import { useEffect } from "react";
import { I18nextProvider } from "react-i18next";
import { normalizeLanguage } from "./config";
import { AppI18n, changeAppLanguage } from "./react-i18n";

export function AppI18nProvider({ children }: { children: React.ReactNode }): React.JSX.Element {
    const settings = useAtomValue(atoms.settingsAtom);
    const language = normalizeLanguage(settings?.["app:language"]);

    useEffect(() => {
        document.documentElement.lang = language;
        void changeAppLanguage(language);
    }, [language]);

    return <I18nextProvider i18n={AppI18n}>{children}</I18nextProvider>;
}
