# Design Atlas — Svelte Component Prop Vocabulary

This document defines the canonical prop, event, i18n, and TypeScript conventions for `@design-atlas/svelte` components (Svelte 5 Runes). It applies first to the 8 refactored component folders (`Accordion`, `Button`, `Checkbox`, `Field`, `Label`, `Message`, `Radio`, `Truncate`) and serves as the contract for all future components.

---

## 1. TypeScript & Svelte 5 Runes

- All refactored components use `<script lang="ts">` with Svelte 5 Runes (`$props()`, `$bindable()`, `$state()`, `$derived()`, `$effect()`).
- Component props are typed via an explicit `interface Atl<ComponentName>Props` with `[key: string]: unknown` for `restProps` forwarding.
- Legacy `export let`, `$:`, `<slot>`, and `createEventDispatcher` are not used in Svelte 5 components.

---

## 2. Extra CSS Classes (`class`)

- Extra classes are **always** accepted via `class` (never `className`, `customClass`, or `extraClass`).
- Destructure `class: className = ""` from `$props()` alongside `...restProps`, merge `className` into the component's root element class list, and spread `{...restProps}` onto the root (or primary interactive) element so `data-*`, `aria-*`, `style`, and native attributes pass through cleanly.

---

## 3. DOM Reference (`ref`)

- **Every** component exposes `ref = $bindable<HTMLElement | null>(null)` (narrowed to the concrete element type, e.g., `HTMLButtonElement | null`, `HTMLInputElement | null`, `HTMLUListElement | null`, `HTMLDivElement | null`).
- `ref` is bound to the primary interactive element for form controls (`<input>`, `<button>`) and to the root container element for structural/grouping components (`<ul>`, `<div>`, `<fieldset>`).
- **Gap in scope:** `AtlAccordion` currently declares `ref` as internal `$state` and will be updated to `ref = $bindable<HTMLUListElement | null>(null)`.

---

## 4. Error & Validation Vocabulary

### Decision: `invalid` / `invalidText` on controls + `status` / `messages` on `AtlField`

| Layer | Canonical Props | Deprecated Aliases (kept for compatibility) |
| --- | --- | --- |
| Individual controls & groups (`AtlCheckbox`, `AtlCheckboxGroup`, `AtlRadio`, `AtlRadioGroup`) | `invalid?: boolean` (default `false`), `invalidText?: string` (default `""`) | `error` → `invalid`, `errorMessage` → `invalidText` |
| Multi-state field wrapper (`AtlField`) | `status?: "default" \| "error" \| "warning" \| "success"` (default `"default"`), `messages?: Partial<Record<"error" \| "warning" \| "success", string>>` | — |

### Rationale

1. **Alignment with ARIA & Carbon Svelte:** Individual inputs only have a binary validity state (`aria-invalid="true"`). Using `invalid` + `invalidText` matches `aria-invalid`, aligns with Carbon Svelte's `COMPONENT_GUIDELINES.md`, and avoids ambiguity with `kind="error"` on feedback components like `AtlMessage`.
2. **Multi-state wrapper support:** `AtlField` renders inline `<AtlMessage>` for `error`, `warning`, and `success` states—not just binary invalidity. Keeping `status` + `messages` on `AtlField` preserves warning/success feedback while automatically propagating `invalid` (`status === "error"`) to descendant controls via `field-context.js`.
3. **Non-breaking migration:** `error` and `errorMessage` remain supported as `@deprecated` aliases (`const isInvalid = $derived(invalid || error)` and `const resolvedInvalidText = $derived(invalidText || errorMessage)`).

---

## 5. Unified Size Scale

When a component supports size variants, it MUST use the canonical 3-step scale:

- `size?: "sm" | "md" | "lg"` (default `"md"`).

> Note: None of the 12 first-wave components currently expose a `size` prop per Figma specs. This rule governs all upcoming components (e.g., `AtlTextInput`, `AtlSelect`, `AtlButton` if sizes are introduced).

