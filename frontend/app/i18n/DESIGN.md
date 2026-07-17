# Application internationalization design

## Scope

### Phase 1 goals

- Introduce a conventional `i18next` + `react-i18next` foundation.
- Support English (`en`) and Simplified Chinese (`zh-CN`).
- Persist the locale in the existing Wave settings pipeline.
- Add a language selector to the settings menu.
- Translate the primary settings surface and custom Electron menu labels.
- Keep catalogs typed, centralized, testable, and safe to extend.

### Phase 2 goals

- Translate the core workspace chrome: tab bars, tab context menus, workspace
  switching/editing, update status, and loading/empty states.
- Translate block-frame actions, connection health/status messaging, and durable
  SSH session controls.
- Translate native confirmation dialogs for closing tabs/windows and deleting
  workspaces.
- Keep non-React menu builders pure by passing the typed translator explicitly.

### Non-goals

- Translating terminal output, user-authored content, remote errors, or third-party
  applications.
- Locale-specific date, number, or relative-time formatting. Those APIs will be
  added when a translated feature first requires them.
- Runtime catalog downloads, crowd-sourced translation, or automatic translation.
- Completing every legacy screen in phase 1.

## Architecture

```text
settings.json / RPC                    bundled catalogs
       │                                      │
       ▼                                      ▼
  app:language ──► normalizeLanguage ──► i18next options
       │                                      │
       ├── renderer ─► react-i18next provider ─► React components
       │
       └── Electron main ─► fixed translator ─► native menu templates
```

### Components

- **`config.ts`**: locale identifiers, metadata, normalization, and shared i18next
  options. This module must remain free of React and browser dependencies.
- **`resources/*`**: bundled catalogs. English defines the structural source of
  truth; all other catalogs must satisfy the same recursive shape.
- **`react-i18n.ts`**: renderer-owned i18next instance configured with
  `initReactI18next`.
- **`react-i18n-provider.tsx`**: observes Wave settings, changes the active locale,
  and synchronizes the root HTML `lang` attribute.
- **`main-translator.ts`**: main-process-owned i18next instance. It exposes fixed
  translators so native menu construction has no React dependency.
- **`context-menu.ts`**: a renderer compatibility adapter that recursively maps
  known legacy block-menu labels to typed keys while preserving callbacks, dynamic
  theme names, percentages, signals, and other user-controlled labels.
- **`use-app-translation.ts`**: a narrow typed hook that validates consumer keys
  without introducing global module augmentation into the repository.

## Data flow

1. Go loads the default or user-defined `app:language` setting.
2. Renderer bootstrap initializes i18next before the first React render.
3. `AppI18nProvider` watches settings events and applies later locale changes.
4. The settings selector persists changes through `SetConfigCommand`; the existing
   config event refreshes all renderer windows.
5. Electron rebuilds its custom menu labels when config changes.
6. Unknown, missing, or legacy locale values normalize to English.

## Design decisions

| Date       | Decision                               | Rationale                                                                                       | Impact                                                        |
| ---------- | -------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| 2026-07-14 | Use `i18next` and `react-i18next`      | Mature ecosystem, first-class React integration, typed resources, and runtime language changes  | Adds two focused dependencies                                 |
| 2026-07-14 | Bundle catalogs at compile time        | Deterministic startup and full offline behavior                                                 | Catalog updates require an app release                        |
| 2026-07-14 | Store `app:language` in Wave settings  | Reuses validation, persistence, and cross-window config events                                  | Backend schema gains one enum field                           |
| 2026-07-14 | English is the source schema           | Gives every locale one stable key contract                                                      | New English keys require all catalogs to be updated           |
| 2026-07-14 | Translate by semantic keys             | Keeps wording independent of component structure                                                | Initial migration requires replacing literals deliberately    |
| 2026-07-16 | Centralize legacy context-menu mapping | Covers nested menus consistently without spreading locale conditionals through non-React models | Adapter remains narrow and is removed as producers adopt keys |

## Code quality constraints

- Translation resources contain text only; feature logic stays in feature modules.
- Components never branch on raw locale strings for translated copy.
- Shared i18n configuration imports no React or Electron APIs.
- Keys describe meaning (`settings.config.save`), not English text or DOM position.
- Catalogs remain nested by domain and must not become a single flat catch-all list.
- All supported locales are explicitly allowlisted and covered by tests.

## Security

### Threats

- A malformed persisted locale could select unexpected resources or create a file
  lookup path if used without validation.
- Rendering translated HTML could introduce injection risks.
- Translating user-controlled values could misrepresent data or hide unsafe input.

### Controls

- `normalizeLanguage` accepts only compile-time locale identifiers and otherwise
  falls back to English.
- Native confirmation dialogs fall back to the English translator if current
  settings cannot be loaded, so configuration lookup failures never block close or
  delete actions.
- Catalogs are static imports; locale values never become filesystem or network
  paths.
- React renders translations as text. The module does not use `dangerouslySetInnerHTML`
  or translation-driven raw HTML.
- User data is interpolated as data, never treated as a translation key.

## Verification strategy

- Unit-test supported and unsupported locale normalization.
- Unit-test representative English and Chinese translations plus fallback behavior.
- Type-check all resource and consumer keys.
- Run frontend tests/build and Go config tests after generated schema updates.
- Re-run module, change, quality, and security verification gates before delivery.

## Phase boundary

Phase 1 establishes the infrastructure and migrates the settings/native-menu path.
Phase 2 migrates the core workspace shell and connection lifecycle. Later phases
should continue one feature domain at a time (AI, preview/web tools, onboarding, and
help content) and add formatting helpers only when their first real call site appears.

## Change history

### 2026-07-14 - Phase 1 design

Defined the typed, offline, settings-backed application i18n foundation.

### 2026-07-15 - Phase 2 workspace shell

Extended the catalog boundary to core navigation, block controls, connection state,
durable sessions, and destructive native confirmations.

### 2026-07-16 - Context menus and updater prompts

Added recursive translation for legacy block menus and connected native update
notifications, availability messages, and install prompts to the active language.

### 2026-07-16 - Quick tips

Moved the 使用技巧 page's headings, shortcut descriptions, `wsh` command help, and
documentation links into the typed catalogs so the page follows the active locale.
