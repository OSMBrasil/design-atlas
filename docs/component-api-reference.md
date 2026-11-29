# Design Atlas — Component API Reference (Generated)

> Generated automatically from `packages/svelte/COMPONENT_API.json` via `packages/svelte/scripts/generate-api-docs.mjs`.

## `AtlAccordion`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `"start" \| "end"` | `"end"` | Horizontal alignment of the expand/collapse chevron icon. |
| `outline` | `boolean` | `true` | Renders an outer border with rounded corners around the accordion list. |
| `disabled` | `boolean` | `false` | Disables all descendant accordion items. |
| `type` | `"single" \| "multiple"` | `"multiple"` | Controls whether one (`"single"`) or multiple (`"multiple"`) items can be open simultaneously. |
| `ref` | `HTMLUListElement \| null` | `null` | Reference to the underlying `<ul>` list element. |
| `class` | `string` | `""` | Additional CSS classes merged onto the root element. |

## `AtlAccordionItem`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `false` | Whether the accordion panel is expanded. |
| `disabled` | `boolean` | `false` | Disables this individual accordion item. |
| `ariaLabel` | `string` | `undefined` | Accessible label override for the heading button. |
| `ref` | `HTMLButtonElement \| null` | `null` | Reference to the heading `<button>` element. |
| `id` | `string` | `useId("accordion-item", uid)` | Unique identifier for the item; auto-generated via `$props.id()` when omitted. |

### Events & Callbacks

| Callback | Type | Description |
| --- | --- | --- |
| `ontoggle` | `(detail: { open: boolean; preventDefault: () => void }) => void` | Fired before the item toggles open/closed; call `detail.preventDefault()` to cancel. |
| `onclick` | `(event: MouseEvent) => void` | Fired when the heading button is clicked. |

## `AtlButton`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `kind` | `AtlButtonKind` | `"primary"` | Visual style variant. Inherits from `<AtlButtonGroup>` when omitted. |
| `type` | `"button" \| "submit" \| "reset"` | `"button"` | Native button `type` attribute (ignored when `href` is set). |
| `disabled` | `boolean` | `false` | Disables pointer and keyboard interaction. |
| `value` | `unknown` | `undefined` | Option value used when coordinated by `<AtlButtonGroup>`. |
| `selected` | `boolean` | `false` | Standalone pressed/selected visual state. |
| `icon` | `unknown` | `null` | Optional icon definition from `@design-atlas/ms-icons`. |
| `iconPosition` | `"start" \| "end"` | `"start"` | Placement of the icon relative to the label. |
| `href` | `string` | `undefined` | Renders an `<a>` anchor element instead of `<button>` when provided. |
| `ref` | `HTMLButtonElement \| HTMLAnchorElement \| null` | `null` | Reference to the underlying `<button>` or `<a>` element. |
| `class` | `string` | `""` | Additional CSS classes merged onto the root element. |

### Events & Callbacks

| Callback | Type | Description |
| --- | --- | --- |
| `onclick` | `(event: MouseEvent) => void` | Fired when the button is clicked (not called when `disabled`). |

## `AtlButtonGroup`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `kind` | `AtlButtonGroupKind` | `"primary"` | Visual style propagated to child `<AtlButton>` elements. |
| `selectionMode` | `AtlButtonGroupMode` | `"none"` | Selection behavior for child buttons with a `value` prop. |
| `selected` | `unknown` | `undefined` | Currently selected value (single mode) or array of values (multiple mode). |
| `stacked` | `boolean` | `false` | Stacks buttons vertically instead of horizontally. |
| `ariaLabel` | `string` | `""` | Accessible label for the button group container. |
| `ref` | `HTMLDivElement \| null` | `null` | Reference to the root `<div>` element. |
| `class` | `string` | `""` | Additional CSS classes merged onto the root element. |

### Events & Callbacks

| Callback | Type | Description |
| --- | --- | --- |
| `onchange` | `(detail: { selected: unknown; value: unknown }) => void` | Fired when the group selection changes. |
| `onkeydown` | `(event: KeyboardEvent) => void` | Fired on keyboard navigation inside the group. |

