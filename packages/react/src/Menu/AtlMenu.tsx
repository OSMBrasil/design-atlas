import React, { createContext, forwardRef, useContext } from "react";
import { DropdownMenu } from "radix-ui";
import {
	chevronRight,
	keyboardArrowDown,
	type IconDefinition,
	checkCircleFill,
} from "@design-atlas/ms-icons";
import { AtlBadge } from "../Badge";
import { AtlButton } from "../Button";
import { AtlIcon } from "../Icon";
import { useAtlLocale } from "../LocaleProvider";
import "./AtlMenu.css";

export interface MenuItem {
	label: string;
	href?: string;
	icon?: IconDefinition | string | null;
	badgeNumber?: number;
	chevron?: boolean;
	disabled?: boolean;
	danger?: boolean;
	shortcut?: string;
	target?: "_blank" | "_self" | "_parent" | "_top";
	rel?: string;
	onClick?: (event: React.MouseEvent<HTMLElement>) => void;
}

export type MenuButtonAlign = "start" | "end";
export type MenuButtonDirection = "bottom" | "top";

interface AtlMenuContextValue {
	inDropdown: boolean;
	onClose?: () => void;
	moreThan99ItemsText: string;
	itemsCountLabel: (count: number) => string;
}

export const defaultItemsCountLabel = (count: number) => `${count} items`;

/** @internal Lets other dropdowns (e.g. AtlUserMenu) render AtlMenuItem. */
export const AtlMenuContext = createContext<AtlMenuContextValue>({
	inDropdown: false,
	moreThan99ItemsText: "More than 99 items",
	itemsCountLabel: defaultItemsCountLabel,
});

/**
 * Props for AtlMenuItem.
 */
export interface AtlMenuItemProps
	extends Omit<React.HTMLAttributes<HTMLElement>, "onClick"> {
	/**
	 * Visible label text when `children` is not provided.
	 */
	label?: string;
	/**
	 * Optional URL. When provided, renders an `<a>` element; otherwise renders a `<button>`.
	 */
	href?: string;
	/**
	 * Optional leading icon definition or name from `@design-atlas/ms-icons`.
	 */
	icon?: IconDefinition | string | null;
	/**
	 * Optional numeric badge displayed on the trailing edge.
	 */
	badgeNumber?: number;
	/**
	 * Displays a trailing chevron indicator.
	 * @default false
	 */
	chevron?: boolean;
	/**
	 * Optional visual keyboard shortcut hint (e.g., `"Ctrl+S"`).
	 */
	shortcut?: string;
	/**
	 * Disables the menu item.
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Applies destructive/danger styling for irreversible actions (e.g., Delete).
	 * @default false
	 */
	danger?: boolean;
	/**
	 * Link target attribute (used when `href` is set).
	 */
	target?: "_blank" | "_self" | "_parent" | "_top";
	/**
	 * Link rel attribute (used when `href` is set).
	 */
	rel?: string;
	/**
	 * Called when the menu item is activated.
	 */
	onClick?: (event: React.MouseEvent<HTMLElement>) => void;
	/**
	 * Custom label content.
	 */
	children?: React.ReactNode;
}

/**
 * Individual menu item (`AtlMenuItem`).
 */
export const AtlMenuItem = forwardRef<
	HTMLAnchorElement | HTMLButtonElement,
	AtlMenuItemProps
