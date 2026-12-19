import React, { forwardRef, useRef, useState } from "react";
import { DropdownMenu, Tooltip } from "radix-ui";
import { arrowDropDown, checkCircleFill } from "@design-atlas/ms-icons";
import { AtlAvatar, type AtlAvatarSize } from "../Avatar/AtlAvatar";
import { AtlIcon } from "../Icon";
import { AtlMenuContext, defaultItemsCountLabel } from "../Menu/AtlMenu";
import { AtlUser } from "./AtlUser";
import "../Menu/AtlMenu.css";
import "../Tooltip/AtlTooltip.css";
import "./AtlUserMenu.css";

/**
 * One account listed at the top of `AtlUserMenu`.
 */
export interface AtlUserAccount {
	id: string;
	name: string;
	caption?: string;
	src?: string;
}

/**
 * Props for AtlUserMenu.
 */
export interface AtlUserMenuProps
	extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
	/**
	 * Signed-in accounts. The one matching `currentAccountId` is the trigger's
	 * avatar and shows a check in the list.
	 */
	accounts: AtlUserAccount[];
	/**
	 * Id of the active account. Defaults to the first account.
	 */
	currentAccountId?: string;
	/**
	 * Called with the id of the account the user picks.
	 */
	onAccountSelect?: (id: string) => void;
	/**
	 * Tooltip on the trigger. Defaults to the active account's caption (or name).
	 * Pass `false` to hide it.
	 */
	tooltip?: string | false;
	/**
	 * Accessible name of the trigger.
	 * @default `${name}: account menu`
	 */
	triggerLabel?: string;
	/**
	 * Avatar size on the trigger.
	 * @default "md"
	 */
	size?: AtlAvatarSize;
	/**
	 * `"chip"` shows the active account as a pill with its name; `size` is ignored.
	 * @default "avatar"
	 */
	variant?: "avatar" | "chip";
	/**
	 * Menu options under the accounts (`AtlMenuItem`, `AtlMenuSub`).
	 */
	children?: React.ReactNode;
	/**
	 * Account actions after a divider (e.g. "Add another account"), as
	 * `AtlMenuItem`s.
	 */
	actions?: React.ReactNode;
	/**
	 * Small links at the bottom (e.g. terms and privacy), as `AtlLink`s
	 * with `size="sm"`.
	 */
	links?: React.ReactNode;
	open?: boolean;
	defaultOpen?: boolean;
	onOpenChange?: (open: boolean) => void;
	/**
	 * When true, the page behind the open menu cannot scroll or be clicked.
	 * Off by default, so opening the menu does not hide the scrollbar or shift the layout.
	 * @default false
	 */
	modal?: boolean;
	/**
	 * Menu alignment relative to the trigger.
	 * @default "end"
	 */
	align?: "start" | "center" | "end";
}

/** Lists child elements, looking inside fragments. */
function flattenChildren(children: React.ReactNode): React.ReactElement[] {
	return React.Children.toArray(children).flatMap((child) => {
		if (!React.isValidElement(child)) return [];
		if (child.type === React.Fragment) {
			return flattenChildren(
				(child.props as { children?: React.ReactNode }).children,
			);
		}
		return [child];
	});
}

/**
 * Account switcher (`AtlUserMenu`): an avatar button with a dropdown arrow
 * that opens the user menu, built on Radix `DropdownMenu` and `Tooltip`.
 */