## `AtlCheckbox`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` | `boolean` | `false` | Checked state for standalone usage. |
| `group` | `unknown[]` | `undefined` | Bound array of selected values for native-style checkbox groups. |
| `value` | `unknown` | `undefined` | Value associated with this checkbox when used in a group. |
| `indeterminate` | `boolean` | `false` | Indeterminate mixed visual state (automatically cleared on user toggle). |
| `disabled` | `boolean` | `false` | Disables pointer and keyboard interaction. |
| `readonly` | `boolean` | `false` | Keeps the checkbox focusable while preventing state changes (`aria-readonly="true"`). |
| `required` | `boolean` | `false` | Marks the checkbox as required. |
| `invalid` | `boolean` | `false` | Marks the checkbox as invalid (`aria-invalid="true"`). |
| `invalidText` | `string` | `""` | Inline validation error message displayed when `invalid` is true. |
| `error` | `boolean` | `false` | Marks the checkbox as invalid. |
| `errorMessage` | `string` | `""` | Inline validation error message. |
| `label` | `string` | `""` | Visible label text (overridden by `children` snippet when provided). |
| `hideLabel` | `boolean` | `false` | Visually hides the label while keeping it accessible to screen readers. |
| `visuallyHidden` | `boolean` | `false` | Alias for visually hiding the label (`.sr-only`). |
| `id` | `string` | `""` | Unique ID for the `<input>`; auto-generated via `$props.id()` when omitted. |
| `name` | `string` | `""` | Native `name` attribute for form submission. |
| `ref` | `HTMLInputElement \| null` | `null` | Reference to the underlying `<input type="checkbox">` element. |
| `class` | `string` | `""` | Additional CSS classes merged onto the root element. |

### Events & Callbacks

| Callback | Type | Description |
| --- | --- | --- |
| `oncheck` | `(checked: boolean) => void` | Fired with the new boolean checked state on user toggle. |
| `onchange` | `(event: Event) => void` | Native change event callback. |
| `onclick` | `(event: MouseEvent) => void` | Native click event callback. |
| `onkeydown` | `(event: KeyboardEvent) => void` | Native keydown event callback. |
| `onfocus` | `(event: FocusEvent) => void` | Native focus event callback. |
| `onblur` | `(event: FocusEvent) => void` | Native blur event callback. |

## `AtlCheckboxGroup`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selected` | `unknown[]` | `[]` | Array of currently selected option values. |
| `orientation` | `"vertical" \| "horizontal"` | `"vertical"` | Layout direction of the checkbox options. |
| `disabled` | `boolean` | `false` | Disables all checkboxes in the group. |
| `readonly` | `boolean` | `false` | Makes all checkboxes in the group read-only. |
| `invalid` | `boolean` | `false` | Propagates invalid state to all checkboxes in the group. |
| `error` | `boolean` | `false` | Propagates invalid state to all checkboxes in the group. |
| `name` | `string` | `""` | Shared `name` attribute propagated to child checkboxes. |
| `ariaLabel` | `string` | `""` | Accessible label for the group container (`aria-label`). |
| `ref` | `HTMLDivElement \| null` | `null` | Reference to the root `<div>` element. |
| `class` | `string` | `""` | Additional CSS classes merged onto the root element. |

### Events & Callbacks

| Callback | Type | Description |
| --- | --- | --- |
| `onchange` | `(selected: unknown[]) => void` | Fired with the updated array of selected values when any option toggles. |

## `AtlContainer`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `string` | `"md"` | — |
| `variant` | `string` | `"default"` | — |
| `open` | `boolean` | `true` | — |
| `minimized` | `boolean` | `false` | — |
| `closeText` | `string` | `""` | — |
| `closeLabel` | `string` | `""` | — |
| `toggleSheetText` | `string` | `""` | — |
| `toggleSheetLabel` | `string` | `""` | — |
| `class` | `string` | `""` | — |
| `ref` | `null \| HTMLDivElement` | `null` | — |

### Events & Callbacks

| Callback | Type | Description |
| --- | --- | --- |
| `onclose` | `(() => void) \| undefined` | — |
| `ontoggle` | `((detail: { minimized: boolean }) => void) \| undefined` | — |

