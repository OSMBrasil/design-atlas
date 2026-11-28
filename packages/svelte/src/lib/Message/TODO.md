# `AtlMessage` — Remaining Refactoring & Follow-Up Tasks

This document tracks the items that were intentionally deferred or remain pending from the original `AtlAlert` → `AtlMessage` refactoring proposal on branch `message`.

## 1. Dedicated Ephemeral Notification / Toast Component
- [ ] Create a separate floating/temporary notification component (`AtlToast` or `AtlNotification`) for transient system feedback (stacking/positioning, optional `caption`/timestamp, and optional actionable `alertdialog` mode with `actions` slot).
- `AtlMessage` now covers inline contextual messages, boxed callouts, user dismissal (`AtlCloseButton`), `fadeIn`, and `timeout` with built-in hover/focus pause.

## 2. Stricter `timeout` Validation
- [ ] Add a range validator (or dev-mode `console.warn`) for numeric `timeout` values in `AtlMessage.svelte` (see `TODO` comment on the `timeout` prop):
  - Too short (e.g., `< 1000ms`): users may not have enough time to read the message.
  - Too long (e.g., `> 10000ms`–`30000ms`): the message should likely be user-dismissible rather than auto-dismissed.

## 3. VitePress Documentation (`apps/docs/`)
- [ ] Rename and rewrite `apps/docs/components/demos/alert.md` → `apps/docs/components/demos/message.md` following the `atlas-component-docs` skill (when to use, anatomy, tokens, icons, do/don't, Storybook `<iframe>`, and mandatory accessibility testing status table).
- [ ] Update the sidebar entry in `apps/docs/.vitepress/config.js`.
- [ ] Update lingering `AtlAlert` references in `apps/docs/components/demos/field.md` and `apps/docs/using-atlas/developing.md`.

## 4. i18n Message Namespace (`packages/svelte/src/lib/i18n/messages.js`)
- [ ] `AtlCloseButton` currently reads the default `"Close"` label from `atlLocale.messages.alert.dismiss`. Migrate or alias this key under `message` (or a shared `common.close` key) while maintaining backward compatibility for `AtlLocaleProvider` overrides.

## 5. Automated & Manual Testing
- [ ] Run `pnpm test:storybook` (Vitest + Playwright Chromium) to verify all `play` interaction tests in `apps/storybook/src/stories/Message.stories.svelte` pass in a real browser.
- [ ] Add an automated `play` test for `AutoDismiss` covering:
  - Timer auto-dismissal after timeout.
  - Pausing on pointer hover (`mouseenter`) and focus (`focusin`), and resuming on leave.
  - Confirming `kind="error"` ignores `timeout`.
- [ ] Run manual accessibility checks (keyboard-only flow, high-contrast mode, 200% zoom, RTL layout, and screen readers such as NVDA/VoiceOver for `role="status"` vs `role="alert"`).

## 6. `Button/` Storybook Migration & `AtlCloseButton` Docs
- [ ] Migrate `apps/storybook/src/stories/Button.stories.ts` (and remove `ButtonWrapper.svelte`) to native Svelte CSF v5 (`Button.stories.svelte` + `Button.mdx`), documenting both `AtlButton` and the new `AtlCloseButton`.

## 7. Cross-Package References
- [ ] Update remaining `AtlAlert` references in `packages/mcp/` skills/prompts and align `packages/react` when `AtlMessage` is implemented there.
