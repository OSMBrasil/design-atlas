import React, { createContext, forwardRef, useContext, useId, useState } from "react";
import { reportFill } from "@design-atlas/ms-icons";
import { useAtlField } from "../Field";
import { AtlIcon } from "../Icon";
import { useNativeValidation } from "../utils/use-native-validation";
import "./AtlRadio.css";

interface AtlRadioGroupContextValue {
	value: string | undefined;
	name: string;
	disabled: boolean;
	readOnly: boolean;
	required: boolean;
	invalid: boolean;
	/** Native validation state shared by every radio in the group. */
	nativeInvalid: boolean;
	setNativeInvalid: (invalid: boolean) => void;
	selectValue: (value: string) => void;
}

const AtlRadioGroupContext = createContext<AtlRadioGroupContextValue | null>(
	null,
);

export type RadioGroupOrientation = "vertical" | "horizontal";

/**
 * Props for AtlRadioGroup.
 */
export interface AtlRadioGroupProps
	extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
	/**
	 * Controlled selected radio value.
	 */
	value?: string;
	/**
	 * Initial selected radio value when uncontrolled.
	 */
	defaultValue?: string;
	/**
	 * Callback invoked when the selected value changes.
	 */
	onValueChange?: (value: string) => void;
	/**
	 * Layout direction of the radio options.
	 * @default "vertical"
	 */
	orientation?: RadioGroupOrientation;
	/**
	 * Disables all radio options in the group.
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Makes all radio options in the group read-only.
	 * @default false
	 */
	readOnly?: boolean;
	/**
	 * Marks the radio group as required.
	 * @default false
	 */
	required?: boolean;
	/**
	 * Propagates invalid state to all radio options in the group.
	 * @default false
	 */
	invalid?: boolean;
	/**
	 * Shared `name` attribute for native Arrow-key cycling; auto-generated when omitted.
	 */
	name?: string;
}

/**
 * Compositional radio button group (`AtlRadioGroup`).
 */
export const AtlRadioGroup = forwardRef<HTMLDivElement, AtlRadioGroupProps>(
	function AtlRadioGroup(
		{
			value,
			defaultValue,
			onValueChange,
			orientation = "vertical",
			disabled = false,
			readOnly = false,
			required = false,
			invalid = false,
			name,
			className = "",
			children,
			...restProps
		},
		ref,
	) {
		const fallbackName = useId();
		const resolvedName = name || `atl-radio-group-${fallbackName}`;
		const isControlled = value !== undefined;
		const [internalValue, setInternalValue] = useState<string | undefined>(
			defaultValue,
		);
		const currentValue = isControlled ? value : internalValue;
		const isInvalid = !disabled && !readOnly && invalid;
		// The browser validates a required group as a whole: share its state.
		const [nativeInvalid, setNativeInvalid] = useState(false);

		function selectValue(nextValue: string) {
			if (disabled || readOnly) return;
			if (currentValue === nextValue) return;
			if (!isControlled) {
				setInternalValue(nextValue);
			}
			onValueChange?.(nextValue);
		}

		const rootClass = [
			"atl-radio-group",
			orientation === "horizontal" && "horizontal",
			className,
		]
			.filter(Boolean)
			.join(" ");

		return (
			<AtlRadioGroupContext.Provider
				value={{
					value: currentValue,
					name: resolvedName,
					disabled,
					readOnly,
					required,
					invalid: isInvalid,
					nativeInvalid,
					setNativeInvalid,
					selectValue,
				}}
			>
				<div
					ref={ref}
					role="radiogroup"
					aria-orientation={orientation}
					{...restProps}
					className={rootClass}
				>
					{children}
				</div>
			</AtlRadioGroupContext.Provider>
		);
	},
);

/**
 * Props for AtlRadio.
 */
export interface AtlRadioProps
	extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "children"> {
	/**
	 * Option value associated with this radio button.
	 */
	value?: string;
	/**
	 * Visible label text (overridden by `children` when provided).
	 */
	label?: React.ReactNode;
	/**
	 * Optional helper description rendered below the label.
	 */
	description?: React.ReactNode;
	/**
	 * Marks the radio button as invalid (`aria-invalid="true"`).
	 * @default false
	 */
	invalid?: boolean;
	/**
	 * Inline validation error message displayed when `invalid` is true.
	 */
	invalidText?: React.ReactNode;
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
	 * Custom rich label content (takes precedence over `label`).
	 */
	children?: React.ReactNode;
}

/**
 * Single radio button option (`AtlRadio`), standalone or inside `AtlRadioGroup`.
 */
