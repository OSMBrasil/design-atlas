import React, { createContext, forwardRef, useState } from "react";
import "./AtlCheckbox.css";

export type CheckboxGroupOrientation = "vertical" | "horizontal";

export interface AtlCheckboxGroupContextValue {
	selected: string[];
	disabled: boolean;
	readonly: boolean;
	invalid: boolean;
	name?: string;
	toggleValue: (value: string, checked: boolean) => void;
}

export const AtlCheckboxGroupContext =
	createContext<AtlCheckboxGroupContextValue | null>(null);

/**
 * Props for AtlCheckboxGroup.
 */
export interface AtlCheckboxGroupProps
	extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
	/**
	 * Controlled array of selected option values.
	 */
	selected?: string[];
	/**
	 * Initial selected option values when uncontrolled.
	 * @default []
	 */
	defaultSelected?: string[];
	/**
	 * Callback invoked with the updated array of selected values when any option toggles.
	 */
	onSelectedChange?: (selected: string[]) => void;
	/**
	 * Layout direction of the checkbox options.
	 * @default "vertical"
	 */
	orientation?: CheckboxGroupOrientation;
	/**
	 * Disables all checkboxes in the group.
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Makes all checkboxes in the group read-only.
	 * @default false
	 */
	readonly?: boolean;
	/**
	 * Propagates invalid state to all checkboxes in the group.
	 * @default false
	 */
	invalid?: boolean;
	/**
	 * Shared `name` attribute propagated to child checkboxes.
	 */
	name?: string;
}

/**
 * Compositional checkbox group (`AtlCheckboxGroup`).
 */
export const AtlCheckboxGroup = forwardRef<
	HTMLDivElement,
	AtlCheckboxGroupProps
>(function AtlCheckboxGroup(
	{
		selected,
		defaultSelected = [],
		onSelectedChange,
		orientation = "vertical",
		disabled = false,
		readonly = false,
		invalid = false,
		name,
		className = "",
		children,
		...restProps
	},
	ref,
) {
	const isControlled = selected !== undefined;
	const [internalSelected, setInternalSelected] =
		useState<string[]>(defaultSelected);
	const currentSelected = isControlled ? selected : internalSelected;
	const isInvalid = !disabled && !readonly && invalid;

	function toggleValue(value: string, checked: boolean) {
		if (disabled || readonly) return;
		const next = checked
			? currentSelected.includes(value)
				? currentSelected
				: [...currentSelected, value]
			: currentSelected.filter((item) => item !== value);
		if (!isControlled) {
			setInternalSelected(next);
		}
		onSelectedChange?.(next);
	}

	const rootClass = [
		"atl-checkbox-group",
		orientation === "horizontal" && "horizontal",
		className,
	]
		.filter(Boolean)
		.join(" ");

	return (
		<AtlCheckboxGroupContext.Provider
			value={{
				selected: currentSelected,
				disabled,
				readonly,
				invalid: isInvalid,
				name,
				toggleValue,
			}}
		>
			<div ref={ref} role="group" {...restProps} className={rootClass}>
				{children}
			</div>
		</AtlCheckboxGroupContext.Provider>
	);
});
