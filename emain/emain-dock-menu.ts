// Copyright 2026, Command Line Inc.
// SPDX-License-Identifier: Apache-2.0

import { getAppTranslator } from "@/app/i18n/main-translator";
import { RpcApi } from "@/app/store/wshclientapi";
import * as electron from "electron";
import { fireAndForget } from "../frontend/util/util";
import { unamePlatform } from "./emain-platform";
import { createNewWaveWindow } from "./emain-window";
import { ElectronWshClient } from "./emain-wsh";

export function makeDockTaskbar(): void {
    if (unamePlatform !== "darwin") {
        return;
    }
    fireAndForget(async () => {
        let language: unknown;
        try {
            const fullConfig = await RpcApi.GetFullConfigCommand(ElectronWshClient);
            language = fullConfig?.settings?.["app:language"];
        } catch (e) {
            console.error("Error fetching config for dock menu:", e);
        }
        const t = getAppTranslator(language);
        const dockMenu = electron.Menu.buildFromTemplate([
            {
                label: t("menu.newWindow"),
                click() {
                    fireAndForget(createNewWaveWindow);
                },
            },
        ]);
        electron.app.dock.setMenu(dockMenu);
    });
}
