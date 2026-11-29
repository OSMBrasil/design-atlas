# @design-atlas/svelte

Svelte components for the Design Atlas design system.

## Installation

```bash
npm install @design-atlas/svelte
```

## Usage

```svelte
<script>
  import { AtlButton, AtlMessage, AtlField } from '@design-atlas/svelte';
</script>

<AtlButton>Click me</AtlButton>
<AtlMessage kind="info">This is an info message</AtlMessage>
<AtlField label="Name" placeholder="Enter your name" />
```

## Available Components

- `AtlAccordion` / `AtlAccordionItem` - Compositional accordion component
- `AtlButton` / `AtlButtonGroup` - Button and grouped button set components
- `AtlCheckbox` / `AtlCheckboxGroup` - Checkbox input and group components
- `AtlField` - Form field wrapper (label, description, help text, validation) for form controls
- `AtlLabel` - Form label component
- `AtlLink` - Link component
- `AtlMessage` - Contextual static message and inline validation component
- `AtlRadio` / `AtlRadioGroup` - Radio button and group components
- `AtlSelect` - Select dropdown component
- `AtlTextArea` - Multi-line text input
- `AtlTextInput` - Single-line text input
- `AtlToggleSwitch` - Binary toggle switch component
- `AtlTooltip` - Tooltip component
- `AtlTruncate` - Overflow text clipping component (with `truncate` action)

## Requirements

- Svelte 5.0.0 or higher

## License

MIT
