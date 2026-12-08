import React, { createContext, forwardRef, useContext } from "react";
import type { IconDefinition } from "@design-atlas/ms-icons";
import { AtlIcon } from "../Icon";
import "./AtlButton.css";

export type AtlButtonVariant = "solid" | "outline" | "ghost";
export type AtlButtonTone = "accent" | "neutral" | "danger";
export type AtlButtonSize = "sm" | "md" | "lg";
export type AtlButtonIconPosition = "start" | "end";

/**
 * Context used by `AtlButtonGroup` to pass a shared `size` to its buttons.
 * @internal
 */
export const AtlButtonSizeContext = createContext<AtlButtonSize | undefined>(
	undefined,
);

const ICON_SIZES: Record<AtlButtonSize, string> = {
	sm: "18px",
	md: "20px",
	lg: "22px",
};

/**
 * Props for AtlButton.
 */
export interface AtlButtonProps
	extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
	/**
	 * Visual shape of the button.
	 * @default "solid"
	 */
	variant?: AtlButtonVariant;
	/**
	 * Intent color of the button.
	 * @default "accent"
	 */
	tone?: AtlButtonTone;
	/**
	 * Height and padding scale (32 / 40 / 48 px).
	 * Inherits from `AtlButtonGroup` when omitted.
	 * @default "md"
	 */
	size?: AtlButtonSize;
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
	 * Optional icon definition or name from `@design-atlas/ms-icons`.
	 */
	icon?: IconDefinition | string | null;
	/**
	 * Placement of the icon relative to the label.
	 * @default "start"
	 */
	iconPosition?: AtlButtonIconPosition;
	/**
	 * Renders a square button with only the icon. Enabled automatically when
	 * `icon` is set and there are no children. Requires `aria-label`.
	 * @default false
	 */
	iconOnly?: boolean;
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
 * Action trigger (`AtlButton`).
 *
 * Combines a `variant` (solid, outline, ghost), a `tone` (accent, neutral,
 * danger) and a `size` (sm, md, lg). Supports a leading or trailing icon,
 * icon-only mode, and link rendering when `href` is provided.
 */
export const AtlButton = forwardRef<
	HTMLButtonElement | HTMLAnchorElement,
	AtlButtonProps
>(function AtlButton(
	{
		variant = "solid",
		tone = "accent",
		size,
		type = "button",
		disabled = false,
		icon = null,
		iconPosition = "start",
		iconOnly,
		href,
		className = "",
		onClick,
		children,
		...restProps
	},
	ref,
) {
	const groupSize = useContext(AtlButtonSizeContext);
	const resolvedSize = size ?? groupSize ?? "md";
	const hasIcon = Boolean(icon);
	const hasLabel =
		children !== undefined && children !== null && children !== false;
	const isIconOnly = hasIcon && (iconOnly ?? !hasLabel);

	const classes = [
		"atl-button",
		variant,
		tone,
		resolvedSize,
		isIconOnly && "icon-only",
		hasIcon && !isIconOnly && `icon-${iconPosition}`,
		disabled && "disabled",
		className,
	]
		.filter(Boolean)
		.join(" ");

	const iconNode = hasIcon ? (
		<AtlIcon icon={icon!} size={ICON_SIZES[resolvedSize]} />
	) : null;

	const content = isIconOnly ? (
		iconNode
	) : (
		<>
			{iconPosition === "start" && iconNode}
			<span className="label-text">{children}</span>
			{iconPosition === "end" && iconNode}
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
			className={classes}
			onClick={onClick}
		>
			{content}
		</button>
	);
});