>(function AtlMenuItem(
	{
		label = "",
		href,
		icon = null,
		badgeNumber,
		chevron = false,
		shortcut = "",
		disabled = false,
		danger = false,
		target,
		rel,
		className = "",
		onClick,
		children,
		...restProps
	},
	ref,
) {
	const ctx = useContext(AtlMenuContext);

	const itemClass = [
		"item",
		disabled && "disabled",
		danger && "danger",
		className,
	]
		.filter(Boolean)
		.join(" ");

	const itemContent = (
		<>
			{icon && (
				<span className="icon" aria-hidden="true">
					<AtlIcon icon={icon} size="20px" />
				</span>
			)}

			<span className="label">{children ?? label}</span>

			{shortcut && (
				<span className="shortcut" aria-hidden="true">
					{shortcut}
				</span>
			)}

			{badgeNumber !== undefined && badgeNumber > 0 && (
				<AtlBadge
					className="badge"
					count={badgeNumber}
					aria-label={
						badgeNumber > 99
							? ctx.moreThan99ItemsText
							: ctx.itemsCountLabel(badgeNumber)
					}
				/>
			)}

			{chevron && (
				<span className="chevron" aria-hidden="true">
					<AtlIcon icon={chevronRight} size="20px" />
				</span>
			)}
		</>
	);

	function handleClick(event: React.MouseEvent<HTMLElement>) {
		if (disabled) {
			event.preventDefault();
			return;
		}
		onClick?.(event);
		if (!ctx.inDropdown) {
			ctx.onClose?.();
		}
	}

	// Inside a Radix dropdown, Radix's Slot merges its props under ours, so an
	// explicit `undefined` would erase the role and roving tabIndex it sets.
	// Only pass tabIndex in the standalone menu, where we manage focus.
	const ownTabIndex = ctx.inDropdown
		? {}
		: { tabIndex: disabled ? -1 : 0 };

	const element = href ? (
		<a
			ref={ref as React.Ref<HTMLAnchorElement>}
			{...(restProps as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
			href={disabled ? undefined : href}
			target={disabled ? undefined : target}
			rel={disabled ? undefined : rel}
			role="menuitem"
			aria-disabled={disabled || undefined}
			{...ownTabIndex}
			className={itemClass}
			onClick={handleClick}
		>
			{itemContent}
		</a>
	) : (
		<button
			ref={ref as React.Ref<HTMLButtonElement>}
			{...(restProps as React.ButtonHTMLAttributes<HTMLButtonElement>)}
			type="button"
			disabled={disabled}
			role="menuitem"
			aria-disabled={disabled || undefined}
			{...ownTabIndex}
			className={itemClass}
			onClick={handleClick}
		>
			{itemContent}
		</button>
	);

	if (ctx.inDropdown) {
		return (
			<DropdownMenu.Item asChild disabled={disabled}>
				{element}
			</DropdownMenu.Item>
		);
	}

	return element;
});

/**
 * Props for AtlMenuDivider.
 */
export interface AtlMenuDividerProps
	extends React.HTMLAttributes<HTMLHRElement> {}

/**
 * Visual separator between menu item groups (`AtlMenuDivider`).
 */
export const AtlMenuDivider = forwardRef<HTMLHRElement, AtlMenuDividerProps>(
	function AtlMenuDivider({ className = "", ...restProps }, ref) {
		const ctx = useContext(AtlMenuContext);
		const dividerClass = ["divider", className].filter(Boolean).join(" ");

		if (ctx.inDropdown) {
			return (
				<DropdownMenu.Separator
					ref={ref as React.Ref<HTMLDivElement>}
					className={dividerClass}
					{...(restProps as React.HTMLAttributes<HTMLDivElement>)}
				/>
			);
		}

		return <hr ref={ref} {...restProps} className={dividerClass} />;
	},
);

/**
 * Props for AtlMenuSub.
 */
export interface AtlMenuSubProps {
	/**
	 * Visible label for the submenu trigger item.
	 */
	label: React.ReactNode;
	/**
	 * Optional leading icon definition or name from `@design-atlas/ms-icons`.
	 */
	icon?: IconDefinition | string | null;
	/**
	 * Disables the submenu trigger.
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Nested menu items (`AtlMenuItem`, `AtlMenuDivider`, or another `AtlMenuSub`).
	 */
	children?: React.ReactNode;
}

/**
 * Nested submenu (`AtlMenuSub`), built on `radix-ui` `DropdownMenu.Sub`.
 */
export function AtlMenuSub({
	label,
	icon = null,
	disabled = false,
	children,
}: AtlMenuSubProps) {
	return (
		<DropdownMenu.Sub>
			<DropdownMenu.SubTrigger
				disabled={disabled}
				className={["item", disabled && "disabled"].filter(Boolean).join(" ")}
			>
				{icon && (
					<span className="icon" aria-hidden="true">
						<AtlIcon icon={icon} size="20px" />
					</span>
				)}
				<span className="label">{label}</span>
				<span className="chevron" aria-hidden="true">
					<AtlIcon icon={chevronRight} size="20px" />
				</span>
			</DropdownMenu.SubTrigger>
			<DropdownMenu.Portal>
				<DropdownMenu.SubContent className="atl-menu" sideOffset={4}>
					{children}
				</DropdownMenu.SubContent>
			</DropdownMenu.Portal>
		</DropdownMenu.Sub>
	);
}

/**
 * Props for AtlMenuRadioGroup.
 */
export interface AtlMenuRadioGroupProps {
	/**
	 * Value of the checked item.
	 */
	value?: string;
	/**
	 * Called with the value of the item the user picks.
	 */
	onValueChange?: (value: string) => void;
	children?: React.ReactNode;
}

/**
 * Single-choice set of `AtlMenuRadioItem`s inside a dropdown menu
 * (`AtlMenuButton`, `AtlMenuSub`, `AtlUserMenu`).
 */
export function AtlMenuRadioGroup({
	value,
	onValueChange,
	children,
}: AtlMenuRadioGroupProps) {
	return (
		<DropdownMenu.RadioGroup
			className="radio-group"
			value={value}
			onValueChange={onValueChange}
		>
			{children}
		</DropdownMenu.RadioGroup>
	);
}

/**
 * Props for AtlMenuRadioItem.
 */
export interface AtlMenuRadioItemProps {
	/**
	 * Value reported to `AtlMenuRadioGroup` when picked.
	 */
	value: string;
	/**
	 * Item text.
	 */
	label?: string;
	/**
	 * Optional leading icon.
	 */
	icon?: IconDefinition | string | null;
	disabled?: boolean;
	children?: React.ReactNode;
}

/**
 * One option of `AtlMenuRadioGroup`. The checked one shows a check icon.
 */
export function AtlMenuRadioItem({
	value,
	label = "",
	icon = null,
	disabled = false,
	children,
}: AtlMenuRadioItemProps) {
	return (
		<DropdownMenu.RadioItem
			value={value}
			disabled={disabled}
			className={["item", "radio", disabled && "disabled"]
				.filter(Boolean)
				.join(" ")}
		>
			{icon && (
				<span className="icon" aria-hidden="true">
					<AtlIcon icon={icon} size="20px" />
				</span>
			)}
			<span className="label">{children ?? label}</span>
			<DropdownMenu.ItemIndicator className="check">
				<AtlIcon icon={checkCircleFill} size="20px" />
			</DropdownMenu.ItemIndicator>
		</DropdownMenu.RadioItem>
	);
}

/**
 * Props for AtlMenu.
 */
export interface AtlMenuProps extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * Declarative list of menu items. Omit when composing with `AtlMenuItem` children.
	 */
	items?: MenuItem[];
	/**
	 * Accessible label for badge counts over 99.
	 * @default "More than 99 items"
	 */
	moreThan99ItemsText?: string;
	/**
	 * Formatter for accessible badge count labels.
	 */
	itemsCountLabel?: (count: number) => string;
	/**
	 * Called when the user selects an item or presses Escape to request closing the menu.
	 */
	onClose?: () => void;
	/**
	 * Compositional menu content (`AtlMenuItem`, `AtlMenuDivider`).
	 */
	children?: React.ReactNode;
}

/**
 * Standalone menu surface (`AtlMenu`).
 */
export const AtlMenu = forwardRef<HTMLDivElement, AtlMenuProps>(
	function AtlMenu(
		{
			items = [],
			moreThan99ItemsText,
			itemsCountLabel,
			onClose,
			className = "",
			onKeyDown,
			children,
			...restProps
		},
		ref,
	) {
		const { messages } = useAtlLocale();
		const resolvedMoreThan99 =
			moreThan99ItemsText ?? messages.menu.moreThan99Items;
		const resolvedItemsCount = itemsCountLabel ?? messages.menu.itemsCount;

		function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
			if (event.key === "Escape") {
				onClose?.();
			}
			onKeyDown?.(event);
		}

		return (
			<AtlMenuContext.Provider
				value={{
					inDropdown: false,
					onClose,
					moreThan99ItemsText: resolvedMoreThan99,
					itemsCountLabel: resolvedItemsCount,
				}}
			>
				<div
					ref={ref}
					role="menu"
					{...restProps}
					className={["atl-menu", className].filter(Boolean).join(" ")}
					onKeyDown={handleKeyDown}
				>
					{children ??
						items.map((item, index) => (
							<AtlMenuItem
								key={`${item.label}-${index}`}
								label={item.label}
								href={item.href}
								icon={item.icon}
								badgeNumber={item.badgeNumber}
								chevron={item.chevron}
								shortcut={item.shortcut}
								disabled={item.disabled}
								danger={item.danger}
								target={item.target}
								rel={item.rel}
								onClick={item.onClick}
							/>
						))}
				</div>
			</AtlMenuContext.Provider>
		);
	},
);

