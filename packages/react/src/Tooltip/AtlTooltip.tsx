import React, { forwardRef } from "react";
import { Tooltip } from "radix-ui";
import type { IconDefinition } from "@design-atlas/ms-icons";
import { AtlIcon } from "../Icon";
import "./AtlTooltip.css";

export type TooltipDirection =
	| "top"
	| "top-start"
	| "top-end"
	| "bottom"
	| "bottom-start"
	| "bottom-end"
	| "left"
	| "left-start"
	| "left-end"
	| "right"
	| "right-start"
	| "right-end";

export type TooltipVariant = "default" | "definition" | "icon";

/**
 * Props for AtlTooltip.
 */
export interface AtlTooltipProps
	extends Omit<React.HTMLAttributes<HTMLElement>, "content"> {
	/**
	 * Plain-text tooltip message displayed inside the popup.
	 */
	text?: string;
	/**
	 * Optional rich tooltip popup content (overrides `text` when provided).
	 */
	content?: React.ReactNode;
	/**
	 * Placement direction of the tooltip popup.
	 * @default "bottom"
	 */
	direction?: TooltipDirection;
	/**
	 * Visual trigger pattern: `"default"` (wraps children), `"definition"` (dotted underline term), or `"icon"` (icon-only button trigger).
	 * @default "default"
	 */
	variant?: TooltipVariant;
	/**
	 * Icon definition or name from `@design-atlas/ms-icons` (used when `variant="icon"`).
	 * @default null
	 */
	icon?: IconDefinition | string | null;
	/**
	 * Size of the icon when `variant="icon"`.
	 * @default "20px"
	 */
	iconSize?: string;
	/**
	 * Controlled open state of the tooltip.
	 */
	open?: boolean;
	/**
	 * Initial open state when uncontrolled.
	 */
	defaultOpen?: boolean;
	/**
	 * Callback invoked when the open state changes.
	 */
	onOpenChange?: (open: boolean) => void;
	/**
	 * Disables showing the tooltip on hover or focus.
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Delay in milliseconds before showing the tooltip on pointer hover.
	 * @default 300
	 */
	enterDelayMs?: number;
	/**
	 * Trigger content (`default` and `definition` variants).
	 */
	children?: React.ReactNode;
}

function parseDirection(direction: TooltipDirection): {
	side: "top" | "bottom" | "left" | "right";
	align: "center" | "start" | "end";
} {
	const [side, align] = direction.split("-") as [
		"top" | "bottom" | "left" | "right",
		"start" | "end" | undefined,
	];
	return {
		side: side || "bottom",
		align: align || "center",
	};
}

/**
 * Accessible tooltip (`AtlTooltip`), built on `radix-ui` `Tooltip`.
 */
export const AtlTooltip = forwardRef<HTMLElement, AtlTooltipProps>(
	function AtlTooltip(
		{
			text = "",
			content,
			direction = "bottom",
			variant = "default",
			icon = null,
			iconSize = "20px",
			open,
			defaultOpen,
			onOpenChange,
			disabled = false,
			enterDelayMs = 300,
			className = "",
			"aria-label": ariaLabel,
			children,
			...restProps
		},
		ref,
	) {
		const popupContent = content ?? text;
		const hasContent =
			popupContent !== undefined && popupContent !== null && popupContent !== "";
		const { side, align } = parseDirection(direction);

		const triggerClass = [
			"trigger",
			variant === "definition" && "definition",
			variant === "icon" && "icon",
		]
			.filter(Boolean)
			.join(" ");

		const triggerNode =
			variant === "definition" || variant === "icon" ? (
				<button
					ref={ref as React.Ref<HTMLButtonElement>}
					type="button"
					className={triggerClass}
					disabled={disabled}
					aria-label={
						variant === "icon" && !ariaLabel ? text || undefined : ariaLabel
					}
					{...(restProps as React.ButtonHTMLAttributes<HTMLButtonElement>)}
				>
					{variant === "icon" && icon ? (
						<AtlIcon icon={icon} size={iconSize} />
					) : (
						children
					)}
				</button>
			) : (
				<span
					ref={ref as React.Ref<HTMLSpanElement>}
					className={triggerClass}
					tabIndex={disabled ? undefined : 0}
					aria-label={ariaLabel}
					{...(restProps as React.HTMLAttributes<HTMLSpanElement>)}
				>
					{children}
				</span>
			);

		if (disabled || !hasContent) {
			return (
				<span className={`atl-tooltip ${className}`.trim()}>{triggerNode}</span>
			);
		}

		return (
			<span className={`atl-tooltip ${className}`.trim()}>
				<Tooltip.Provider delayDuration={enterDelayMs}>
					<Tooltip.Root
						open={open}
						defaultOpen={defaultOpen}
						onOpenChange={onOpenChange}
					>
						<Tooltip.Trigger asChild>{triggerNode}</Tooltip.Trigger>
						<Tooltip.Portal>
							<Tooltip.Content
								className="atl-tooltip-content"
								side={side}
								align={align}
								sideOffset={8}
							>
								{popupContent}
							</Tooltip.Content>
						</Tooltip.Portal>
					</Tooltip.Root>
				</Tooltip.Provider>
			</span>
		);
	},
);
