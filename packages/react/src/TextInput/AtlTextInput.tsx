import React, { forwardRef, useId, useRef, useState } from "react";
import type { IconDefinition } from "@design-atlas/ms-icons";
import { AtlCloseButton } from "../CloseButton";
import { useAtlField } from "../Field";
import { AtlIcon } from "../Icon";
import { useAtlLocale } from "../LocaleProvider";
import { useNativeValidation } from "../utils/use-native-validation";
import "./AtlTextInput.css";

export type TextInputStatus = "default" | "success" | "error";

/**
 * Props for AtlTextInput.
 */
export interface AtlTextInputProps
	extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
	/**
	 * Leading icon name or definition from `@design-atlas/ms-icons`.
	 */
	startIcon?: IconDefinition | string | null;
	/**
	 * Trailing icon name or definition from `@design-atlas/ms-icons`.
	 */
	endIcon?: IconDefinition | string | null;
	/**
	 * Displays a clear button when the input has a value.
	 * @default false
	 */
	clearable?: boolean;
	/**
	 * Accessible label for the clear button.
	 * @default "Clear"
	 */
	clearText?: string;
	/**
	 * Callback invoked when the clear button is clicked.
	 */
	onClear?: () => void;
	/**
	 * Marks the input as having an error (`aria-invalid="true"`).
	 * @default false
	 */
	error?: boolean;
	/**
	 * Visual validation status. Prefer `error` for error state; `"success"` remains supported.
	 * @default "default"
	 */
	status?: TextInputStatus;
	/**
	 * Maximum character count. Sets `maxLength` and displays a live character counter.
	 */
	maxCount?: number;
}

/**
 * Accessible text input (`AtlTextInput`).
 */
export const AtlTextInput = forwardRef<HTMLInputElement, AtlTextInputProps>(
	function AtlTextInput(
		{
			id,
			type = "text",
			value,
			defaultValue,
			startIcon = null,
			endIcon = null,
			clearable = false,
			clearText,
			onClear,
			error = false,
			status = "default",
			disabled: disabledProp = false,
			required: requiredProp,
			readOnly = false,
			maxCount,
			maxLength,
			className = "",
			onChange,
			onBlur,
			onInvalid,
			"aria-describedby": ariaDescribedBy,
			...restProps
		},
		forwardedRef,
	) {
		const { messages } = useAtlLocale();
		const resolvedClearText = clearText ?? messages.textInput.clear;
		// Inside AtlField the input takes the field's id, description, disabled,
		// required and error state.
		const field = useAtlField();
		const fallbackId = useId();
		const resolvedId = id || field?.fieldId || fallbackId;
		const disabled = disabledProp || Boolean(field?.disabled);
		const required = requiredProp ?? (field?.required || undefined);
		const native = useNativeValidation<HTMLInputElement>({ onBlur, onInvalid });
		const innerRef = useRef<HTMLInputElement | null>(null);

		const isControlled = value !== undefined;
		const [internalValue, setInternalValue] = useState<string>(
			defaultValue !== undefined ? String(defaultValue) : "",
		);
		const currentValue = isControlled ? String(value ?? "") : internalValue;

		const resolvedStatus: TextInputStatus =
			error || native.nativeInvalid || field?.status === "error"
				? "error"
				: status;
		const isSuccess = resolvedStatus === "success";
		const isError = resolvedStatus === "error";

		const currentLength = currentValue.length;
		const isAtLimit = maxCount !== undefined && currentLength >= maxCount;
		const counterId =
			maxCount !== undefined ? `${resolvedId}-counter` : undefined;

		const describedBy =
			[ariaDescribedBy, field?.describedBy, counterId]
				.filter(Boolean)
				.join(" ") ||
			undefined;

		const rootClass = [
			"atl-text-input",
			isSuccess && "success",
			isError && "error",
			disabled && "disabled",
			readOnly && "readonly",
			className,
		]
			.filter(Boolean)
			.join(" ");

		function setRefs(node: HTMLInputElement | null) {
			innerRef.current = node;
			if (typeof forwardedRef === "function") {
				forwardedRef(node);
			} else if (forwardedRef) {
				forwardedRef.current = node;
			}
		}

		function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
			if (!isControlled) {
				setInternalValue(event.currentTarget.value);
			}
			native.revalidate(event.currentTarget);
			onChange?.(event);
		}

		function handleClear() {
			if (!isControlled) {
				setInternalValue("");
			}
			onClear?.();
			innerRef.current?.focus();
		}

		return (
			<div className={rootClass}>
				<div className="control">
					{startIcon && (
						<span className="icon start" aria-hidden="true">
							<AtlIcon icon={startIcon} size="20px" />
						</span>
					)}

					<input
						ref={setRefs}
						id={resolvedId}
						type={type}
						className="input"
						value={currentValue}
						disabled={disabled}
						required={required}
						readOnly={readOnly}
						maxLength={maxCount ?? maxLength}
						aria-invalid={isError || undefined}
						aria-describedby={describedBy}
						onChange={handleChange}
						onBlur={native.onBlur}
						onInvalid={native.onInvalid}
						{...restProps}
					/>

					{maxCount !== undefined && (
						<span
							id={counterId}
							className={["counter", isAtLimit && "limit"]
								.filter(Boolean)
								.join(" ")}
							aria-live="polite"
						>
							{currentLength}/{maxCount}
						</span>
					)}

					{clearable && currentValue.length > 0 && !readOnly && !disabled && (
						<AtlCloseButton
							className="clear"
							closeText={resolvedClearText}
							onClick={handleClear}
						/>
					)}

					{endIcon && (
						<span className="icon end" aria-hidden="true">
							<AtlIcon icon={endIcon} size="20px" />
						</span>
					)}
				</div>
			</div>
		);
	},
);