export const AtlUserMenu = forwardRef<HTMLButtonElement, AtlUserMenuProps>(
	function AtlUserMenu(
		{
			accounts,
			currentAccountId,
			onAccountSelect,
			tooltip,
			triggerLabel,
			size = "sm",
			variant = "avatar",
			children,
			actions,
			links,
			open,
			defaultOpen,
			onOpenChange,
			modal = false,
			align = "end",
			className = "",
			...rest
		},
		ref,
	) {
		// Track the menu state (controlled or not) so the tooltip can be closed
		// while the menu is open instead of sitting under it.
		const [innerOpen, setInnerOpen] = useState(defaultOpen ?? false);
		const menuOpen = open ?? innerOpen;
		const [tooltipOpen, setTooltipOpen] = useState(false);
		// When the menu closes, focus returns to the trigger, which would open the
		// tooltip again. Ignore that until the pointer enters or leaves the trigger,
		// or focus moves away.
		const suppressTooltip = useRef(false);

		function handleMenuOpenChange(next: boolean) {
			setInnerOpen(next);
			setTooltipOpen(false);
			if (!next) suppressTooltip.current = true;
			onOpenChange?.(next);
		}

		function handleTooltipOpenChange(next: boolean) {
			if (next && suppressTooltip.current) return;
			setTooltipOpen(next);
		}

		function releaseTooltip() {
			suppressTooltip.current = false;
		}

		const current =
			accounts.find((account) => account.id === currentAccountId) ??
			accounts[0];
		const tooltipText =
			tooltip === false ? "" : (tooltip ?? current?.caption ?? current?.name);
		const label = triggerLabel ?? `${current?.name ?? ""}: account menu`;

		const trigger = (
			<DropdownMenu.Trigger asChild>
				<button
					ref={ref}
					type="button"
					className="trigger"
					aria-label={label}
					onPointerEnter={releaseTooltip}
					onPointerLeave={releaseTooltip}
					onBlur={releaseTooltip}
				>
					{variant === "chip" ? (
						<AtlUser
							variant="chip"
							name={current?.name ?? ""}
							src={current?.src}
							endIcon="arrow_drop_down"
						/>
					) : (
						<>
							<AtlAvatar
								src={current?.src}
								name={current?.name}
								size={size}
								aria-hidden="true"
							/>
							<AtlIcon icon={arrowDropDown} size="20px" className="arrow" />
						</>
					)}
				</button>
			</DropdownMenu.Trigger>
		);

		return (
			<div
				{...rest}
				className={["atl-user-menu", variant === "chip" && "chip", className].filter(Boolean).join(" ")}
			>
				<DropdownMenu.Root
					modal={modal}
					open={menuOpen}
					onOpenChange={handleMenuOpenChange}
				>
					{tooltipText ? (
						<Tooltip.Provider delayDuration={400}>
							<Tooltip.Root
								open={tooltipOpen && !menuOpen}
								onOpenChange={handleTooltipOpenChange}
							>
								<Tooltip.Trigger asChild>{trigger}</Tooltip.Trigger>
								<Tooltip.Portal>
									<Tooltip.Content
										className="atl-tooltip-content"
										side="bottom"
										sideOffset={8}
									>
										{tooltipText}
									</Tooltip.Content>
								</Tooltip.Portal>
							</Tooltip.Root>
						</Tooltip.Provider>
					) : (
						trigger
					)}

					<DropdownMenu.Portal>
						<DropdownMenu.Content
							className="atl-menu atl-user-menu-content"
							align={align}
							sideOffset={4}
						>
							<AtlMenuContext.Provider
								value={{
									inDropdown: true,
									moreThan99ItemsText: "More than 99 items",
									itemsCountLabel: defaultItemsCountLabel,
								}}
							>
								<DropdownMenu.RadioGroup
									className="accounts"
									value={current?.id}
									onValueChange={(id) => onAccountSelect?.(id)}
								>
									{accounts.map((account) => (
										<DropdownMenu.RadioItem
											key={account.id}
											value={account.id}
											className="account"
										>
											<AtlUser
												name={account.name}
												caption={account.caption}
												src={account.src}
											/>
											<DropdownMenu.ItemIndicator className="check">
												<AtlIcon icon={checkCircleFill} size="20px" />
											</DropdownMenu.ItemIndicator>
										</DropdownMenu.RadioItem>
									))}
								</DropdownMenu.RadioGroup>

								{children && (
									<>
										<DropdownMenu.Separator className="divider" />
										{children}
									</>
								)}

								{actions && (
									<>
										<DropdownMenu.Separator className="divider" />
										{actions}
									</>
								)}

								{links && (
									<>
										<DropdownMenu.Separator className="divider" />
										{/* Each link is a menu item so arrow keys reach it. */}
										<div className="links">
											{flattenChildren(links).map((link, index) => (
												<DropdownMenu.Item key={link.key ?? index} asChild>
													{link}
												</DropdownMenu.Item>
											))}
										</div>
									</>
								)}
							</AtlMenuContext.Provider>
						</DropdownMenu.Content>
					</DropdownMenu.Portal>
				</DropdownMenu.Root>
			</div>
		);
	},
);
