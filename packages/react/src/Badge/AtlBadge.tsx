import React, { forwardRef } from "react";
import { useAtlLocale } from "../LocaleProvider";
import "./AtlBadge.css";

export type AtlBadgeVariant = "info" | "dot";

/**
 * Props for AtlBadge.
 */
export interface AtlBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
	/**
	 * Visual style of the badge: `"info"` (numeric/text pill) or `"dot"` (16px indicator circle).
	 * @default "info"
	 */
	variant?: AtlBadgeVariant;
	/**
	 * Numeric count displayed inside the badge when `variant="info"`.
	 */
	count?: number;
	/**
	 * Maximum count before displaying `<max>+` (e.g., `99+`).
	 * @default 99
	 */
	max?: number;
	/**
	 * Custom badge content (takes precedence over `count` when `variant="info"`).
	 */
	children?: React.ReactNode;
}

/**
 * Notification badge (`AtlBadge`).
 *
 * Matches Figma component set `atl-badge` (`612:2496`): `"info"` pill (`99+`)
 * and `"dot"` (`16px` circle).
 */
export const AtlBadge = forwardRef<HTMLSpanElement, AtlBadgeProps>(
	function AtlBadge(
		{
			variant = "info",
			count,
			max = 99,
			className = "",
			"aria-label": ariaLabel,
			children,
			...restProps
		},
		ref,
	) {
		const { messages } = useAtlLocale();
		const isDot = variant === "dot";

		const displayValue =
			children !== undefined
				? children
				: count !== undefined
					? count > max
						? `${max}+`
						: String(count)
					: null;

		const resolvedAriaLabel =
			ariaLabel ??
			(count !== undefined
				? count > max
					? messages.menu.moreThan99Items
					: messages.menu.itemsCount(count)
				: undefined);

		const rootClass = [
			"atl-badge",
			isDot ? "dot" : "info",
			"bgn-danger",
			!isDot && "color-inverse bold",
			className,
		]
			.filter(Boolean)
			.join(" ");

		return (
			<span
				ref={ref}
				role={resolvedAriaLabel ? "status" : undefined}
				aria-label={resolvedAriaLabel}
				aria-hidden={isDot && !resolvedAriaLabel ? true : undefined}
				{...restProps}
				className={rootClass}
			>
				{!isDot && displayValue}
			</span>
		);
	},
);
