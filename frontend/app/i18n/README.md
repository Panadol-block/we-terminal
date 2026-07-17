# Application internationalization

The `i18n` module owns the desktop application's locale infrastructure. It keeps
language normalization, translation resources, React bindings, and Electron main
process translation behind one small API so feature code only consumes translation
keys.

## Features

- **Typed resources**: English is the source schema and TypeScript rejects missing
  or unknown translation keys.
- **Shared locale policy**: both renderer and Electron main process accept only the
  supported locale identifiers and fall back to English.
- **Persistent selection**: the selected locale is stored in Wave settings as
  `app:language` and synchronized to the renderer at runtime.
- **No runtime downloads**: catalogs ship inside the application bundle, so startup
  and offline use do not depend on a translation service.
- **Centralized legacy-menu bridge**: renderer context menus are translated
  recursively in one adapter while older view models are migrated away from raw
  labels.

## Usage

React components use the typed `react-i18next` hook:

```tsx
import { useAppTranslation } from "@/app/i18n/use-app-translation";

export function Example(): React.JSX.Element {
  const { t } = useAppTranslation();
  return <span>{t("common.settings")}</span>;
}
```

Electron main-process code uses the framework-independent translator:

```ts
import { getAppTranslator } from "@/app/i18n/main-translator";

const t = getAppTranslator(settings["app:language"]);
const label = t("menu.newWindow");
```

## Adding a translation

1. Add the English source string to `resources/en.ts`.
2. Add the same key to every other catalog, such as `resources/zh-cn.ts`.
3. Use the key through `t(...)`; do not inline locale conditionals in components.
4. Run the i18n tests and the frontend type checker.

## Integration points

- `frontend/app/workspace/widgets.tsx` owns the language selector.
- `frontend/app/view/waveconfig/` consumes the first translated settings domain.
- `frontend/app/tab/` and `frontend/app/block/` consume the translated workspace
  shell and connection lifecycle domains.
- `frontend/app/element/quicktips.tsx` consumes the translated 使用技巧、快捷键、wsh
  命令与帮助内容。
- `context-menu.ts` translates legacy block-menu labels and nested submenus without
  changing callbacks or user-defined labels.
- `emain/emain-menu.ts` and `emain/emain-dock-menu.ts` translate native macOS menus.
- `emain/updater.ts` translates native update notifications and dialogs.
- `pkg/wconfig/settingsconfig.go` validates the persisted `app:language` value.

## Directory structure

```text
i18n/
├── DESIGN.md
├── README.md
├── config.ts
├── context-menu.ts
├── i18n.test.ts
├── main-translator.ts
├── react-i18n.ts
├── react-i18n-provider.tsx
├── use-app-translation.ts
└── resources/
    ├── en.ts
    ├── index.ts
    └── zh-cn.ts
```

## Related documentation

- [Design](DESIGN.md)
- [react-i18next](https://react.i18next.com/)
- [i18next TypeScript](https://www.i18next.com/overview/typescript)
