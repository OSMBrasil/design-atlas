import React, { forwardRef, useId, useState } from "react";
import { Switch } from "radix-ui";
import { AtlLabel } from "../Label";
import "./AtlToggleSwitch.css";

export type ToggleSwitchSize = "sm" | "md";

/**
 * Props for AtlToggleSwitch.
 */
export interface AtlToggleSwitchProps
	extends Omit<
		React.ComponentPropsWithoutRef<typeof Switch.Root>,
		"asChild" | "children" | "name" | "value"
	> {
	/**
	 * Controlled checked state.
	 */
	checked?: boolean;
	/**
	 * Initial checked state when uncontrolled.
	 * @default false
	 */
	defaultChecked?: boolean;
	/**
	 * Callback invoked when the checked state changes.
	 */
	onCheckedChange?: (checked: boolean) => void;
	/**
	 * Visual track and thumb size.
	 * @default "md"
	 */
	size?: ToggleSwitchSize;
	/**
	 * Visible label text associated with the switch.
	 */
	label?: React.ReactNode;
	/**
	 * Optional helper description linked via `aria-describedby`.
	 */
	description?: React.ReactNode;
	/**
	 * Optional visual state text displayed when off (`aria-hidden="true"`).
	 */
	labelA?: React.ReactNode;
	/**
	 * Optional visual state text displayed when on (`aria-hidden="true"`).
	 */
	labelB?: React.ReactNode;
	/**
	 * Visually hides the label while keeping it accessible to screen readers.
	 * @default false
	 */
	hideLabel?: boolean;
	/**
	 * Alias for visually hiding the label (`.sr-only`).
	 * @default false
	 */
	visuallyHidden?: boolean;
	/**
	 * Disables pointer and keyboard interaction.
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Keeps the switch focusable while preventing state changes (`aria-readonly="true"`).
	 * @default false
	 */
	readOnly?: boolean;
	/**
	 * Form field name; renders a hidden `<input type="hidden">` with `"on"` or `"off"`.
	 */
	name?: string;
	/**
	 * Custom rich label content (takes precedence over `label`).
	 */
	children?: React.ReactNode;
}

/**
 * Accessible binary toggle switch (`AtlToggleSwitch`), built on Radix UI Switch.
 */
export const AtlToggleSwitch = forwardRef<
	HTMLButtonElement,
	AtlToggleSwitchProps
>(function AtlToggleSwitch(
	{
		checked,
		defaultChecked = false,
		onCheckedChange,
		size = "md",
		label,
		description,
		labelA,
		labelB,
		hideLabel = false,
		visuallyHidden = false,
		disabled = false,
		readOnly = false,
		id,
		name,
		className = "",
		children,
		onClick,
		onKeyDown,
		"aria-describedby": ariaDescribedBy,
		...restProps
	},
	ref,
) {
	const fallbackId = useId();
	const resolvedId = id || fallbackId;
	const isControlled = checked !== undefined;
	const [internalChecked, setInternalChecked] = useState(
		Boolean(defaultChecked),
	);
	const isChecked = isControlled ? Boolean(checked) : internalChecked;

	const resolvedSize: ToggleSwitchSize = size === "sm" ? "sm" : "md";
	const isLabelHidden = hideLabel || visuallyHidden;
	const hasLabel =
		(children !== undefined && children !== null && children !== "") ||
		(label !== undefined && label !== null && label !== "");
	const hasDescription =
		description !== undefined && description !== null && description !== "";
	const descriptionId = hasDescription ? `${resolvedId}-description` : undefined;
	const resolvedDescribedBy =
		[ariaDescribedBy, descriptionId].filter(Boolean).join(" ") || undefined;
	const hasStateLabels =
		(labelA !== undefined && labelA !== null && labelA !== "") ||
		(labelB !== undefined && labelB !== null && labelB !== "");

	const rootClass = [
		"atl-toggle-switch",
		resolvedSize,
		isChecked && "checked",
		disabled && "disabled",
		readOnly && "readonly",
		className,
	]
		.filter(Boolean)
		.join(" ");

	function handleCheckedChange(nextChecked: boolean) {
		if (disabled || readOnly) return;
		if (!isControlled) {
			setInternalChecked(nextChecked);
		}
		onCheckedChange?.(nextChecked);
	}

	function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
		if (readOnly) {
			event.preventDefault();
		}
		onClick?.(event);
	}

	function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
		if (
			readOnly &&
			(event.key === " " || event.key === "Spacebar" || event.key === "Enter")
		) {
			event.preventDefault();
		}
		onKeyDown?.(event);
	}

	return (
		<div className={rootClass}>
			{hasLabel ? (
				<AtlLabel
					htmlFor={resolvedId}
					descriptionId={descriptionId}
					label={label}
					disabled={disabled}
					visuallyHidden={isLabelHidden}
					description={description}
				>
					{children}
				</AtlLabel>
			) : hasDescription ? (
				<div
					id={descriptionId}
					className={["description", isLabelHidden && "sr-only"]
						.filter(Boolean)
						.join(" ")}
				>
					{description}
				</div>
			) : null}

			<div className="row">
				<Switch.Root
					ref={ref}
					id={resolvedId}
					className="control"
					checked={isChecked}
					disabled={disabled}
					aria-readonly={readOnly ? "true" : undefined}
					aria-describedby={resolvedDescribedBy}
					onCheckedChange={handleCheckedChange}
					onClick={handleClick}
					onKeyDown={handleKeyDown}
					{...restProps}
				>
					<Switch.Thumb className="thumb" />
				</Switch.Root>

				{hasStateLabels && (
					<span className="state" aria-hidden="true">
						{isChecked ? labelB : labelA}
					</span>
				)}
			</div>

			{name && (
				<input
					type="hidden"
					name={name}
					value={isChecked ? "on" : "off"}
					disabled={disabled}
				/>
			)}
		</div>
	);
});
