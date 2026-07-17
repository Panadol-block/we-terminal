# Wave Terminal Agent Rules

This file is the portable entry point for AI coding agents working in this repository.

Before changing code, read:

- `.agent/rules/overview.md` for the project architecture.
- `.agent/rules/rules.md` for repository-wide coding conventions.

For task-specific work, read the matching guide under `.agent/skills/` before editing.
The `.roo/rules/` directory remains as the Roo Code workspace adapter.

Internationalization is a completion gate: whenever a change adds or modifies a
user-visible page, view, dialog, menu, notification, tooltip, accessibility label,
or error message, read `.agent/skills/add-i18n/SKILL.md` and complete its English and
all-supported-locale steps before marking the task done.

Build and release work is also gated: read `.agent/skills/build-installer/SKILL.md`
before changing packaging scripts, Taskfile/electron-builder settings, versions,
artifacts, signing, or installation verification. If implementation or verification
changes either i18n or packaging behavior, update the corresponding Skill and its
references in the same change so the instructions do not drift.
