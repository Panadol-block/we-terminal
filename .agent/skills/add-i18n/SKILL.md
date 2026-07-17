---
name: add-i18n
description: 为 Wave Terminal 新增或修改用户可见页面、组件、菜单和提示接入多语言，并在交付前完成所有受支持语言的翻译、类型检查与测试。
user-invocable: true
argument-hint: <page-or-component-path>
---

# 添加多语言项

> 任何用户可见内容都不得只提交 English。先读 `references/workflow.md`，再开始实现。

## 何时使用

- 新增或修改页面、View、Modal、Dialog、Onboarding、设置项或空状态
- 新增按钮、菜单、Tooltip、Placeholder、ARIA 文本、Toast、错误提示或原生菜单
- 修改用户可见的更新提示、发行说明、Wave AI 文案或连接状态

## 何时不使用

- 只修改内部算法、日志、终端输出或用户自定义内容，且没有改变应用 UI 文案时
- 只调整样式、布局或行为，且没有新增或修改任何用户可见文本时

## 强制规则

1. 不在 JSX、Model、菜单构造器或通知逻辑中硬编码用户可见字符串。
2. 以 `frontend/app/i18n/resources/en.ts` 作为 key schema，再同步当前所有 catalog（目前为 `zh-cn.ts`）。
3. React 使用 `useAppTranslation`；非 React 代码使用 `getAppTranslator`；旧式区块菜单使用 `translateContextMenuItems`。
4. 品牌名、产品名、命令、URL、模型名和用户输入不是翻译项，但必须确认是否应保持原文。
5. 插值变量名、数量、占位符和换行语义在所有语言中必须一致；不要用字符串拼接替代插值。

## 主流程

1. 枚举页面全部用户可见文本，按语义域设计稳定的 dot key。
2. 先写 English，再写每个支持语言；让 `satisfies AppTranslationResource` 捕获缺失或多余 key。
3. 在组件或对应 translator 边界接入 key，确保切换语言后文本会重新渲染。
4. 为代表性 key 增加 `frontend/app/i18n/i18n.test.ts` 测试，并检查长中文文本的布局。
5. 执行参考流程中的测试、类型检查和 diff 检查，确认没有遗留硬编码文案。

## 完成门槛

- English 与当前所有支持语言 key 结构一致。
- 页面在 English 和 Simplified Chinese 下均有可见文本，不依赖静默 fallback。
- i18n 测试、相关前端测试和 TypeScript 检查通过。
- 新增语言时同步更新 `config.ts`、`resources/index.ts`、catalog、测试与文档。
- 如果验证发现新的遗漏类型、入口或布局风险，同一变更中补充本 Skill 与 `references/workflow.md`，避免下一次重复漏翻。

详细步骤、命令和排查清单见 [references/workflow.md](references/workflow.md)。