/**
 * Props for AtlMenuButton (unifies MenuButton, OverflowMenu, and ComboButton patterns).
 */
export interface AtlMenuButtonProps
	extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
	/**
	 * Visible label on the trigger button (required for MenuButton and ComboButton).
	 * Accepts rich content, for example to set part of the text in bold.
	 */
	label?: React.ReactNode;
	/**
	 * Renders an icon-only overflow trigger (pair with `aria-label` for accessibility).
	 * @default false
	 */
	iconOnly?: boolean;
	/**
	 * Optional icon definition or name for the trigger button (e.g., `"more_vert"`).
	 */
	icon?: IconDefinition | string | null;
	/**
	 * Declarative menu items. Omit when composing `AtlMenuItem` / `AtlMenuDivider` as `children`.
	 */
	items?: MenuItem[];
	/**
	 * Controlled open state of the menu popup.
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
	 * When true, the page behind the open menu cannot scroll or be clicked.
	 * Off by default, so opening the menu does not hide the scrollbar or shift the layout.
	 * @default false
	 */
	modal?: boolean;
	/**
	 * Element the open menu is rendered into. Defaults to `document.body`; pass the
	 * enclosing dialog or popover when the button lives in the browser top layer.
	 */
	portalContainer?: HTMLElement | null;
	/**
	 * Disables the menu button.
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Horizontal alignment of the popup menu relative to the trigger.
	 * @default "start"
	 */
	align?: MenuButtonAlign;
	/**
	 * Vertical opening direction of the popup menu.
	 * @default "bottom"
	 */
	direction?: MenuButtonDirection;
	/**
	 * Visual style of the text trigger (and split buttons). `"solid"` matches a solid accent `AtlButton`.
	 * Ignored for `iconOnly`, which always renders a ghost neutral `AtlButton`.
	 * @default "outline"
	 */
	kind?: "outline" | "solid";
	/**
	 * Accessible label for the dropdown toggle in ComboButton (split) mode.
	 * @default "More actions"
	 */
	menuToggleLabel?: string;
	/**
	 * Primary action handler. When provided alongside `label`, renders a split ComboButton.
	 */
	onAction?: (event: React.MouseEvent<HTMLButtonElement>) => void;
	/**
	 * Accessible label for badge counts over 99.
	 * @default "More than 99 items"
	 */
	moreThan99ItemsText?: string;
	/**
	 * Formatter for accessible badge count labels.
	 */
	itemsCountLabel?: (count: number) => string;
	/**
	 * Compositional menu items (`AtlMenuItem`, `AtlMenuDivider`).
	 */
	children?: React.ReactNode;
}

