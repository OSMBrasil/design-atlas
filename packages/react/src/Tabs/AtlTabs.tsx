import React, { forwardRef } from "react";
import { Tabs } from "radix-ui";
import type { IconDefinition } from "@design-atlas/ms-icons";
import { AtlIcon } from "../Icon";
import "./AtlTabs.css";

/**
 * Props for AtlTabs.
 */
export interface AtlTabsProps
	extends React.ComponentPropsWithoutRef<typeof Tabs.Root> {}

/**
 * Accessible tabs root built on `radix-ui` `Tabs`.
 */
export const AtlTabs = forwardRef<HTMLDivElement, AtlTabsProps>(
	function AtlTabs({ className = "", ...restProps }, ref) {
		return (
			<Tabs.Root
				ref={ref}
				{...restProps}
				className={`atl-tabs ${className}`.trim()}
			/>
		);
	},
);

/**
 * Props for AtlTabList.
 */
export interface AtlTabListProps
	extends React.ComponentPropsWithoutRef<typeof Tabs.List> {
	/**
	 * Accessible label for the tablist (`aria-label`).
	 */
	ariaLabel?: string;
}

/**
 * Container for `<AtlTab>` triggers (`role="tablist"`).
 */
export const AtlTabList = forwardRef<HTMLDivElement, AtlTabListProps>(
	function AtlTabList(
		{ ariaLabel, "aria-label": ariaLabelProp, className = "", ...restProps },
		ref,
	) {
		return (
			<Tabs.List
				ref={ref}
				{...restProps}
				aria-label={ariaLabelProp ?? ariaLabel}
				className={`list ${className}`.trim()}
			/>
		);
	},
);

/**
 * Props for AtlTab.
 */
export interface AtlTabProps
	extends React.ComponentPropsWithoutRef<typeof Tabs.Trigger> {
	/**
	 * Optional leading icon definition or name from `@design-atlas/ms-icons`.
	 * @default null
	 */
	icon?: IconDefinition | string | null;
	/**
	 * Visible tab label when `children` is omitted.
	 */
	label?: React.ReactNode;
}

/**
 * Individual tab trigger (`role="tab"`). Must be rendered inside `<AtlTabList>`.
 */
export const AtlTab = forwardRef<HTMLButtonElement, AtlTabProps>(
	function AtlTab(
		{ icon = null, label, className = "", children, ...restProps },
		ref,
	) {
		return (
			<Tabs.Trigger
				ref={ref}
				{...restProps}
				className={`tab ${className}`.trim()}
			>
				{icon && (
					<span className="icon" aria-hidden="true">
						<AtlIcon icon={icon} size="20px" />
					</span>
				)}
				{children ?? label}
			</Tabs.Trigger>
		);
	},
);

/**
 * Props for AtlTabContent.
 */
export interface AtlTabContentProps
	extends React.ComponentPropsWithoutRef<typeof Tabs.Content> {
	/**
	 * Removes default vertical padding inside the tab panel.
	 * @default false
	 */
	flush?: boolean;
}

/**
 * Tab panel (`role="tabpanel"`) associated with an `<AtlTab>` via matching `value`.
 */
export const AtlTabContent = forwardRef<HTMLDivElement, AtlTabContentProps>(
	function AtlTabContent({ flush = false, className = "", ...restProps }, ref) {
		return (
			<Tabs.Content
				ref={ref}
				{...restProps}
				className={`panel ${flush ? "flush" : ""} ${className}`.trim()}
			/>
		);
	},
);
