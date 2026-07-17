// Copyright 2026, Command Line Inc.
// SPDX-License-Identifier: Apache-2.0

import { useAppTranslation } from "@/app/i18n/use-app-translation";

const UpgradeOnboardingModal_v0_14_6_Content = () => {
    const { t } = useAppTranslation();

    return (
        <div className="flex flex-col items-start gap-6 w-full mb-4 unselectable">
            <div className="text-secondary leading-relaxed">
                <p className="mb-0">{t("onboarding.release0146.intro")}</p>
            </div>

            <div className="flex w-full items-start gap-4">
                <div className="flex-shrink-0">
                    <i className="text-[24px] text-accent fa-solid fa-language"></i>
                </div>
                <div className="flex flex-col items-start gap-2 flex-1">
                    <div className="text-foreground text-base font-semibold leading-[18px]">
                        {t("onboarding.release0146.infrastructureTitle")}
                    </div>
                    <div className="text-secondary leading-5">
                        {t("onboarding.release0146.infrastructureDescription")}
                    </div>
                </div>
            </div>

            <div className="flex w-full items-start gap-4">
                <div className="flex-shrink-0">
                    <i className="text-[24px] text-accent fa-solid fa-globe"></i>
                </div>
                <div className="flex flex-col items-start gap-2 flex-1">
                    <div className="text-foreground text-base font-semibold leading-[18px]">
                        {t("onboarding.release0146.coverageTitle")}
                    </div>
                    <div className="text-secondary leading-5">{t("onboarding.release0146.coverageDescription")}</div>
                </div>
            </div>

            <div className="flex w-full items-start gap-4">
                <div className="flex-shrink-0">
                    <i className="text-[24px] text-accent fa-solid fa-people-group"></i>
                </div>
                <div className="flex flex-col items-start gap-2 flex-1">
                    <div className="text-foreground text-base font-semibold leading-[18px]">
                        {t("onboarding.release0146.maintenanceTitle")}
                    </div>
                    <div className="text-secondary leading-5">{t("onboarding.release0146.maintenanceDescription")}</div>
                </div>
            </div>
        </div>
    );
};

UpgradeOnboardingModal_v0_14_6_Content.displayName = "UpgradeOnboardingModal_v0_14_6_Content";

export { UpgradeOnboardingModal_v0_14_6_Content };