## `AtlField`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | `""` | Base ID for the field and its associated control; auto-generated via `$props.id()` when omitted. |
| `labelIcon` | `unknown` | `""` | Optional leading icon passed to `<AtlLabel>`. |
| `labelDescription` | `string` | `""` | Plain-text description below the label (overridden by `description`). |
| `description` | `string \| Snippet` | `undefined` | Helper description string or snippet rendered below the label. |
| `optional` | `boolean` | `false` | Displays the localized optional indicator next to the label. |
| `optionalText` | `string` | `""` | Custom optional indicator text; defaults to `AtlLocaleProvider` (`label.optional`). |
| `optionalLabel` | `string` | `""` | Custom optional indicator text. |
| `hideLabel` | `boolean` | `false` | Visually hides the label while preserving screen-reader access. |
| `isFieldset` | `boolean` | `false` | Renders a `<fieldset>` with `<legend>` instead of `<div>` + `<label>`. |
| `disabled` | `boolean` | `false` | Disables the field and propagates disabled state to descendant controls. |
| `required` | `boolean` | `false` | Marks the field as required and propagates required state via context. |
| `status` | `AtlFieldStatus` | `"default"` | Validation status of the field; `"error"` propagates invalid state to controls. |
| `messages` | `Partial<Record<"error" \| "warning" \| "success", string>>` | `{}` | Map of inline validation message strings keyed by status (`error`, `warning`, `success`). |
| `error` | `Snippet` | `undefined` | Custom snippet rendered when `status === "error"`. |
| `warning` | `Snippet` | `undefined` | Custom snippet rendered when `status === "warning"`. |
| `success` | `Snippet` | `undefined` | Custom snippet rendered when `status === "success"`. |
| `ref` | `HTMLDivElement \| HTMLFieldSetElement \| null` | `null` | Reference to the root `<div>` or `<fieldset>` element. |
| `class` | `string` | `""` | Additional CSS classes merged onto the root element. |

## `AtlIcon`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `import("@design-atlas/ms-icons").IconDefinition \| string \| null` | `null` | — |
| `size` | `string` | `"1.5rem"` | — |
| `label` | `string` | `""` | — |
| `class` | `string` | `""` | — |
| `className` | `string` | `""` | — |
| `ref` | `null \| HTMLSpanElement \| SVGSVGElement` | `null` | — |

## `AtlIconButton`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `import("@design-atlas/ms-icons").IconDefinition \| string \| null` | `null` | — |
| `label` | `string` | `""` | — |
| `kind` | `AtlIconButtonKind \| undefined` | `undefined` | — |
| `type` | `string` | `"button"` | — |
| `disabled` | `boolean` | `false` | — |
| `value` | `unknown` | `undefined` | — |
| `selected` | `boolean` | `false` | — |
| `href` | `string \| undefined` | `undefined` | — |
| `ref` | `null \| HTMLAnchorElement \| HTMLButtonElement` | `null` | — |
| `class` | `string` | `""` | — |

### Events & Callbacks

| Callback | Type | Description |
| --- | --- | --- |
| `onclick` | `((event: MouseEvent) => void) \| undefined` | — |

## `AtlLabel`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | `""` | Fallback `for` target id when `inputId` is omitted. |
| `inputId` | `string` | `""` | ID of the associated form control (`for` attribute on `<label>`). |
| `descriptionId` | `string` | `""` | ID applied to the helper description element for `aria-describedby`. |
| `label` | `string` | `""` | Visible label text (overridden by `children` snippet when provided). |
| `icon` | `unknown` | `""` | Optional leading icon from `@design-atlas/ms-icons`. |
| `optional` | `boolean` | `false` | Appends a localized optional indicator next to the label text. |
| `optionalText` | `string` | `""` | Custom optional indicator text; defaults to `AtlLocaleProvider` (`label.optional`). |
| `optionalLabel` | `string` | `""` | Custom optional indicator text. |
| `visuallyHidden` | `boolean` | `false` | Visually hides the label while keeping it accessible to screen readers (`.sr-only`). |
| `isLegend` | `boolean` | `false` | Renders a semantic `<legend>` instead of `<div><label>` for `<fieldset>` usage. |
| `disabled` | `boolean` | `false` | Applies disabled visual styling to the label. |
| `ref` | `HTMLDivElement \| HTMLLegendElement \| null` | `null` | Reference to the root `<div>` or `<legend>` element. |
| `class` | `string` | `""` | Additional CSS classes merged onto the root element. |

