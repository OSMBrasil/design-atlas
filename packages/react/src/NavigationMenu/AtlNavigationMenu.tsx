import React, { forwardRef } from "react";
import { NavigationMenu } from "radix-ui";
import {
	keyboardArrowDown,
	type IconDefinition,
} from "@design-atlas/ms-icons";
import { AtlIcon } from "../Icon";
import { AtlMenu, type MenuItem } from "../Menu";
import "./AtlNavigationMenu.css";

export type NavigationMenuOrientation = "horizontal" | "vertical";
export type NavigationMenuContentAlign = "start" | "end";

/**
 * Props for AtlNavigationMenu.
 */
export interface AtlNavigationMenuProps
	extends Omit<
		React.ComponentPropsWithoutRef<typeof NavigationMenu.Root>,
		"orientation"
	> {
	/**
	 * Layout orientation of the navigation menu bar.
	 * @default "horizontal"
	 */
	orientation?: NavigationMenuOrientation;
}

/**
 * Navigation menu (`AtlNavigationMenu`), built on `radix-ui` `NavigationMenu`
 * with `AtlMenu` as the dropdown options surface.
 */
export const AtlNavigationMenu = forwardRef<
	HTMLElement,
	AtlNavigationMenuProps
>(function AtlNavigationMenu(
	{ orientation = "horizontal", className = "", children, ...restProps },
	ref,
) {
	const rootClass = [
		"atl-navigation-menu",
		orientation === "vertical" && "vertical",
		className,
	]
		.filter(Boolean)
		.join(" ");

	return (
		<NavigationMenu.Root
			ref={ref}
			orientation={orientation}
			className={rootClass}
			{...restProps}
		>
			{children}
		</NavigationMenu.Root>
	);
});

/**
 * Props for AtlNavigationMenuList.
 */
export interface AtlNavigationMenuListProps
	extends React.ComponentPropsWithoutRef<typeof NavigationMenu.List> {}

/**
 * Top-level list of navigation menu items (`AtlNavigationMenuList`).
 */
export const AtlNavigationMenuList = forwardRef<
	HTMLUListElement,
	AtlNavigationMenuListProps
>(function AtlNavigationMenuList({ className = "", ...restProps }, ref) {
	return (
		<NavigationMenu.List
			ref={ref}
			className={["list", className].filter(Boolean).join(" ")}
			{...restProps}
		/>
	);
});

/**
 * Props for AtlNavigationMenuItem.
 */
export interface AtlNavigationMenuItemProps
	extends React.ComponentPropsWithoutRef<typeof NavigationMenu.Item> {}

/**
 * Individual top-level navigation menu item (`AtlNavigationMenuItem`).
 */
export const AtlNavigationMenuItem = forwardRef<
	HTMLLIElement,
	AtlNavigationMenuItemProps
>(function AtlNavigationMenuItem({ className = "", ...restProps }, ref) {
	return (
		<NavigationMenu.Item
			ref={ref}
			className={["item", className].filter(Boolean).join(" ")}
			{...restProps}
		/>
	);
});

/**
 * Props for AtlNavigationMenuTrigger.
 */
export interface AtlNavigationMenuTriggerProps
	extends React.ComponentPropsWithoutRef<typeof NavigationMenu.Trigger> {
	/**
	 * Optional leading icon definition or name from `@design-atlas/ms-icons`.
	 */
	icon?: IconDefinition | string | null;
}

/**
 * Trigger button that opens an `AtlNavigationMenuContent` dropdown (`AtlNavigationMenuTrigger`).
 */
export const AtlNavigationMenuTrigger = forwardRef<
	HTMLButtonElement,
	AtlNavigationMenuTriggerProps
>(function AtlNavigationMenuTrigger(
	{ icon = null, className = "", children, ...restProps },
	ref,
) {
	return (
		<NavigationMenu.Trigger
			ref={ref}
			className={["trigger", className].filter(Boolean).join(" ")}
			{...restProps}
		>
			{icon && (
				<span className="icon" aria-hidden="true">
					<AtlIcon icon={icon} size="20px" />
				</span>
			)}
			<span
				className="text"
				data-label={typeof children === "string" ? children : undefined}
			>
				{children}
			</span>
			<span className="chevron" aria-hidden="true">
				<AtlIcon icon={keyboardArrowDown} size="20px" />
			</span>
		</NavigationMenu.Trigger>
	);
});

/**
 * Props for AtlNavigationMenuLink.
 */
export interface AtlNavigationMenuLinkProps
	extends React.ComponentPropsWithoutRef<typeof NavigationMenu.Link> {
	/**
	 * Optional leading icon definition or name from `@design-atlas/ms-icons`.
	 */
	icon?: IconDefinition | string | null;
}

/**
 * Direct navigation link inside an `AtlNavigationMenuItem` (`AtlNavigationMenuLink`).
 */
export const AtlNavigationMenuLink = forwardRef<
	HTMLAnchorElement,
	AtlNavigationMenuLinkProps
>(function AtlNavigationMenuLink(
	{ icon = null, className = "", children, ...restProps },
	ref,
) {
	return (
		<NavigationMenu.Link
			ref={ref}
			className={["link", className].filter(Boolean).join(" ")}
			{...restProps}
		>
			{icon && (
				<span className="icon" aria-hidden="true">
					<AtlIcon icon={icon} size="20px" />
				</span>
			)}
			<span
				className="text"
				data-label={typeof children === "string" ? children : undefined}
			>
				{children}
			</span>
		</NavigationMenu.Link>
	);
});

/**
 * Props for AtlNavigationMenuContent.
 */
export interface AtlNavigationMenuContentProps
	extends React.ComponentPropsWithoutRef<typeof NavigationMenu.Content> {
	/**
	 * Declarative list of menu options rendered inside `AtlMenu`.
	 * Omit when composing `AtlMenuItem` / `AtlMenuDivider` as `children`.
	 */
	items?: MenuItem[];
	/**
	 * Horizontal alignment of the dropdown menu relative to its trigger.
	 * @default "start"
	 */
	align?: NavigationMenuContentAlign;
	/**
	 * Accessible label for badge counts over 99 (forwarded to `AtlMenu`).
	 */
	moreThan99ItemsText?: string;
	/**
	 * Formatter for accessible badge count labels (forwarded to `AtlMenu`).
	 */
	itemsCountLabel?: (count: number) => string;
}

/**
 * Dropdown content panel for an `AtlNavigationMenuItem` (`AtlNavigationMenuContent`),
 * rendering options with `AtlMenu`.
 */
export const AtlNavigationMenuContent = forwardRef<
	HTMLDivElement,
	AtlNavigationMenuContentProps
>(function AtlNavigationMenuContent(
	{
		items,
		align = "start",
		moreThan99ItemsText,
		itemsCountLabel,
		className = "",
		children,
		...restProps
	},
	ref,
) {
	const contentClass = [
		"content",
		align === "end" && "end",
		className,
	]
		.filter(Boolean)
		.join(" ");

	return (
		<NavigationMenu.Content
			ref={ref}
			className={contentClass}
			{...restProps}
		>
			<AtlMenu
				items={items}
				moreThan99ItemsText={moreThan99ItemsText}
				itemsCountLabel={itemsCountLabel}
			>
				{children}
			</AtlMenu>
		</NavigationMenu.Content>
	);
});