---

## 6. Visible Strings & i18n (`*Text` Props + `AtlLocaleProvider`)

- **No hardcoded English strings** in component markup or prop defaults.
- Visible UI strings and accessible fallback labels use the **`*Text`** suffix and fall back to `getAtlLocale().messages` from `AtlLocaleProvider`.
- Existing `*Label` / `dismissButtonLabel` props are kept as `@deprecated` aliases.

| Component | Canonical Prop | Deprecated Alias | `AtlLocaleProvider` Default Key |
| --- | --- | --- | --- |
| `AtlLabel` | `label = ""` (no hardcoded `"Label"` default) | — | — |
| `AtlLabel` | `optionalText = ""` | `optionalLabel` | `messages.label.optional` (`"(optional)"`) |
| `AtlField` | `optionalText = ""` | `optionalLabel` | `messages.label.optional` (`"(optional)"`) |
| `AtlCloseButton` | `closeText = ""` | `label` | `messages.common.close` → fallback `messages.alert.dismiss` (`"Close"`) |
| `AtlMessage` | `dismissText = ""` | `dismissButtonLabel` | `messages.common.close` → fallback `messages.alert.dismiss` (`"Close"`) |
| `AtlTruncate` | `expandText = ""`, `collapseText = ""` | `expandLabel`, `collapseLabel` | `messages.truncate.expand` (`"View more"`), `messages.truncate.collapse` (`"View less"`) |

### `AtlMessage` `timeout` Validation (`Message/TODO.md` #2)

- Numeric `timeout` values outside `[1000, 30000]` ms emit a dev-mode `console.warn` advising authors that `< 1000ms` is too short to read and `> 30000ms` should use `allowUserDismiss` instead.

---

## 7. Events & Callbacks

- **Single model (Svelte 5):** Callback props (`on<event>`) with lowercase DOM-style names: `onclick`, `onchange`, `onkeydown`, `ontoggle`, `onclose`, `onselect`.
- **Cancelable custom events:** Where preventing the default state transition makes sense (`AtlMessage` `onclose`, `AtlAccordionItem` `ontoggle`), the callback receives a detail object with a `preventDefault(): void` method. Calling `preventDefault()` aborts the internal state update (`open = false` / toggling `open`).

---

## 8. Breaking Changes & Deprecations Summary (First Wave)

### Breaking Changes (require changeset)
1. **`AtlLabel`:** Default value of `label` changes from `"Label"` to `""` (removes hardcoded English fallback). Callers relying on an empty `<AtlLabel />` rendering `"Label"` must pass `label` or `children`.

### Deprecations (non-breaking aliases preserved)
1. **`AtlCheckbox`, `AtlCheckboxGroup`, `AtlRadio`, `AtlRadioGroup`:** `error` → `@deprecated` use `invalid`; `errorMessage` → `@deprecated` use `invalidText`.
2. **`AtlLabel`, `AtlField`:** `optionalLabel` → `@deprecated` use `optionalText`.
3. **`AtlCloseButton`:** `label` → `@deprecated` use `closeText`.
4. **`AtlMessage`:** `dismissButtonLabel` → `@deprecated` use `dismissText`.
5. **`AtlTruncate`:** `expandLabel` / `collapseLabel` → `@deprecated` use `expandText` / `collapseText`.

### Additions (non-breaking)
1. **`AtlAccordion`:** Exposes `ref = $bindable<HTMLUListElement | null>(null)`.
2. **`AtlAccordionItem`:** `ontoggle` detail includes `preventDefault()` so callers can cancel toggling.
3. **`AtlMessage`:** Dev-mode `console.warn` when numeric `timeout` is `< 1000` or `> 30000`.
4. **`i18n/messages.js`:** Adds `common.close` (`"Close"` / `"Fechar"`) while preserving `alert.dismiss` as fallback.
5. **All 12 scoped components:** Migrated to `<script lang="ts">` with explicit `Props` interfaces.
