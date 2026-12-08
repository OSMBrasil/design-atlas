import React, { forwardRef } from "react";
import type { IconDefinition } from "@design-atlas/ms-icons";
import { AtlIcon } from "../Icon";
import { useAtlLocale } from "../LocaleProvider";
import "./AtlLabel.css";

/**
 * Props for AtlLabel.
 */
export interface AtlLabelProps
	extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
	/**
	 * ID of the associated form control (`htmlFor` on `<label>`).
	 */
	htmlFor?: string;
	/**
	 * Alias for `htmlFor` (ID of the associated form control).
	 */
	inputId?: string;
	/**
	 * ID applied to the helper description element for `aria-describedby`.
	 */
	descriptionId?: string;
	/**
	 * Visible label text (overridden by `children` when provided).
	 */
	label?: React.ReactNode;
	/**
	 * Optional leading icon definition or name from `@design-atlas/ms-icons`.
	 * @default null
	 */
	icon?: IconDefinition | string | null;
	/**
	 * Appends an optional indicator next to the label text.
	 * @default false
	 */
	optional?: boolean;
	/**
	 * Custom optional indicator text.
	 * @default "(optional)"
	 */
	optionalText?: string;
	/**
	 * Visually hides the label while keeping it accessible to screen readers (`.sr-only`).
	 * @default false
	 */
	visuallyHidden?: boolean;
	/**
	 * Renders a semantic `<legend>` instead of `<div><label>` for `<fieldset>` usage.
	 * @default false
	 */
	isLegend?: boolean;
	/**
	 * Applies disabled visual styling to the label.
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Optional helper description rendered below the label text.
	 */
	description?: React.ReactNode;
	/**
	 * Custom rich label content (takes precedence over `label`).
	 */
	children?: React.ReactNode;
}

/**
 * Accessible form label or fieldset legend (`AtlLabel`).
 */
export const AtlLabel = forwardRef<
	HTMLDivElement | HTMLLegendElement,
	AtlLabelProps
>(function AtlLabel(
	{
		id,
		htmlFor,
		inputId,
		descriptionId,
		label,
		icon = null,
		optional = false,
		optionalText,
		visuallyHidden = false,
		isLegend = false,
		disabled = false,
		description,
		className = "",
		children,
		...restProps
	},
	ref,
) {
	const { messages } = useAtlLocale();
	const resolvedOptionalText = optionalText ?? messages.label.optional;
	const resolvedFor = htmlFor || inputId || id || undefined;
	const hasDescription =
		description !== undefined && description !== null && description !== "";
	const rootClass = [
		"atl-label",
		disabled && "disabled",
		visuallyHidden && "sr-only",
		className,
	]
		.filter(Boolean)
		.join(" ");

	const labelContent = (
		<>
			{icon && (
				<span className="icon" aria-hidden="true">
					<AtlIcon icon={icon} size="1rem" />
				</span>
			)}
			{children ?? label}
			{optional && <span className="optional">{resolvedOptionalText}</span>}
		</>
	);

	if (isLegend) {
		return (
			<legend
				ref={ref as React.Ref<HTMLLegendElement>}
				{...restProps}
				className={rootClass}
			>
				<span className="text">{labelContent}</span>
				{hasDescription && (
					<span id={descriptionId || undefined} className="description">
						{description}
					</span>
				)}
			</legend>
		);
	}

	return (
		<div
			ref={ref as React.Ref<HTMLDivElement>}
			{...restProps}
			className={rootClass}
		>
			<label className="text" htmlFor={resolvedFor}>
				{labelContent}
			</label>
			{hasDescription && (
				<div id={descriptionId || undefined} className="description">
					{description}
				</div>
			)}
		</div>
	);
});
