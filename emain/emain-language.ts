// Copyright 2026, Command Line Inc.
// SPDX-License-Identifier: Apache-2.0

let currentAppLanguage: unknown = "en";

export function setMainAppLanguage(language: unknown): void {
    currentAppLanguage = language;
}

export function getMainAppLanguage(): unknown {
    return currentAppLanguage;
}
