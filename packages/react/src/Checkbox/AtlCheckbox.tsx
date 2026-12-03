import React, { useId, useState } from "react";
import { Checkbox } from "radix-ui";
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

		// Only used for uncontrolled tristate cycling; standard mode delegates fully to Radix.
		const [uncontrolledTristate, setUncontrolledTristate] =
			useState<CheckedState>(defaultChecked);

		const isControlled = checked !== undefined;
		const effectiveChecked: CheckedState | undefined = tristate
			? isControlled
				? checked
				: uncontrolledTristate
			: checked;

		const hasLabel = Boolean(children) || Boolean(label);
		const hasDescription = Boolean(description);
		const hasErrorMessage = invalid && Boolean(invalidText);

		const descriptionId = hasDescription ? `${resolvedId}-description` : "";
		const errorId = hasErrorMessage ? `${resolvedId}-error` : "";
		const resolvedDescribedBy =
			[ariaDescribedBy, descriptionId, errorId].filter(Boolean).join(" ") ||
			undefined;

		const rootClasses = [
			"atl-checkbox",
			disabled && "disabled",
			readonly && "readonly",
			invalid && "error",
			className,
		]
			.filter(Boolean)
			.join(" ");

		function handleClick(event: React.MouseEvent<HTMLButtonElement>): void {
			if (disabled || readonly) {
				event.preventDefault();
				return;
			}
			onClick?.(event);
		}

		function handleCheckedChange(nextFromRadix: CheckedState): void {
			if (disabled || readonly) return;

			const nextState: CheckedState = tristate
				? getNextTristate(effectiveChecked ?? false)
				: nextFromRadix;

			if (tristate && !isControlled) {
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
						name={name}
						value={value}
						checked={effectiveChecked}
						defaultChecked={tristate ? undefined : defaultChecked}
						disabled={disabled}
						required={required}
						aria-readonly={readonly ? "true" : undefined}
						aria-invalid={invalid ? "true" : undefined}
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