## `AtlLink`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string \| undefined` | `undefined` | — |
| `external` | `boolean` | `false` | — |
| `disabled` | `boolean` | `false` | — |
| `inline` | `boolean` | `false` | — |
| `variant` | `string` | `"underline"` | — |
| `size` | `string` | `"md"` | — |
| `icon` | `import("@design-atlas/ms-icons").IconDefinition \| string \| null` | `null` | — |
| `leftIcon` | `boolean` | `false` | — |
| `externalText` | `string` | `""` | — |
| `externalLabel` | `string` | `""` | — |
| `class` | `string` | `""` | — |
| `className` | `string` | `""` | — |
| `ref` | `null \| HTMLAnchorElement` | `null` | — |

## `AtlLocaleProvider`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `locale` | `string` | `"en"` | — |
| `dir` | `string` | `"ltr"` | — |
| `messages` | `{}` | `{}` | — |
| `class` | `string` | `""` | — |
| `ref` | `null \| HTMLDivElement` | `null` | — |

## `AtlMenu`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `any[]` | `[]` | — |
| `moreThan99ItemsText` | `string` | `""` | — |
| `moreThan99ItemsLabel` | `string` | `""` | — |
| `itemsCountLabel` | `((count: number) => string) \| undefined` | `undefined` | — |
| `linkAriaLabel` | `string` | `""` | — |
| `class` | `string` | `""` | — |
| `ref` | `null \| HTMLDivElement` | `null` | — |

### Events & Callbacks

| Callback | Type | Description |
| --- | --- | --- |
| `onclose` | `(() => void) \| undefined` | — |

## `AtlMenuButton`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `""` | — |
| `iconOnly` | `boolean` | `false` | — |
| `icon` | `import("@design-atlas/ms-icons").IconDefinition \| string \| null` | `null` | — |
| `items` | `any[]` | `[]` | — |
| `open` | `boolean` | `false` | — |
| `disabled` | `boolean` | `false` | — |
| `align` | `string` | `"start"` | — |
| `direction` | `string` | `"bottom"` | — |
| `menuToggleLabel` | `string` | `"More actions"` | — |
| `class` | `string` | `""` | — |
| `ref` | `null \| HTMLButtonElement` | `null` | — |

### Events & Callbacks

| Callback | Type | Description |
| --- | --- | --- |
| `onaction` | `((event: MouseEvent) => void) \| undefined` | — |

## `AtlMenuDivider`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `class` | `string` | `""` | — |
| `ref` | `null \| HTMLHRElement` | `null` | — |

## `AtlMenuItem`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `""` | — |
| `href` | `string \| undefined` | `undefined` | — |
| `icon` | `import("@design-atlas/ms-icons").IconDefinition \| string \| null` | `null` | — |
| `badgeNumber` | `number \| undefined` | `undefined` | — |
| `chevron` | `boolean` | `false` | — |
| `shortcut` | `string` | `""` | — |
| `disabled` | `boolean` | `false` | — |
| `danger` | `boolean` | `false` | — |
| `target` | `"_blank" \| "_self" \| "_parent" \| "_top" \| undefined` | `undefined` | — |
| `rel` | `string \| undefined` | `undefined` | — |
| `class` | `string` | `""` | — |
| `ref` | `null \| HTMLAnchorElement \| HTMLButtonElement` | `null` | — |

### Events & Callbacks

| Callback | Type | Description |
| --- | --- | --- |
| `onclick` | `((event: MouseEvent) => void) \| undefined` | — |

## `AtlMessage`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `kind` | `AtlMessageKind` | `"info"` | Semantic severity and visual style of the message. |
| `inline` | `boolean` | `false` | Compact borderless inline layout for form validation messages. |
| `open` | `boolean` | `true` | Controls visibility of the message; set to `false` when dismissed. |
| `hideTitle` | `boolean` | `false` | Hides the title heading even when `title` is provided. |
| `subtitle` | `string` | `""` | Plain-text body content (used when `children` snippet is not provided). |
| `icon` | `unknown` | `null` | Custom icon override (only applied for `kind="info"` or `kind="neutral"`). |
| `allowUserDismiss` | `boolean` | `false` | Renders an `<AtlCloseButton>` so the user can dismiss the message. |
| `dismissText` | `string` | `""` | Accessible label for the dismiss button; defaults to `AtlLocaleProvider` (`common.close`). |
| `dismissButtonLabel` | `string` | `""` | Accessible label for the dismiss button. |
| `fadeIn` | `boolean` | `false` | Enables a subtle fade-in transition (automatically skipped under `prefers-reduced-motion`). |
| `timeout` | `boolean \| number` | `false` | Auto-dismiss duration in milliseconds (`true` uses 4000ms; ignored for `kind="error"`). |
| `role` | `string \| null` | `undefined` | Explicit ARIA role override (`"alert"` for error/warning, `"status"` otherwise). |
| `ref` | `HTMLDivElement \| null` | `null` | Reference to the root `<div>` element. |
| `class` | `string` | `""` | Additional CSS classes merged onto the root element. |

