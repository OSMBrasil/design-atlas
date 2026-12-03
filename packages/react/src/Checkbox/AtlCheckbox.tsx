import React, { useContext, useId, useState } from "react";
import { Checkbox } from "radix-ui";
import { AtlCheckboxGroupContext } from "./AtlCheckboxGroup";
import "./AtlCheckbox.css";

export type CheckedState = boolean | "indeterminate";

/**
 * Pure transition helper for 3-state cycling:
 * `false` (unchecked) -> `"indeterminate"` -> `true` (checked) -> `false` (unchecked).
 */
export function getNextTristate(current: CheckedState): CheckedState {
	if (current === false) return "indeterminate";
	if (current === "indeterminate") return true;
	return false;
}

/**
 * Internal icon glyphs for checked and indeterminate states.
 * Visibility is toggled via CSS `[data-state="checked"]` / `[data-state="indeterminate"]`.
 */
function CheckboxIcon() {
	return (
		<>
			<svg
				className="svg indeterminate"
				width="12"
				height="12"
				viewBox="0 0 12 12"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
				aria-hidden="true"
			>
				<line
					x1="2.25"
					y1="6"
					x2="9.75"
					y2="6"
					stroke="currentColor"
					strokeWidth="2.2"
					strokeLinecap="round"
				/>
			</svg>
			<svg
				className="svg check"
				width="12"
				height="12"
				viewBox="0 0 12 12"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
				aria-hidden="true"
			>
				<path
					d="M2.25 6.25L4.75 8.75L9.75 3.25"
					stroke="currentColor"
					strokeWidth="2.2"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		</>
	);
}

export interface AtlCheckboxProps
	extends Omit<
		React.ComponentPropsWithoutRef<typeof Checkbox.Root>,
		"checked" | "defaultChecked" | "onCheckedChange" | "children"
	> {
	/** Controlled state (`true | false | "indeterminate"`). */
	checked?: CheckedState;
	/** Initial uncontrolled state (`true | false | "indeterminate"`). */
	defaultChecked?: CheckedState;
	/** Enables 3-state cycling on click: `false -> "indeterminate" -> true -> false`. */
	tristate?: boolean;
	/** Value submitted with native forms. */
	value?: string;
	/** Disables pointer and keyboard interaction. */
	disabled?: boolean;
	/** Focusable read-only state (`aria-readonly="true"`). */
	readonly?: boolean;
	/** Marks the checkbox as required. */
	required?: boolean;
	/** Marks the checkbox as invalid (`aria-invalid="true"`). */
	invalid?: boolean;
	/** Inline validation error message displayed when `invalid` is `true`. */
	invalidText?: string;
	/** Plain-text label fallback when `children` is not provided. */
	label?: string;
	/** Helper description displayed below the checkbox. */
	description?: React.ReactNode;
	/** Visually hides the label with `.sr-only` while keeping it accessible to screen readers. */
	hideLabel?: boolean;
	/** Custom id for the checkbox control. Auto-generated when omitted. */
	id?: string;
	/** Native `name` attribute for form submission. */
	name?: string;
	/** Additional CSS classes applied to the root wrapper. */
	className?: string;
	/** Called whenever the checked state changes with a consistent `CheckedState` payload. */
	onCheckedChange?: (checked: CheckedState) => void;
	/** Custom label content. */
	children?: React.ReactNode;
}

export const AtlCheckbox = React.forwardRef<HTMLButtonElement, AtlCheckboxProps>(
	function AtlCheckbox(
		{
			checked,
			defaultChecked = false,
			tristate = false,
			value = "on",
			disabled = false,
			readonly = false,
			required = false,
			invalid = false,
			invalidText = "",
			label = "",
			description,
			hideLabel = false,
			id,
			name,
			className = "",
			onCheckedChange,
			onClick,
			children,
			"aria-describedby": ariaDescribedBy,
			...restProps
		},
		ref,
	) {
		const uid = useId();
		const resolvedId = id || `atl-checkbox-${uid}`;
		const groupContext = useContext(AtlCheckboxGroupContext);

		const isDisabled = disabled || Boolean(groupContext?.disabled);
		const isReadonly = readonly || Boolean(groupContext?.readonly);
		const isInvalid = invalid || Boolean(groupContext?.invalid);
		const resolvedName = name ?? groupContext?.name;

		// Only used for uncontrolled tristate cycling; standard mode delegates fully to Radix.
		const [uncontrolledTristate, setUncontrolledTristate] =
			useState<CheckedState>(defaultChecked);

		const isControlled = checked !== undefined;
		const useGroup = Boolean(groupContext) && !isControlled && !tristate;
		const effectiveChecked: CheckedState | undefined = useGroup
			? groupContext!.selected.includes(value)
			: tristate
				? isControlled
					? checked
					: uncontrolledTristate
				: checked;

		const hasLabel = Boolean(children) || Boolean(label);
		const hasDescription = Boolean(description);
		const hasErrorMessage = isInvalid && Boolean(invalidText);

		const descriptionId = hasDescription ? `${resolvedId}-description` : "";
		const errorId = hasErrorMessage ? `${resolvedId}-error` : "";
		const resolvedDescribedBy =
			[ariaDescribedBy, descriptionId, errorId].filter(Boolean).join(" ") ||
			undefined;

		const rootClasses = [
			"atl-checkbox",
			isDisabled && "disabled",
			isReadonly && "readonly",
			isInvalid && "error",
			className,
		]
			.filter(Boolean)
			.join(" ");

		function handleClick(event: React.MouseEvent<HTMLButtonElement>): void {
			if (isDisabled || isReadonly) {
				event.preventDefault();
				return;
			}
			onClick?.(event);
		}

		function handleCheckedChange(nextFromRadix: CheckedState): void {
			if (isDisabled || isReadonly) return;

			const nextState: CheckedState = tristate
				? getNextTristate(effectiveChecked ?? false)
				: nextFromRadix;

			if (useGroup) {
				groupContext!.toggleValue(value, nextState === true);
			} else if (tristate && !isControlled) {
				setUncontrolledTristate(nextState);
			}

			onCheckedChange?.(nextState);
		}

		return (
			<div className={rootClasses}>
				<div className="field">
					<Checkbox.Root
						ref={ref}
						{...restProps}
						id={resolvedId}
						name={resolvedName}
						value={value}
						checked={effectiveChecked}
						defaultChecked={useGroup || tristate ? undefined : defaultChecked}
						disabled={isDisabled}
						required={required}
						aria-readonly={isReadonly ? "true" : undefined}
						aria-invalid={isInvalid ? "true" : undefined}
						aria-describedby={resolvedDescribedBy}
						className="input"
						onClick={handleClick}
						onCheckedChange={handleCheckedChange}
					>
						<Checkbox.Indicator className="icon">
							<CheckboxIcon />
						</Checkbox.Indicator>
					</Checkbox.Root>

					{hasLabel && (
						<label
							htmlFor={resolvedId}
							className={`label regular${hideLabel ? " sr-only" : ""}`}
						>
							{children ?? label}
						</label>
					)}
				</div>

				{(hasDescription || hasErrorMessage) && (
					<div
						className={`meta${hasLabel && !hideLabel ? " indented" : ""}`}
					>
						{hasDescription && (
							<div id={descriptionId} className="body-sm color-subtle">
								{description}
							</div>
						)}
						{hasErrorMessage && (
							<div
								id={errorId}
								className="error-message body-sm color-error"
								aria-live="polite"
							>
								<span>{invalidText}</span>
							</div>
						)}
					</div>
				)}
			</div>
		);
	},
);
