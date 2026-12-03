import React, { forwardRef, useEffect, useId, useRef, useState } from "react";
import { useAtlField } from "../Field";
import { useNativeValidation } from "../utils/use-native-validation";
import "./AtlTextArea.css";

export type TextAreaStatus = "default" | "success" | "error";
export type TextAreaResize = "none" | "vertical" | "horizontal" | "both";

/**
 * Props for AtlTextArea.
 */
export interface AtlTextAreaProps
	extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "children"> {
	/**
	 * Marks the textarea as invalid (`aria-invalid="true"`).
	 * @default false
	 */
	invalid?: boolean;
	/**
	 * Visual validation status. Prefer `invalid` for error state; `"success"` remains supported.
	 * @default "default"
	 */
	status?: TextAreaStatus;
	/**
	 * Whether the user can resize the textarea.
	 * @default true
	 */
	resizable?: boolean;
	/**
	 * CSS resize direction when `resizable` is `true` and `autosize` is `false`.
	 * @default "both"
	 */
	resize?: TextAreaResize;
	/**
	 * Optional max-width in pixels.
	 */
	width?: number;
	/**
	 * Fixed height in pixels when `useRowsHeight` is `false` and `autosize` is `false`.
	 * @default 208
	 */
	height?: number;
	/**
	 * Automatically grows the textarea height to fit its content.
	 * @default false
	 */
	autosize?: boolean;
	/**
	 * When `true`, uses `rows` for initial height; when `false`, uses `height` in pixels.
	 * @default true
	 */
	useRowsHeight?: boolean;
	/**
	 * Maximum character count. Sets `maxLength` and displays a live character counter.
	 */
	maxCount?: number;
}

/**
 * Multiline text box (`AtlTextArea`).
 *
 * Renders only the box (and the optional character counter). Label,
 * description and validation messages come from `AtlField`: inside one, the
 * textarea takes its `id`, `aria-describedby`, `disabled`, `required` and
 * error state. Standalone, give it an accessible name with `aria-label` or
 * `aria-labelledby`.
 *
 * Native validation: constraints such as `required`, `minLength` and
 * `maxLength` are checked by the browser. After the user leaves the field (or
 * a form submit fails), an invalid value shows the error state and, inside
 * `AtlField`, the browser's `validationMessage` as the field error (the
 * native bubble is then suppressed). An explicit `invalid` or field `status`
 * still wins.
 */
export const AtlTextArea = forwardRef<HTMLTextAreaElement, AtlTextAreaProps>(
	function AtlTextArea(
		{
			id,
			value,
			defaultValue,
			disabled: disabledProp = false,
			required: requiredProp,
			readOnly = false,
			invalid = false,
			status = "default",
			resizable = true,
			resize = "both",
			rows = 3,
			width,
			height = 208,
			autosize = false,
			useRowsHeight = true,
			maxCount,
			maxLength,
			className = "",
			style,
			onChange,
			onBlur,
			onInvalid,
			"aria-describedby": ariaDescribedBy,
			...restProps
		},
		forwardedRef,
	) {
		const field = useAtlField();
		const fallbackId = useId();
		const textareaId = id || field?.fieldId || fallbackId;
		const disabled = disabledProp || Boolean(field?.disabled);
		const required = requiredProp ?? (field?.required || undefined);
		const innerRef = useRef<HTMLTextAreaElement | null>(null);

		const isControlled = value !== undefined;
		const [internalValue, setInternalValue] = useState<string>(
			defaultValue !== undefined ? String(defaultValue) : "",
		);
		const currentValue = isControlled ? String(value ?? "") : internalValue;

		const native = useNativeValidation<HTMLTextAreaElement>({ onBlur, onInvalid });

		const resolvedStatus: TextAreaStatus =
			invalid || native.nativeInvalid || field?.status === "error" ? "error" : status;
		const isSuccess = resolvedStatus === "success";
		const isError = resolvedStatus === "error";

		const currentLength = currentValue.length;
		const isAtLimit = maxCount !== undefined && currentLength >= maxCount;
		const counterId =
			maxCount !== undefined ? `${textareaId}-counter` : undefined;

		const describedBy =
			[ariaDescribedBy, field?.describedBy, counterId]
				.filter(Boolean)
				.join(" ") || undefined;

		function setRefs(node: HTMLTextAreaElement | null) {
			innerRef.current = node;
			if (typeof forwardedRef === "function") {
				forwardedRef(node);
			} else if (forwardedRef) {
				forwardedRef.current = node;
			}
		}

		useEffect(() => {
			const el = innerRef.current;
			if (!el || !autosize) return;
			el.style.height = "auto";
			el.style.height = `${el.scrollHeight}px`;
		}, [autosize, currentValue]);

		function handleChange(event: React.ChangeEvent<HTMLTextAreaElement>) {
			if (!isControlled) {
				setInternalValue(event.currentTarget.value);
			}
			native.revalidate(event.currentTarget);
			onChange?.(event);
		}

		const rootClass = [
			"atl-textarea",
			isSuccess && "success",
			isError && "error",
			className,
		]
			.filter(Boolean)
			.join(" ");

		const inputClass = [
			"input",
			isSuccess && "success",
			isError && "error",
			autosize && "autosize",
		]
			.filter(Boolean)
			.join(" ");

		const inlineStyle: React.CSSProperties = {
			resize: autosize ? "vertical" : resizable ? resize : "none",
			...(width ? { maxWidth: `${width}px` } : {}),
			minHeight: "calc(3 * 1.5em + 16px)",
			...(!useRowsHeight && !autosize ? { height: `${height}px` } : {}),
			...style,
		};

		return (
			<div className={rootClass}>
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

				<textarea
					ref={setRefs}
					id={textareaId}
					className={inputClass}
					value={currentValue}
					rows={rows}
					disabled={disabled}
					required={required}
					readOnly={readOnly}
					maxLength={maxCount ?? maxLength}
					aria-invalid={isError || undefined}
					aria-describedby={describedBy}
					onChange={handleChange}
					onBlur={native.onBlur}
					onInvalid={native.onInvalid}
					style={inlineStyle}
					{...restProps}
				/>
			</div>
		);
	},
);