### Events & Callbacks

| Callback | Type | Description |
| --- | --- | --- |
| `onclose` | `(detail: { timeout: boolean; preventDefault: () => void }) => void` | Fired before the message closes; call `detail.preventDefault()` to keep it open. |

## `AtlMultiSelect`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `any[]` | `[]` | — |
| `formatOption` | `((item: unknown) => string) \| undefined` | `undefined` | — |
| `display_func` | `(a: unknown) => string` | `(a: unknown) => String(a ?? "")` | — |
| `value` | `any[]` | `[]` | — |
| `disabled` | `boolean` | `false` | — |
| `required` | `boolean` | `false` | — |
| `name` | `string` | `""` | — |
| `form` | `string` | `""` | — |
| `invalid` | `boolean` | `false` | — |
| `invalidText` | `string` | `""` | — |
| `placeholder` | `string` | `""` | — |
| `clearable` | `boolean` | `true` | — |
| `clearText` | `string` | `""` | — |
| `selectAll` | `boolean` | `true` | — |
| `selectAllText` | `string` | `""` | — |
| `icon` | `string \| null` | `null` | — |
| `id` | `string` | `""` | — |
| `label` | `string` | `""` | — |
| `optional` | `boolean` | `false` | — |
| `optionalText` | `string` | `""` | — |
| `visuallyHidden` | `boolean` | `false` | — |
| `isLegend` | `boolean` | `false` | — |
| `description` | `string` | `""` | — |
| `class` | `string` | `""` | — |
| `ref` | `null \| HTMLButtonElement` | `null` | — |

### Events & Callbacks

| Callback | Type | Description |
| --- | --- | --- |
| `onchange` | `((detail: { value: unknown[]; originalEvent?: Event }) => void) \| undefined` | — |
| `onclear` | `(() => void) \| undefined` | — |

## `AtlRadio`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `unknown` | `undefined` | Option value associated with this radio button. |
| `group` | `unknown` | `undefined` | Bound selected value for standalone radio groups. |
| `checked` | `boolean` | `false` | Checked state for standalone usage. |
| `label` | `string` | `""` | Visible label text (overridden by `children` snippet when provided). |
| `disabled` | `boolean` | `false` | Disables pointer and keyboard interaction. |
| `readonly` | `boolean` | `false` | Keeps the radio focusable while preventing selection changes (`aria-readonly="true"`). |
| `required` | `boolean` | `false` | Marks the radio button as required. |
| `invalid` | `boolean` | `false` | Marks the radio button as invalid (`aria-invalid="true"`). |
| `invalidText` | `string` | `""` | Inline validation error message displayed when `invalid` is true. |
| `error` | `boolean` | `false` | Marks the radio button as invalid. |
| `errorMessage` | `string` | `""` | Inline validation error message. |
| `labelPosition` | `"start" \| "end"` | `"end"` | Position of the label relative to the radio indicator. |
| `hideLabel` | `boolean` | `false` | Visually hides the label while keeping it accessible to screen readers. |
| `visuallyHidden` | `boolean` | `false` | Alias for visually hiding the label (`.sr-only`). |
| `id` | `string` | `""` | Unique ID for the `<input>`; auto-generated via `$props.id()` when omitted. |
| `name` | `string` | `""` | Native `name` attribute grouping radio buttons for Arrow-key navigation. |
| `ref` | `HTMLInputElement \| null` | `null` | Reference to the underlying `<input type="radio">` element. |
| `class` | `string` | `""` | Additional CSS classes merged onto the root element. |

### Events & Callbacks

