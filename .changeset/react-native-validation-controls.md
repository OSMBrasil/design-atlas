---
"@design-atlas/react": minor
---

Native HTML validation for `AtlTextInput` and `AtlRadio` / `AtlRadioGroup`, sharing one `useNativeValidation` hook with `AtlTextArea`. After blur or a failed submit, an invalid value shows the error state; inside `AtlField` the browser's message appears as the field error and focus moves to the first invalid control. A required radio group shares one validity state. `AtlTextInput` now also takes the field's `id`, `aria-describedby`, `disabled`, `required` and error state inside `AtlField`, and `AtlRadio` picks up the field's `required`.
