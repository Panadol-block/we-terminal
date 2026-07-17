# add-i18n · 多语言接入工作流

## 1. 先确认 i18n 边界

Wave Terminal 的应用级 i18n 位于 `frontend/app/i18n/`：

```text
config.ts                         支持语言、默认语言、规范化
resources/en.ts                   English source schema 与类型
resources/zh-cn.ts                Simplified Chinese catalog
resources/index.ts                注册所有 catalog
use-app-translation.ts            React typed hook
main-translator.ts                非 React / Electron translator
context-menu.ts                   旧式区块菜单兼容桥
react-i18n-provider.tsx           Provider 与运行时切换
i18n.test.ts                      语言、key、fallback 测试
```

当前支持语言由 `config.ts` 的 `SupportedLanguages` 唯一决定：`en` 与 `zh-CN`。新增语言必须同时补齐配置、资源注册、catalog 和测试，不能只增加一个文件。

## 2. 枚举用户可见文本

在提交页面前搜索并逐项处理：

- JSX 纯文本、`title`、`aria-label`、`placeholder`、`alt`
- Button、Link、Tabs、Dropdown、Context Menu、Tooltip
- Toast、Banner、Confirm、Error、Loading、Empty、Onboarding
- ViewModel 的 `viewName`、`viewText`、按钮声明和菜单构造器
- Electron 原生菜单、更新通知、原生确认对话框

保留以下内容前先判断语义：Wave、Wave AI、WaveApp、Command Line Inc.、weDream Team、Shell 命令、路径、URL、Provider 名称、模型名、用户输入和终端输出通常不翻译。

## 3. 设计 key 与 catalog

English 是结构源，不要用 English 文本作为 key，也不要按 DOM 位置命名。优先使用已有语义域：`common`、`views`、`widgets`、`tabs`、`blocks`、`settings`、`dialogs`、`waveAi`、`menu`、`onboarding`、`release0146`。

```ts
// resources/en.ts
settings: {
    config: {
        save: "Save",
        saveWithShortcut: "Save ({{shortcut}})",
    },
},
```

```ts
// resources/zh-cn.ts
settings: {
    config: {
        save: "保存",
        saveWithShortcut: "保存（{{shortcut}}）",
    },
},
```

插值变量必须逐字保持一致，例如 `{{shortcut}}`、`{{version}}`、`{{hostname}}`。翻译只改变自然语言，不改变变量、URL、命令、快捷键和产品名。

`zh-cn.ts` 使用 `satisfies AppTranslationResource`，它能在 TypeScript 检查时发现缺失或多余 key。不要通过 `as any`、动态 key 或 locale 分支绕过类型约束。

## 4. 在正确边界接入

React 页面：

```tsx
import { useAppTranslation } from "@/app/i18n/use-app-translation";

export function Example(): React.JSX.Element {
    const { t } = useAppTranslation();
    return <button>{t("settings.config.save")}</button>;
}
```

非 React 代码：

```ts
import { getAppTranslator } from "@/app/i18n/main-translator";

const t = getAppTranslator(settings["app:language"]);
const label = t("menu.newWindow");
```

Model 不使用 React hooks。将翻译后的文本在组件边界生成，或在已有的 translator / atom 设计中传入 typed translator；不要在 Model 中读取原始 locale 并分支字符串。

旧式区块菜单必须保留回调和动态值，使用 `translateContextMenuItems` 递归翻译已知 label。用户自定义标签、主题名、信号和百分比不能被误翻译。

## 5. 验证

从仓库根目录执行：

```bash
npm test -- --run frontend/app/i18n/i18n.test.ts
npm exec tsc -- --noEmit
```

如果仓库当前没有安装 npm 依赖，先使用项目既有 package manager 安装依赖，不要擅自切换 lockfile。若 TypeScript 存在提交前已存在的基线错误，记录错误位置并确认没有新增错误。至少完成：

1. i18n 单元测试通过；
2. TypeScript resource 与 consumer key 检查通过；
3. English / Simplified Chinese 两种语言手动查看页面；
4. 窄窗口、按钮、标题栏、弹窗和长提示没有被截断或遮挡；
5. `git diff` 中没有新增的用户可见 English literal，除非它属于保留原文项。

可用以下命令做初筛，再人工判断误报：

```bash
rg -n '>[[:space:]]*[A-Za-z][^<{]*<' frontend/<changed-path>
rg -n 'title=|aria-label=|placeholder=|toast|notify|confirm' frontend/<changed-path>
```

## 6. 完成记录

在变更说明中记录：新增 key 的语义域、已同步的语言、测试命令及仍保留 English 的品牌/技术术语。若页面依赖 Electron 原生菜单或更新器，还要检查 `emain/` 的 translator 是否同步。

## 7. 验证结果同步

如果验证过程中发现新的漏翻入口、fallback 误用、插值不一致、长文本遮挡或其他可复用风险，必须在同一变更中更新 `.agent/skills/add-i18n/SKILL.md` 与本参考流程。技能文档是 i18n 验证结果的版本化记录，不是一次性说明。