| Callback | Type | Description |
| --- | --- | --- |
| `onselect` | `(value: unknown) => void` | Fired with the option's `value` when selected. |
| `onchange` | `(event: Event) => void` | Native change event callback. |
| `onclick` | `(event: MouseEvent) => void` | Native click event callback. |
| `onkeydown` | `(event: KeyboardEvent) => void` | Native keydown event callback. |
| `onfocus` | `(event: FocusEvent) => void` | Native focus event callback. |
| `onblur` | `(event: FocusEvent) => void` | Native blur event callback. |

## `AtlRadioGroup`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selected` | `unknown` | `undefined` | Currently selected radio option value. |
| `orientation` | `"vertical" \| "horizontal"` | `"vertical"` | Layout direction of the radio options. |
| `labelPosition` | `"start" \| "end"` | `"end"` | Label placement propagated to child `<AtlRadio>` options. |
| `disabled` | `boolean` | `false` | Disables all radio options in the group. |
| `readonly` | `boolean` | `false` | Makes all radio options in the group read-only. |
| `required` | `boolean` | `false` | Marks the radio group as required. |
| `invalid` | `boolean` | `false` | Propagates invalid state to all radio options in the group. |
| `error` | `boolean` | `false` | Propagates invalid state to all radio options in the group. |
| `name` | `string` | `""` | Shared `name` attribute for native Arrow-key cycling; auto-generated via `$props.id()` when omitted. |
| `ariaLabel` | `string` | `""` | Accessible label for the radiogroup container (`aria-label`). |
| `ref` | `HTMLDivElement \| null` | `null` | Reference to the root `<div>` element. |
| `class` | `string` | `""` | Additional CSS classes merged onto the root element. |

### Events & Callbacks

| Callback | Type | Description |
| --- | --- | --- |
| `onchange` | `(selected: unknown) => void` | Fired with the newly selected value when the selection changes. |

## `AtlSelect`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `any[]` | `[]` | — |
| `formatOption` | `((item: unknown) => string) \| undefined` | `undefined` | — |
| `display_func` | `(a: unknown) => string` | `(a: unknown) => String(a ?? "")` | — |
| `index` | `number` | `-1` | — |
| `value` | `unknown` | `undefined` | — |
| `disabled` | `boolean` | `false` | — |
| `required` | `boolean` | `false` | — |
| `name` | `string` | `""` | — |
| `form` | `string` | `""` | — |
| `invalid` | `boolean` | `false` | — |
| `invalidText` | `string` | `""` | — |
| `placeholder` | `string` | `""` | — |
| `variant` | `string` | `"default"` | — |
| `icon` | `string \| null` | `null` | — |
| `id` | `string` | `""` | — |
| `label` | `string` | `""` | — |
| `optional` | `boolean` | `false` | — |
| `optionalText` | `string` | `""` | — |
| `visuallyHidden` | `boolean` | `false` | — |
| `isLegend` | `boolean` | `false` | — |
| `description` | `string` | `""` | — |
| `class` | `string` | `""` | — |
| `ref` | `null \| HTMLButtonElement` | `null` | — |

### Events & Callbacks

| Callback | Type | Description |
| --- | --- | --- |
| `onchange` | `((detail: { value: unknown; index: number; originalEvent?: Event }) => void) \| undefined` | — |

## `AtlTab`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `""` | — |
| `href` | `string \| undefined` | `undefined` | — |
| `icon` | `import("@design-atlas/ms-icons").IconDefinition \| string \| null` | `null` | — |
| `disabled` | `boolean` | `false` | — |
| `class` | `string` | `""` | — |
| `ref` | `null \| HTMLAnchorElement \| HTMLButtonElement` | `null` | — |

## `AtlTabContent`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `flush` | `boolean` | `false` | — |
| `class` | `string` | `""` | — |
| `ref` | `null \| HTMLDivElement` | `null` | — |

## `AtlTabs`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `any[]` | `[]` | — |
| `selected` | `number` | `0` | — |
| `ariaLabel` | `string` | `""` | — |
| `class` | `string` | `""` | — |
| `ref` | `null \| HTMLDivElement` | `null` | — |

### Events & Callbacks

| Callback | Type | Description |
| --- | --- | --- |
| `onchange` | `((detail: { selected: number }) => void) \| undefined` | — |

