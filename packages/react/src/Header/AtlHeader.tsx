import React, { forwardRef, useState } from "react";
import { close, menu } from "@design-atlas/ms-icons";
import { AtlIcon } from "../Icon";
import "./AtlHeader.css";

export type HeaderSize = "responsive" | "desktop" | "mobile";

/**
 * Props for AtlHeader.
 */
export interface AtlHeaderProps
	extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
	/**
	 * Brand logo element rendered on the leading edge (e.g. SVG or `<img>`).
	 */
	logo?: React.ReactNode;
	/**
	 * Brand title text or node rendered next to the logo.
	 */
	title?: React.ReactNode;
	/**
	 * Optional URL for the brand link. When provided, wraps logo and title in an `<a>`.
	 */
	brandHref?: string;
	/**
	 * Navigation content (typically `AtlNavigationMenu`).
	 */
	navigation?: React.ReactNode;
	/**
	 * Trailing action elements (e.g. Sign In / Login buttons).
	 */
	actions?: React.ReactNode;
	/**
	 * Layout mode. `"responsive"` switches to mobile below 768px; `"desktop"` and `"mobile"` force a specific layout.
	 * @default "responsive"
	 */
	size?: HeaderSize;
	/**
	 * Controlled open state of the mobile navigation menu.
	 */
	mobileMenuOpen?: boolean;
	/**
	 * Initial open state of the mobile navigation menu when uncontrolled.
	 * @default false
	 */
	defaultMobileMenuOpen?: boolean;
	/**
	 * Callback invoked when the mobile menu open state changes.
	 */
	onMobileMenuOpenChange?: (open: boolean) => void;
	/**
	 * Accessible label for the mobile menu toggle button.
	 * @default "Toggle navigation menu"
	 */
	menuToggleLabel?: string;
	/**
	 * Custom content rendered inside the header when not using `navigation` / `actions` props.
	 */
	children?: React.ReactNode;
}

/**
 * Application header (`AtlHeader`), matching the Design Atlas Figma specification
 * with desktop and mobile layouts, brand slot, `AtlNavigationMenu` integration, and actions.
 */
export const AtlHeader = forwardRef<HTMLElement, AtlHeaderProps>(
	function AtlHeader(
		{
			logo,
			title,
			brandHref,
			navigation,
			actions,
			size = "responsive",
			mobileMenuOpen,
			defaultMobileMenuOpen = false,
			onMobileMenuOpenChange,
			menuToggleLabel = "Toggle navigation menu",
			className = "",
			children,
			...restProps
		},
		ref,
	) {
		const [uncontrolledOpen, setUncontrolledOpen] = useState(
			defaultMobileMenuOpen,
		);
		const isControlled = mobileMenuOpen !== undefined;
		const isOpen = isControlled ? mobileMenuOpen : uncontrolledOpen;

		function toggleMobileMenu() {
			const next = !isOpen;
			if (!isControlled) {
				setUncontrolledOpen(next);
			}
			onMobileMenuOpenChange?.(next);
		}

		const rootClass = [
			"atl-header",
			size === "mobile" && "mobile",
			size === "desktop" && "desktop",
			className,
		]
			.filter(Boolean)
			.join(" ");

		const brandContent = (
			<>
				{logo && <span className="logo">{logo}</span>}
				{title && <span className="title">{title}</span>}
			</>
		);

		const hasNavOrActions = Boolean(navigation || actions || children);

		return (
			<header ref={ref} className={rootClass} {...restProps}>
				<div className="bar">
					{(logo || title) &&
						(brandHref ? (
							<a href={brandHref} className="brand">
								{brandContent}
							</a>
						) : (
							<div className="brand">{brandContent}</div>
						))}

					{hasNavOrActions && (
						<>
							<div className="nav-area">
								{navigation}
								{children}
								{actions && <div className="actions">{actions}</div>}
							</div>

							<button
								type="button"
								className="menu-toggle"
								aria-label={menuToggleLabel}
								aria-expanded={isOpen}
								onClick={toggleMobileMenu}
							>
								<AtlIcon icon={isOpen ? close : menu} size="24px" />
							</button>
						</>
					)}
				</div>

				{hasNavOrActions && isOpen && (
					<div className="mobile-panel">
						{navigation}
						{children}
						{actions && <div className="actions">{actions}</div>}
					</div>
				)}
			</header>
		);
	},
);
