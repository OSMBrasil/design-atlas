/**
 * Svelte action that clips overflowing text on any element, sharing the same
 * clipping behavior as `<AtlTruncate>` without its wrapper markup.
 *
 * Single-line mode (`lines: 1`) hides overflow with an ellipsis at the end
 * (`clamp: "end"`) or at the front (`clamp: "front"`, keeping the end of the
 * text visible). Multiline mode (`lines > 1`) clamps from the end only.
 * Wrap front-clamped text in `<bdi>` so a leading slash or trailing period
 * stays in place.
 *
 * @param {HTMLElement} node - Element whose overflowing text is clipped.
 * @param {{ clamp?: "end" | "front", lines?: number, disabled?: boolean }} [params]
 *   `clamp` defaults to `"end"` (only applies when `lines` is `1`), `lines`
 *   defaults to `1`, and `disabled` defaults to `false` (when `true`, all
 *   truncation styles are removed).
 * @returns {{ update: (params: { clamp?: "end" | "front", lines?: number, disabled?: boolean }) => void, destroy: () => void }}
 */
export function truncate(node, params = {}) {
	let options = normalize(params);
	const original = MANAGED_PROPERTIES.map((property) => [
		property,
		node.style.getPropertyValue(property),
	]);

	function clear() {
		for (const property of MANAGED_PROPERTIES) {
			node.style.removeProperty(property);
		}
	}

	function apply() {
		clear();
		if (options.disabled) return;

		if (options.lines > 1) {
			node.style.display = "-webkit-box";
			node.style.overflow = "hidden";
			node.style.setProperty("-webkit-box-orient", "vertical");
			node.style.setProperty("-webkit-line-clamp", String(options.lines));
			return;
		}

		node.style.display = "block";
		node.style.overflow = "hidden";
		node.style.textOverflow = "ellipsis";
		node.style.whiteSpace = "nowrap";

		if (options.clamp === "front") {
			// Cleared above, so the computed direction reflects the ambient layout.
			const ambientRtl = getComputedStyle(node).direction === "rtl";
			node.style.direction = ambientRtl ? "ltr" : "rtl";
			node.style.textAlign = ambientRtl ? "right" : "left";
		}
	}

	apply();

	return {
		update(next) {
			options = normalize(next);
			apply();
		},
		destroy() {
			clear();
			for (const [property, value] of original) {
				if (value) node.style.setProperty(property, value);
			}
		},
	};
}

const MANAGED_PROPERTIES = [
	"display",
	"overflow",
	"text-overflow",
	"white-space",
	"direction",
	"text-align",
	"-webkit-box-orient",
	"-webkit-line-clamp",
];

function normalize(params = {}) {
	const lines = Math.max(1, Math.floor(Number(params.lines) || 1));
	return {
		clamp: params.clamp === "front" && lines === 1 ? "front" : "end",
		lines,
		disabled: Boolean(params.disabled),
	};
}