import React, {
	createContext,
	forwardRef,
	useContext,
	useId,
	useState,
} from "react";
import type { IconDefinition } from "@design-atlas/ms-icons";
import { AtlLabel } from "../Label";
import { AtlMessage } from "../Message";
import "./AtlField.css";

export type AtlFieldStatus = "default" | "error" | "warning" | "success";

export interface AtlFieldContextValue {
	fieldId: string;
	describedBy?: string;
	disabled: boolean;
	required: boolean;
	status: AtlFieldStatus;
	isFieldset: boolean;
	/**
	 * Lets the control report the browser's native validation message
	 * (`validationMessage`), or `null` when the value is valid again.
	 */
	setNativeError?: (message: string | null) => void;
}

export const AtlFieldContext = createContext<AtlFieldContextValue | null>(null);

/**
 * Reads the nearest `AtlField` context, or `null` when outside a field.
 */
export function useAtlField(): AtlFieldContextValue | null {
	return useContext(AtlFieldContext);
}

/**
 * Props for AtlField.
 */
export interface AtlFieldProps
	extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
	/**
	 * Base ID for the field and its associated control; auto-generated when omitted.
	 */
	id?: string;
	/**
	 * Visible label or legend text for the field.
	 */
	label?: React.ReactNode;
	/**
	 * Optional leading icon passed to `<AtlLabel>`.
	 * @default null
	 */
	labelIcon?: IconDefinition | string | null;
	/**
	 * Plain-text description below the label (overridden by `description`).
	 */
	labelDescription?: React.ReactNode;
	/**
	 * Helper description rendered below the label.
	 */
	description?: React.ReactNode;
	/**
	 * Displays the optional indicator next to the label.
	 * @default false
	 */
	optional?: boolean;
	/**
	 * Custom optional indicator text.
	 */
	optionalText?: string;
	/**
	 * Visually hides the label while preserving screen-reader access.
	 * @default false
	 */
	hideLabel?: boolean;
	/**
	 * Renders a `<fieldset>` with `<legend>` instead of `<div>` + `<label>`.
	 * @default false
	 */
	isFieldset?: boolean;
	/**
	 * Disables the field and propagates disabled state to descendant controls.
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Marks the field as required and propagates required state via context.
	 * @default false
	 */
	required?: boolean;
	/**
	 * Validation status of the field; `"error"` propagates invalid state to controls.
	 * @default "default"
	 */
	status?: AtlFieldStatus;
	/**
	 * Map of inline validation message content keyed by status (`error`, `warning`, `success`).
	 */
	messages?: Partial<Record<"error" | "warning" | "success", React.ReactNode>>;
	/**
	 * Supplementary help text displayed below the form control.
	 */
	helpText?: React.ReactNode;
	/**
	 * Custom validation content rendered when `status === "error"`.
	 */
	error?: React.ReactNode;
	/**
	 * Custom validation content rendered when `status === "warning"`.
	 */
	warning?: React.ReactNode;
	/**
	 * Custom validation content rendered when `status === "success"`.
	 */
	success?: React.ReactNode;
	/**
	 * Form control content (or render function receiving field context).
	 */
	children?:
		| React.ReactNode
		| ((context: AtlFieldContextValue) => React.ReactNode);
}

/**
 * Form field wrapper (`AtlField`).
 *
 * Wraps any form control with an accessible label or legend, optional
 * description, help text, and an inline validation message.
 */
export const AtlField = forwardRef<
	HTMLDivElement | HTMLFieldSetElement,
	AtlFieldProps