export const AtlRadio = forwardRef<HTMLInputElement, AtlRadioProps>(
	function AtlRadio(
		{
			value,
			checked,
			defaultChecked,
			label,
			description,
			disabled = false,
			readOnly = false,
			required = false,
			invalid = false,
			invalidText,
			hideLabel = false,
			visuallyHidden = false,
			id,
			name,
			className = "",
			children,
			onClick,
			onKeyDown,
			onChange,
			onBlur,
			onInvalid,
			"aria-describedby": ariaDescribedBy,
			...restProps
		},
		ref,
	) {
		const field = useAtlField();
		const fallbackId = useId();
		const resolvedId = id || fallbackId;
		const groupContext = useContext(AtlRadioGroupContext);
		const native = useNativeValidation<HTMLInputElement>({
			onBlur,
			onInvalid,
			report: groupContext
				? (message) => groupContext.setNativeInvalid(message !== null)
				: undefined,
		});

		const isDisabled = disabled || Boolean(groupContext?.disabled);
		const isReadOnly = readOnly || Boolean(groupContext?.readOnly);
		const isRequired =
			required || Boolean(groupContext?.required) || Boolean(field?.required);
		const nativeInvalid = groupContext
			? groupContext.nativeInvalid
			: native.nativeInvalid;
		const isError =
			!isDisabled &&
			!isReadOnly &&
			(invalid || Boolean(groupContext?.invalid) || nativeInvalid);

		const useGroup = Boolean(groupContext) && value !== undefined;
		const isControlledStandalone = !useGroup && checked !== undefined;
		const [internalChecked, setInternalChecked] = useState(
			Boolean(defaultChecked),
		);
		const isChecked = useGroup
			? groupContext!.value === value
			: isControlledStandalone
				? Boolean(checked)
				: internalChecked;

		const resolvedName = name || groupContext?.name || undefined;
		const isLabelHidden = hideLabel || visuallyHidden;
		const hasLabel =
			(children !== undefined && children !== null && children !== "") ||
			(label !== undefined && label !== null && label !== "");
		const hasDescription =
			description !== undefined && description !== null && description !== "";
		const descriptionId = hasDescription
			? `${resolvedId}-description`
			: undefined;
		const hasErrorMessage =
			isError &&
			invalidText !== undefined &&
			invalidText !== null &&
			invalidText !== "";
		const errorId = hasErrorMessage ? `${resolvedId}-error` : undefined;
		const resolvedDescribedBy =
			[ariaDescribedBy, descriptionId, errorId].filter(Boolean).join(" ") ||
			undefined;

		const rootClass = [
			"atl-radio",
			isChecked && "checked",
			isDisabled && "disabled",
			isReadOnly && "readonly",
			isError && "error",
			className,
		]
			.filter(Boolean)
			.join(" ");

		function handleClick(event: React.MouseEvent<HTMLInputElement>) {
			if (isDisabled) return;
			if (isReadOnly) {
				event.preventDefault();
			}
			onClick?.(event);
		}

		function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
			if (isDisabled) return;
			const isSpace = event.key === " " || event.key === "Spacebar";
			const isArrow = [
				"ArrowUp",
				"ArrowDown",
				"ArrowLeft",
				"ArrowRight",
			].includes(event.key);
			if (isReadOnly && (isSpace || isArrow)) {
				event.preventDefault();
			}
			onKeyDown?.(event);
		}

		function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
			if (isDisabled || isReadOnly) return;
			if (useGroup && value !== undefined) {
				groupContext!.selectValue(value);
			} else if (!isControlledStandalone) {
				setInternalChecked(event.currentTarget.checked);
			}
			native.revalidate(event.currentTarget);
			onChange?.(event);
		}

		return (
			<div className={rootClass}>
				<div className="field">
					<span className="control">
						<input
							ref={ref}
							id={resolvedId}
							type="radio"
							className="input"
							name={resolvedName}
							value={value}
							checked={isChecked}
							disabled={isDisabled}
							required={isRequired || undefined}
							aria-readonly={isReadOnly ? "true" : undefined}
							aria-invalid={isError ? "true" : undefined}
							aria-describedby={resolvedDescribedBy}
							onClick={handleClick}
							onKeyDown={handleKeyDown}
							onChange={handleChange}
							onBlur={native.onBlur}
							onInvalid={native.onInvalid}
							{...restProps}
						/>
					</span>

					{hasLabel && (
						<label
							htmlFor={resolvedId}
							className={["label", isLabelHidden && "sr-only"]
								.filter(Boolean)
								.join(" ")}
						>
							{children ?? label}
						</label>
					)}
				</div>

				{(hasDescription || hasErrorMessage) && (
					<div
						className={["meta", hasLabel && !isLabelHidden && "indented"]
							.filter(Boolean)
							.join(" ")}
					>
						{hasDescription && (
							<div id={descriptionId} className="description">
								{description}
							</div>
						)}
						{hasErrorMessage && (
							<div id={errorId} className="error">
								<AtlIcon icon={reportFill} size="16px" />
								<span>{invalidText}</span>
							</div>
						)}
					</div>
				)}
			</div>
		);
	},
);
