import React, { forwardRef } from "react";
import { openInNew, type IconDefinition } from "@design-atlas/ms-icons";
import { AtlIcon } from "../Icon";
import "./AtlLink.css";

export type AtlLinkKind = "underline" | "basic";
export type LinkSize = "md" | "sm";

/**
 * Props for AtlLink.
 */
export interface AtlLinkProps
	extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
	/**
	 * Opens the link in a new tab (`target="_blank"`, `rel="noopener noreferrer"`)
	 * and adds an external icon and screen-reader hint.
	 * @default false
	 */
	external?: boolean;
	/**
	 * Renders the link inline with surrounding text flow (`display: inline`).
	 * @default false
	 */
	inline?: boolean;
	/**
	 * Underline style: `"underline"` always shows it, `"basic"` only on hover and when active.
	 * @default "underline"
	 */
	kind?: AtlLinkKind;
	/**
	 * Typography size.
	 * @default "md"
	 */
	size?: LinkSize;
	/**
	 * Shows a different color for links the user has already visited.
	 * Set to `false` to keep the normal link color after a visit.
	 * @default true
	 */
	showVisited?: boolean;
	/**
	 * Optional icon definition or name from `@design-atlas/ms-icons`.
	 * Defaults to `openInNew` when `external` is `true`.
	 * @default null
	 */
	icon?: IconDefinition | string | null;
	/**
	 * Side of the icon relative to the link text. `"start"` follows the reading
	 * direction, so it flips in RTL.
	 * @default "end"
	 */
	iconPosition?: "start" | "end";
	/**
	 * Screen-reader suffix announced for external links.
	 * @default "(opens in a new tab)"
	 */
	externalText?: string;
}

export const AtlLink = forwardRef<HTMLAnchorElement, AtlLinkProps>(
	function AtlLink(
		{
			href,
			external = false,
			inline = false,
			kind = "underline",
			size = "md",
			showVisited = true,
			icon = null,
			iconPosition = "end",
			externalText = "(opens in a new tab)",
			rel,
			target,
			className = "",
			children,
			...restProps
		},
		ref,
	) {
		const resolvedRel = rel ?? (external ? "noopener noreferrer" : undefined);
		const resolvedTarget = target ?? (external ? "_blank" : undefined);
		const resolvedIcon = icon ?? (external ? openInNew : null);

		const classes = [
			"atl-link",
			kind === "underline" ? "atl-link--underline" : "atl-link--basic",
			size === "sm" ? "atl-link--sm" : "atl-link--md",
			inline ? "atl-link--inline" : "",
			showVisited ? "" : "atl-link--no-visited",
			className,
		]
			.filter(Boolean)
			.join(" ");

		return (
			<a
				{...restProps}
				ref={ref}
				href={href}
				rel={resolvedRel}
				target={resolvedTarget}
				className={classes}
			>
				{resolvedIcon && iconPosition === "start" && (
					<span className="atl-link__icon" aria-hidden="true">
						<AtlIcon icon={resolvedIcon} size="1em" />
					</span>
				)}

				{children}

				{external && externalText && (
					<span className="atl-link__sr-only"> {externalText}</span>
				)}

				{resolvedIcon && iconPosition !== "start" && (
					<span className="atl-link__icon" aria-hidden="true">
						<AtlIcon icon={resolvedIcon} size="1em" />
					</span>
				)}
			</a>
		);
	},
);
