---
title: "Box-shadow"
---

Shadows show depth: they lift an element above the surface of the page. Pair a shadow with a border to keep the edge of the element visible, especially in dark mode, where shadows are much less visible.

Use a stronger shadow the higher an element sits above the page:

- **`shadow-sm`** for elements that rest just above the surface, such as cards and sticky headers.
- **`shadow-md`** and **`shadow-lg`** for elements that open on top of the content next to their trigger, such as menus, popovers and tooltips.
- **`shadow-xl`** and **`shadow-2xl`** for elements that cover the whole page or need extra attention, such as dialogs and toasts.
- **`shadow-inner`** for pressed or sunken surfaces.

Keep the level of an element when it opens inside another one. A menu inside a dialog still uses the menu's shadow.

| Shadow | Token | Value |
| --- | --- | --- |
| <div class="example" style="box-shadow: var(--shadow-sm);"></div> | `shadow-sm` | `2px 2px 2px 0 #0000001a` |
| <div class="example" style="box-shadow: var(--shadow-md);"></div> | `shadow-md` | `0 4px 6px -1px #0000001a` |
| <div class="example" style="box-shadow: var(--shadow-lg);"></div> | `shadow-lg` | `0 10px 15px -3px #0000001a` |
| <div class="example" style="box-shadow: var(--shadow-xl);"></div> | `shadow-xl` | `0 20px 25px -5px #0000001a` |
| <div class="example" style="box-shadow: var(--shadow-2xl);"></div> | `shadow-2xl` | `0 25px 50px -12px #00000040` |
| <div class="example" style="box-shadow: var(--shadow-inner);"></div> | `shadow-inner` | `inset 0 4px 4px 0 #00000040` |

<style>
	.example {
		width: 3rem;
		height: 3rem;
		border-radius: var(--border-radius-4);
		background-color: var(--bgn-surface);
	}
</style>
