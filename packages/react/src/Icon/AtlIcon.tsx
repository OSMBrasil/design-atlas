import React, { forwardRef, useEffect, useRef } from "react";
import { icons, type IconDefinition } from "@design-atlas/ms-icons";
import "./AtlIcon.css";

/**
 * Props for AtlIcon.
 */
export interface AtlIconProps
	extends Omit<React.SVGProps<SVGSVGElement>, "children" | "ref"> {
	/**
	 * IconDefinition from `@design-atlas/ms-icons` or its string name (e.g. `"info"`, `"info-fill"`).
	 * Passing raw HTML/SVG strings is deprecated and kept temporarily for backwards compatibility.
	 * @default null
	 */
	icon?: IconDefinition | string | null;
	/**
	 * Width and height CSS size (e.g. `"1.5rem"`, `"20px"`, `"1em"`, or a pixel number).
	 * @default "1.5rem"
	 */
	size?: string | number;
	/**
	 * Accessible label (`aria-label`). When non-empty, sets `role="img"`;
	 * when empty, marks the icon `aria-hidden="true"`.
	 * @default ""
	 */
	label?: string;
}

export const AtlIcon = forwardRef<
	SVGSVGElement | HTMLSpanElement,
	AtlIconProps
>(function AtlIcon(
	{
		icon = null,
		size = "1.5rem",
		label = "",
		className = "",
		style,
		...restProps
	},
	ref,
) {
	const warnedRawHtml = useRef(false);

	const isRawHtml = typeof icon === "string" && icon.trim().startsWith("<");

	useEffect(() => {
		if (isRawHtml && !warnedRawHtml.current && typeof console !== "undefined") {
			warnedRawHtml.current = true;
			console.warn(
				"[Design Atlas] Passing raw HTML/SVG strings to `icon` is deprecated. Pass an IconDefinition or icon name from `@design-atlas/ms-icons` instead.",
			);
		}
	}, [isRawHtml]);

	const resolvedDef: IconDefinition | null =
		!icon || isRawHtml
			? null
			: typeof icon === "string"
				? (icons[icon] ?? null)
				: icon;

	if (resolvedDef) {
		const classes = [
			"atl-icon",
			resolvedDef.rtlMirror ? "atl-icon--mirror" : "",
			className,
		]
			.filter(Boolean)
			.join(" ");

		return (
			<svg
				{...restProps}
				ref={ref as React.Ref<SVGSVGElement>}
				xmlns="http://www.w3.org/2000/svg"
				viewBox={resolvedDef.viewBox}
				width={size}
				height={size}
				fill="currentColor"
				className={classes}
				style={style}
				role={label ? "img" : undefined}
				aria-label={label || undefined}
				aria-hidden={label ? undefined : true}
				focusable={label ? undefined : "false"}
				dangerouslySetInnerHTML={{ __html: resolvedDef.body }}
			/>
		);
	}

	if (isRawHtml && typeof icon === "string") {
		const classes = ["atl-icon", "atl-icon--legacy", className]
			.filter(Boolean)
			.join(" ");

		return (
			<span
				{...(restProps as React.HTMLAttributes<HTMLSpanElement>)}
				ref={ref as React.Ref<HTMLSpanElement>}
				className={classes}
				style={{ width: size, height: size, ...style }}
				role={label ? "img" : undefined}
				aria-label={label || undefined}
				aria-hidden={label ? undefined : true}
				dangerouslySetInnerHTML={{ __html: icon }}
			/>
		);
	}

	return null;
});
