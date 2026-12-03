import React, { forwardRef } from "react";
import type { IconDefinition } from "@design-atlas/ms-icons";
import { AtlIcon } from "../Icon";
import "./AtlButton.css";

export type AtlButtonKind = "primary" | "outline" | "ghost" | "danger";
export type AtlButtonIconPosition = "start" | "end";

/**
 * Props for AtlButton.
 */
export interface AtlButtonProps
	extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
	/**
	 * Visual style variant.
	 * @default "primary"
	 */
	kind?: AtlButtonKind;
	/**
	 * Native button `type` attribute (ignored when `href` is set).
	 * @default "button"
	 */
	type?: "button" | "submit" | "reset";
	/**
	 * Disables pointer and keyboard interaction.
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Standalone pressed/selected visual state.
	 * @default false
	 */
	selected?: boolean;
	/**
	 * Optional icon definition or name from `@design-atlas/ms-icons`.
	 */
	icon?: IconDefinition | string | null;
	/**
	 * Placement of the icon relative to the label.
	 * @default "start"
	 */
	iconPosition?: AtlButtonIconPosition;
	/**
	 * Renders an `<a>` element instead of `<button>` when provided.
	 */
	href?: string;
	/**
	 * Button label content.
	 */
	children?: React.ReactNode;
}

/**
 * Primary interactive action trigger (`AtlButton`).
 *
 * Supports `primary`, `outline`, `ghost`, and `danger` kinds, optional leading
 * or trailing icon, selected state, and link rendering when `href` is provided.
 */
export const AtlButton = forwardRef<
	HTMLButtonElement | HTMLAnchorElement,
	AtlButtonProps
>(function AtlButton(
	{
		kind = "primary",
		type = "button",
		disabled = false,
		selected = false,
		icon = null,
		iconPosition = "start",
		href,
		className = "",
		onClick,
		children,
		...restProps
	},
	ref,
) {
	const hasIcon = Boolean(icon);
	const classes = [
		"atl-button",
		kind,
		hasIcon && "with-icon",
		hasIcon && iconPosition === "start" && "icon-start",
		hasIcon && iconPosition === "end" && "icon-end",
		selected && "selected",
		disabled && "disabled",
		className,
	]
		.filter(Boolean)
		.join(" ");

	const content = (
		<>
			{hasIcon && iconPosition === "start" && (
				<AtlIcon icon={icon!} size="20px" />
			)}
			<span className="label-text">{children}</span>
			{hasIcon && iconPosition === "end" && (
				<AtlIcon icon={icon!} size="20px" />
			)}
		</>
	);

	if (href) {
		return (
			<a
				ref={ref as React.Ref<HTMLAnchorElement>}
				{...(restProps as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
				href={disabled ? undefined : href}
				className={classes}
				aria-disabled={disabled || undefined}
				tabIndex={disabled ? -1 : undefined}
				onClick={
					disabled
						? (event) => event.preventDefault()
						: (onClick as unknown as React.MouseEventHandler<HTMLAnchorElement>)
				}
			>
				{content}
			</a>
		);
	}

	return (
		<button
			ref={ref as React.Ref<HTMLButtonElement>}
			{...restProps}
			type={type}
			disabled={disabled}
			aria-pressed={restProps["aria-pressed"] ?? (selected || undefined)}
			className={classes}
			onClick={onClick}
		>
			{content}
		</button>
	);
});
