import React, { forwardRef } from "react";
import { Toggle, ToggleGroup } from "radix-ui";
import type { IconDefinition } from "@design-atlas/ms-icons";
import { AtlIcon } from "../Icon";
import type { AtlButtonSize } from "../Button/AtlButton";
import "./AtlToggleButton.css";

const ICON_SIZES: Record<AtlButtonSize, string> = {
	sm: "18px",
	md: "20px",
	lg: "22px",
};

interface ToggleContentProps {
	icon?: IconDefinition | string | null;
	size: AtlButtonSize;
	children?: React.ReactNode;
}

function ToggleContent({ icon, size, children }: ToggleContentProps) {
	return (
		<>
			{icon && <AtlIcon icon={icon} size={ICON_SIZES[size]} />}
			{children !== undefined && children !== null && (
				<span className="label-text">{children}</span>
			)}
		</>
	);
}

function toggleClasses(
	base: string,
	size: AtlButtonSize,
	iconOnly: boolean,
	className: string,
) {
	return [base, size, iconOnly && "icon-only", className]
		.filter(Boolean)
		.join(" ");
}

/**
 * Props for AtlToggleButton.
 */
export interface AtlToggleButtonProps
	extends Omit<
		React.ComponentPropsWithoutRef<typeof Toggle.Root>,
		"asChild" | "children"
	> {
	/**
	 * Height and padding scale (32 / 40 / 48 px).
	 * @default "md"
	 */
	size?: AtlButtonSize;
	/**
	 * Optional icon definition or name from `@design-atlas/ms-icons`.
	 */
	icon?: IconDefinition | string | null;
	/**
	 * Label content. Omit for an icon-only toggle (then set `aria-label`).
	 */
	children?: React.ReactNode;
}

/**
 * Standalone on/off button (`AtlToggleButton`), built on Radix `Toggle`.
 * Use `pressed` + `onPressedChange` (controlled) or `defaultPressed`.
 */
export const AtlToggleButton = forwardRef<
	HTMLButtonElement,
	AtlToggleButtonProps
>(function AtlToggleButton(
	{ size = "md", icon = null, className = "", children, ...rest },
	ref,
) {
	return (
		<Toggle.Root
			ref={ref}
			{...rest}
			className={toggleClasses(
				"atl-toggle-button",
				size,
				Boolean(icon) && children == null,
				className,
			)}
		>
			<ToggleContent icon={icon} size={size}>
				{children}
			</ToggleContent>
		</Toggle.Root>
	);
});

/**
 * Props for AtlToggleGroup.
 */
export interface AtlToggleGroupProps
	extends Omit<
		React.HTMLAttributes<HTMLDivElement>,
		"dir" | "defaultValue" | "onChange"
	> {
	/**
	 * Selected item value (controlled).
	 */
	value?: string;
	/**
	 * Initially selected item value (uncontrolled).
	 */
	defaultValue?: string;
	/**
	 * Called with the new value when the selection changes.
	 */
	onValueChange?: (value: string) => void;
	/**
	 * Size applied to every item.
	 * @default "md"
	 */
	size?: AtlButtonSize;
	/**
	 * Disables every item.
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Accessible name for the group.
	 */
	ariaLabel?: string;
	children?: React.ReactNode;
}

const GroupSizeContext = React.createContext<AtlButtonSize>("md");

/**
 * Segmented single-choice control (`AtlToggleGroup`), built on Radix
 * `ToggleGroup` with `type="single"`. Arrow keys move between items.
 * One item always stays selected.
 */
export const AtlToggleGroup = forwardRef<HTMLDivElement, AtlToggleGroupProps>(
	function AtlToggleGroup(
		{
			value,
			defaultValue,
			onValueChange,
			size = "md",
			disabled = false,
			ariaLabel,
			className = "",
			children,
			...rest
		},
		ref,
	) {
		return (
			<ToggleGroup.Root
				ref={ref}
				{...rest}
				type="single"
				value={value}
				defaultValue={defaultValue}
				onValueChange={(next: string) => {
					// Keep one item selected: ignore deselecting the active item.
					if (next) onValueChange?.(next);
				}}
				disabled={disabled}
				aria-label={ariaLabel}
				className={["atl-toggle-group", size, className]
					.filter(Boolean)
					.join(" ")}
			>
				<GroupSizeContext.Provider value={size}>
					{children}
				</GroupSizeContext.Provider>
			</ToggleGroup.Root>
		);
	},
);

/**
 * Props for AtlToggleGroupItem.
 */
export interface AtlToggleGroupItemProps
	extends Omit<
		React.ComponentPropsWithoutRef<typeof ToggleGroup.Item>,
		"asChild" | "children"
	> {
	/**
	 * Optional icon definition or name from `@design-atlas/ms-icons`.
	 */
	icon?: IconDefinition | string | null;
	/**
	 * Label content. Omit for an icon-only item (then set `aria-label`).
	 */
	children?: React.ReactNode;
}

/**
 * One option inside `AtlToggleGroup`.
 */
export const AtlToggleGroupItem = forwardRef<
	HTMLButtonElement,
	AtlToggleGroupItemProps
>(function AtlToggleGroupItem(
	{ icon = null, className = "", children, ...rest },
	ref,
) {
	const size = React.useContext(GroupSizeContext);
	return (
		<ToggleGroup.Item
			ref={ref}
			{...rest}
			className={toggleClasses(
				"item",
				size,
				Boolean(icon) && children == null,
				className,
			)}
		>
			<ToggleContent icon={icon} size={size}>
				{children}
			</ToggleContent>
		</ToggleGroup.Item>
	);
});