/**
 * Dropdown menu button (`AtlMenuButton`), built on `radix-ui` `DropdownMenu`.
 *
 * Unifies MenuButton, OverflowMenu (`iconOnly`), and split ComboButton (`onAction`).
 */
export const AtlMenuButton = forwardRef<HTMLButtonElement, AtlMenuButtonProps>(
	function AtlMenuButton(
		{
			label = "",
			iconOnly = false,
			icon = null,
			items = [],
			open,
			defaultOpen,
			onOpenChange,
			portalContainer,
			modal = false,
			disabled = false,
			align = "start",
			direction = "bottom",
			menuToggleLabel = "More actions",
			kind = "outline",
			onAction,
			moreThan99ItemsText = "More than 99 items",
			itemsCountLabel = defaultItemsCountLabel,
			className = "",
			"aria-label": ariaLabel,
			children,
			...restProps
		},
		ref,
	) {
		const isSplit = Boolean(onAction) && !iconOnly;
		const rootClass = ["atl-menu-button", isSplit && "split", !iconOnly && kind === "solid" && "solid", className]
			.filter(Boolean)
			.join(" ");
		// The trigger and the main action are regular buttons: outline neutral,
		// or solid accent with kind="solid".
		const buttonKind = kind === "solid" ? "solid" : "outline";
		const buttonTone = kind === "solid" ? "accent" : "neutral";

		return (
			<div {...restProps} className={rootClass}>
				{isSplit && (
					<AtlButton
						kind={buttonKind}
						tone={buttonTone}
						icon={icon}
						className="primary"
						disabled={disabled}
						onClick={onAction as React.MouseEventHandler<HTMLElement>}
					>
						{label}
					</AtlButton>
				)}

				<DropdownMenu.Root
					modal={modal}
					open={open}
					defaultOpen={defaultOpen}
					onOpenChange={onOpenChange}
				>
					<DropdownMenu.Trigger asChild disabled={disabled}>
						{iconOnly ? (
							<AtlButton
								ref={ref}
								kind="ghost"
								tone="neutral"
								icon={icon}
								iconOnly
								disabled={disabled}
								aria-label={
									ariaLabel ||
									(typeof label === "string" ? label : undefined) ||
									menuToggleLabel
								}
							/>
						) : isSplit ? (
							<AtlButton
								ref={ref}
								kind={buttonKind}
								tone={buttonTone}
								icon={keyboardArrowDown}
								iconOnly
								className="trigger split"
								disabled={disabled}
								aria-label={menuToggleLabel}
							/>
						) : (
							<AtlButton
								ref={ref}
								kind={buttonKind}
								tone={buttonTone}
								icon={keyboardArrowDown}
								iconPosition="end"
								className="trigger"
								disabled={disabled}
								aria-label={ariaLabel}
							>
								{icon && <AtlIcon icon={icon} size="20px" />}
								{label && <span>{label}</span>}
							</AtlButton>
						)}
					</DropdownMenu.Trigger>

					<DropdownMenu.Portal container={portalContainer ?? undefined}>
						<DropdownMenu.Content
							className="atl-menu"
							side={direction}
							align={align}
							sideOffset={4}
						>
							<AtlMenuContext.Provider
								value={{
									inDropdown: true,
									moreThan99ItemsText,
									itemsCountLabel,
								}}
							>
								{children ??
									items.map((item, index) => (
										<AtlMenuItem
											key={`${item.label}-${index}`}
											label={item.label}
											href={item.href}
											icon={item.icon}
											badgeNumber={item.badgeNumber}
											chevron={item.chevron}
											shortcut={item.shortcut}
											disabled={item.disabled}
											danger={item.danger}
											target={item.target}
											rel={item.rel}
											onClick={item.onClick}
										/>
									))}
							</AtlMenuContext.Provider>
						</DropdownMenu.Content>
					</DropdownMenu.Portal>
				</DropdownMenu.Root>
			</div>
		);
	},
);