>(function AtlField(
	{
		id,
		label,
		labelIcon = null,
		labelDescription,
		description,
		optional = false,
		optionalText,
		hideLabel = false,
		isFieldset = false,
		disabled = false,
		required = false,
		status = "default",
		messages = {},
		helpText,
		error,
		warning,
		success,
		className = "",
		children,
		...restProps
	},
	ref,
) {
	const uid = useId();
	const parentField = useContext(AtlFieldContext);
	const resolvedId = id || `atl-field-${uid}`;
	const resolvedDisabled = disabled || Boolean(parentField?.disabled);
	// Native validation message reported by the control (e.g. AtlTextArea).
	const [nativeError, setNativeError] = useState<string | null>(null);
	const explicitStatus: AtlFieldStatus =
		status === "error" || status === "warning" || status === "success"
			? status
			: "default";
	// An explicit status wins; otherwise a native error turns the field to "error".
	const resolvedStatus: AtlFieldStatus =
		explicitStatus === "default" && nativeError ? "error" : explicitStatus;
	const isNested = Boolean(parentField);

	const hasLabel = label !== undefined && label !== null && label !== "";
	const resolvedDescription = description ?? labelDescription;
	const hasDescription =
		resolvedDescription !== undefined &&
		resolvedDescription !== null &&
		resolvedDescription !== "";
	const descriptionId =
		hasLabel && hasDescription ? `${resolvedId}-description` : undefined;

	const hasHelpText =
		helpText !== undefined && helpText !== null && helpText !== "";
	const helpTextId = hasHelpText ? `${resolvedId}-help-text` : undefined;

	const statusContent =
		resolvedStatus === "error"
			? error ?? messages.error ?? nativeError ?? undefined
			: resolvedStatus === "warning"
				? warning ?? messages.warning
				: resolvedStatus === "success"
					? success ?? messages.success
					: undefined;
	const hasMessage =
		resolvedStatus !== "default" &&
		statusContent !== undefined &&
		statusContent !== null &&
		statusContent !== "";
	const messageId = hasMessage ? `${resolvedId}-message` : undefined;

	const describedBy =
		[descriptionId, helpTextId, messageId].filter(Boolean).join(" ") ||
		undefined;

	const contextValue: AtlFieldContextValue = {
		fieldId: resolvedId,
		describedBy,
		disabled: resolvedDisabled,
		required,
		status: resolvedStatus,
		isFieldset,
		setNativeError,
	};

	const rootClass = [
		isFieldset ? "atl-fieldset" : "atl-field",
		isNested && "nested",
		resolvedDisabled && "disabled",
		className,
	]
		.filter(Boolean)
		.join(" ");

	const renderedChildren =
		typeof children === "function" ? children(contextValue) : children;

	const content = (
		<>
			{hasLabel && (
				<AtlLabel
					inputId={resolvedId}
					descriptionId={descriptionId}
					icon={labelIcon}
					optional={optional}
					optionalText={optionalText}
					isLegend={isFieldset}
					disabled={resolvedDisabled}
					visuallyHidden={hideLabel}
					description={resolvedDescription}
				>
					{label}
				</AtlLabel>
			)}

			<div className="control">{renderedChildren}</div>

			{hasHelpText && (
				<div id={helpTextId} className="help-text body-sm color-base">
					{helpText}
				</div>
			)}

			{hasMessage && (
				<div id={messageId} className="validation-message">
					<AtlMessage inline kind={resolvedStatus}>
						{statusContent}
					</AtlMessage>
				</div>
			)}
		</>
	);

	return (
		<AtlFieldContext.Provider value={contextValue}>
			{isFieldset ? (
				<fieldset
					ref={ref as React.Ref<HTMLFieldSetElement>}
					{...(restProps as React.FieldsetHTMLAttributes<HTMLFieldSetElement>)}
					className={rootClass}
					disabled={resolvedDisabled}
					aria-describedby={describedBy}
				>
					{content}
				</fieldset>
			) : (
				<div
					ref={ref as React.Ref<HTMLDivElement>}
					{...(restProps as React.HTMLAttributes<HTMLDivElement>)}
					className={rootClass}
				>
					{content}
				</div>
			)}
		</AtlFieldContext.Provider>
	);
});