## `AtlTextArea`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `""` | — |
| `placeholder` | `string` | `""` | — |
| `disabled` | `boolean` | `false` | — |
| `readonly` | `boolean` | `false` | — |
| `invalid` | `boolean` | `false` | — |
| `invalidText` | `string` | `""` | — |
| `status` | `string` | `"default"` | — |
| `resizable` | `boolean` | `true` | — |
| `resize` | `string` | `"both"` | — |
| `rows` | `number` | `3` | — |
| `width` | `number \| undefined` | `undefined` | — |
| `height` | `number` | `208` | — |
| `autosize` | `boolean` | `false` | — |
| `useRowsHeight` | `boolean` | `true` | — |
| `maxCount` | `number \| undefined` | `undefined` | — |
| `id` | `string` | `""` | — |
| `name` | `string` | `""` | — |
| `autocomplete` | `string \| undefined` | `undefined` | — |
| `minlength` | `number \| undefined` | `undefined` | — |
| `maxlength` | `number \| undefined` | `undefined` | — |
| `form` | `string` | `""` | — |
| `label` | `string` | `""` | — |
| `optional` | `boolean` | `false` | — |
| `optionalText` | `string` | `""` | — |
| `visuallyHidden` | `boolean` | `false` | — |
| `isLegend` | `boolean` | `false` | — |
| `required` | `boolean` | `false` | — |
| `description` | `string` | `""` | — |
| `class` | `string` | `""` | — |
| `ref` | `null \| HTMLTextAreaElement` | `null` | — |

### Events & Callbacks

| Callback | Type | Description |
| --- | --- | --- |
| `oninput` | `((detail: { value: string; originalEvent: Event }) => void) \| undefined` | — |
| `onchange` | `((detail: { value: string; originalEvent: Event }) => void) \| undefined` | — |

## `AtlTextInput`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | `""` | — |
| `name` | `string` | `""` | — |
| `type` | `string` | `"text"` | — |
| `inputType` | `string` | `""` | — |
| `value` | `string` | `""` | — |
| `placeholder` | `string` | `""` | — |
| `startIcon` | `string` | `""` | — |
| `endIcon` | `string` | `""` | — |
| `clearable` | `boolean` | `false` | — |
| `clearText` | `string` | `""` | — |
| `clearButtonLabel` | `string` | `""` | — |
| `invalid` | `boolean` | `false` | — |
| `invalidText` | `string` | `""` | — |
| `status` | `string` | `"default"` | — |
| `disabled` | `boolean` | `false` | — |
| `readonly` | `boolean` | `false` | — |
| `required` | `boolean` | `false` | — |
| `maxCount` | `number \| undefined` | `undefined` | — |
| `autocomplete` | `string \| undefined` | `undefined` | — |
| `inputmode` | `"none" \| "text" \| "tel" \| "url" \| "email" \| "numeric" \| "decimal" \| "search" \| undefined` | `undefined` | — |
| `pattern` | `string \| undefined` | `undefined` | — |
| `min` | `string \| number \| undefined` | `undefined` | — |
| `max` | `string \| number \| undefined` | `undefined` | — |
| `step` | `string \| number \| undefined` | `undefined` | — |
| `minlength` | `number \| undefined` | `undefined` | — |
| `maxlength` | `number \| undefined` | `undefined` | — |
| `form` | `string` | `""` | — |
| `ariaDescribedby` | `string` | `""` | — |
| `class` | `string` | `""` | — |
| `ref` | `null \| HTMLInputElement` | `null` | — |

### Events & Callbacks

| Callback | Type | Description |
| --- | --- | --- |
| `oninput` | `((detail: { value: string; originalEvent: Event }) => void) \| undefined` | — |
| `onchange` | `((detail: { value: string; originalEvent: Event }) => void) \| undefined` | — |
| `onclear` | `(() => void) \| undefined` | — |

