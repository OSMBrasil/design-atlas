---
"@design-atlas/react": minor
---

**Breaking:** `AtlTextArea` renders only the text box (plus the optional character counter). Remove `label`, `description`, `optional`, `optionalText`, `visuallyHidden` and `isLegend`; wrap it in `AtlField` for the label and messages, or pass `aria-label` when standalone. Inside `AtlField` it now takes the field's `id`, `aria-describedby`, `disabled`, `required` and error state.
