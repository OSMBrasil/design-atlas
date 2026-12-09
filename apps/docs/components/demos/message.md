# Message (`AtlMessage`)

Contextual message for feedback, status updates, and inline validation. Supports five semantic kinds (`neutral`, `info`, `success`, `warning`, `error`), boxed callout and compact `inline` layouts, optional user dismissal (`allowUserDismiss`), `fadeIn`, and auto-dismiss `timeout` with built-in hover/focus pause.

## Interactive Demo

<iframe
  src="http://localhost:6006/iframe.html?id=components-message--basic-usage&viewMode=story"
  title="AtlMessage Storybook Demo"
  width="100%"
  height="220"
  style="border: 1px solid var(--vp-c-divider); border-radius: 8px;"
></iframe>

## Accessibility Verification Status

| Criterion | Status | Notes |
| --- | --- | --- |
| Keyboard navigation | Verified (automated) | Dismiss button focusable and operable via Enter/Space; focus pauses auto-dismiss timer |
| Screen reader semantics | Verified (automated) | Uses `role="alert"` for `error`/`warning` and `role="status"` otherwise; manual NVDA/VoiceOver check pending |
| Color contrast | Verified (automated) | Verified via `@storybook/addon-a11y` (axe-core) |
| Forced colors | Not yet verified | Pending manual Windows High Contrast check |
| RTL layout | Partially verified | Uses logical CSS properties; full visual audit pending |
| Reduced motion | Verified (code) | `fadeIn` respects `prefers-reduced-motion: reduce` |