## `AtlToggleSwitch`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `toggled` | `boolean` | `false` | Boolean toggle state, bidirectionally synced with `value`. |
| `value` | `"on" \| "off"` | `"off"` | String toggle value (`"on"` or `"off"`), bidirectionally synced with `toggled`. |
| `size` | `"sm" \| "md"` | `"md"` | Visual track and thumb size. |
| `label` | `string` | `""` | Visible label text associated with the switch. |
| `hideLabel` | `boolean` | `false` | Visually hides the label while keeping it accessible to screen readers. |
| `visuallyHidden` | `boolean` | `false` | Alias for visually hiding the label (`.sr-only`). |
| `disabled` | `boolean` | `false` | Disables pointer and keyboard interaction. |
| `readonly` | `boolean` | `false` | Keeps the switch focusable while preventing state changes (`aria-readonly="true"`). |
| `id` | `string` | `""` | Unique ID for the `<button role="switch">`; auto-generated via `$props.id()` when omitted. |
| `name` | `string` | `""` | Form field name; renders a hidden `<input type="hidden">` when provided. |
| `ref` | `HTMLButtonElement \| null` | `null` | Reference to the underlying `<button role="switch">` element. |
| `class` | `string` | `""` | Additional CSS classes merged onto the root element. |

### Events & Callbacks

| Callback | Type | Description |
| --- | --- | --- |
| `ontoggle` | `(detail: AtlToggleSwitchDetail) => void` | Fired with `{ toggled, value }` when the user toggles the switch. |
| `onchange` | `(detail: AtlToggleSwitchDetail) => void` | Fired with `{ toggled, value }` when the switch state changes. |
| `onclick` | `(event: MouseEvent) => void` | Native click event callback. |
| `onkeydown` | `(event: KeyboardEvent) => void` | Native keydown event callback. |
| `onfocus` | `(event: FocusEvent) => void` | Native focus event callback. |
| `onblur` | `(event: FocusEvent) => void` | Native blur event callback. |

## `AtlTooltip`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `""` | — |
| `direction` | `string` | `"bottom"` | — |
| `variant` | `string` | `"default"` | — |
| `icon` | `import("@design-atlas/ms-icons").IconDefinition \| string \| null` | `null` | — |
| `iconSize` | `string` | `"20px"` | — |
| `open` | `boolean` | `false` | — |
| `disabled` | `boolean` | `false` | — |
| `id` | `string` | `""` | — |
| `class` | `string` | `""` | — |
| `ref` | `null \| HTMLButtonElement \| HTMLSpanElement` | `null` | — |

## `AtlTruncate`

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `clamp` | `"end" \| "front"` | `"end"` | Side where text is clipped with an ellipsis (`"front"` is single-line only). |
| `lines` | `number` | `1` | Maximum number of visible lines before clipping. |
| `tag` | `string` | `"p"` | HTML tag used for the text wrapper element. |
| `reveal` | `"none" \| "tooltip" \| "expand"` | `"none"` | Strategy for revealing clipped text (`"none"`, `"tooltip"`, or `"expand"`). |
| `expanded` | `boolean` | `false` | Whether truncated text is currently expanded when `reveal="expand"`. |
| `expandText` | `string` | `""` | Label for the expand toggle button; defaults to `AtlLocaleProvider` (`truncate.expand`). |
| `collapseText` | `string` | `""` | Label for the collapse toggle button; defaults to `AtlLocaleProvider` (`truncate.collapse`). |
| `expandLabel` | `string` | `""` | Label for the expand toggle button. |
| `collapseLabel` | `string` | `""` | Label for the collapse toggle button. |
| `tooltipAlign` | `string` | `"top"` | Placement of the reveal tooltip when `reveal="tooltip"`. |
| `id` | `string` | `""` | Base ID for the component and tooltip; auto-generated via `$props.id()` when omitted. |
| `ref` | `HTMLElement \| null` | `null` | Reference to the root wrapper element. |
| `class` | `string` | `""` | Additional CSS classes merged onto the root element. |

## Accessibility Verification Matrix (First Wave)

| Criterion | Status | Notes |
| --- | --- | --- |
| Keyboard navigation | Verified (automated) | Covered by Storybook `play` interaction tests in Playwright Chromium |
| Screen reader semantics (ARIA) | Verified (automated) | Covered by contract tests + Storybook axe-core (`@storybook/addon-a11y`); manual NVDA/VoiceOver pass pending |
| Color contrast | Verified (automated) | Checked by axe-core in Storybook across light/dark themes |
| Forced colors (`forced-colors: active`) | Not yet verified | Manual Windows High Contrast verification pending |
| RTL layout (`dir="rtl"`) | Partially verified | Supported via logical CSS properties and Storybook Direction toolbar; full visual audit pending |
| Reduced motion (`prefers-reduced-motion`) | Verified (code) | Transitions guarded in `AtlMessage` and CSS; manual OS toggle verification pending |
