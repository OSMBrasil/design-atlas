---
"@design-atlas/react": minor
---

`AtlTextArea` uses native HTML validation (`required`, `minLength`, `maxLength`, …). After the user leaves the box or a form submit fails, an invalid value shows the error state; inside `AtlField` the browser's `validationMessage` appears as the field error instead of the native bubble. `AtlField` exposes `setNativeError` in its context for controls to report native messages. An explicit `invalid` or field `status` still takes precedence.
