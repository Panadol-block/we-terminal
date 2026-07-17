// Copyright 2026, Command Line Inc.
// SPDX-License-Identifier: Apache-2.0

import { useTranslation } from "react-i18next";
import { AppI18n } from "./react-i18n";
import type { AppTranslator } from "./resources";

export function useAppTranslation(): { t: AppTranslator } {
    const { t } = useTranslation(undefined, { i18n: AppI18n });
    return { t: t as AppTranslator };
}
