import React, { createContext, forwardRef, useContext, useId } from "react";
import { Select } from "radix-ui";
import {
	checkCircleFill,
	keyboardArrowDown,
	type IconDefinition,
} from "@design-atlas/ms-icons";
import { AtlIcon } from "../Icon";
import { AtlLabel } from "../Label";
import { AtlMessage } from "../Message";
import "./AtlSelect.css";

const AtlSelectCheckContext = createContext(false);

export type SelectVariant = "default" | "active" | "icon";

export type SelectOption =
	| string
	| {
			value: string;
			label: string;
			disabled?: boolean;
	  };

// The scroll lock rewrites the body's margin and padding, so they are saved before the list opens.
function keepPageSpacing(open: boolean) {
	const { body } = document;
	for (const property of ["margin", "padding"] as const) {
		if (open) {
			body.style.setProperty(`--atl-page-${property}`, getComputedStyle(body)[property]);
		} else {
			body.style.removeProperty(`--atl-page-${property}`);
		}
	}
}

/**
 * Props for AtlSelect.
 */
export interface AtlSelectProps
	extends Omit<React.ComponentPropsWithoutRef<typeof Select.Root>, "children"> {
	/**
	 * Optional list of selectable options (strings or `{ value, label, disabled }` objects).
	 * Can be used instead of passing `AtlSelectItem` children.
	 */
	options?: SelectOption[];
	/**
	 * Element the option list is rendered into. Defaults to `document.body`.
	 * Pass the open `<dialog>` when the select lives in a modal dialog, so the
	 * list renders in the dialog's top layer instead of behind it.
	 */
	portalContainer?: HTMLElement | null;
	/**
	 * Placeholder text shown when no option is selected.
	 * @default "Select an option"
	 */
	placeholder?: string;
	/**
	 * Visual trigger variant.
	 * @default "default"
	 */
	variant?: SelectVariant;
	/**
	 * Optional leading icon name or definition from `@design-atlas/ms-icons`.
	 */
	icon?: IconDefinition | string | null;
	/**
	 * Shows a check icon on the picked option, like the radio items of `AtlMenu`,
	 * instead of highlighting it.
	 * @default false
	 */
	showCheck?: boolean;
	/**
	 * Custom id for the trigger button. Auto-generated when omitted.
	 */
	id?: string;
	/**
	 * Marks the select as having an error (`aria-invalid="true"`).
	 * @default false
	 */
	error?: boolean;
	/**
	 * Inline error message displayed below the select when `error` is true.
	 */
	errorText?: React.ReactNode;
	/**
	 * Standalone label text rendered via `AtlLabel`.
	 */
	label?: React.ReactNode;
	/**
	 * Marks the label as optional.
	 * @default false
	 */
	optional?: boolean;
	/**
	 * Custom optional suffix text forwarded to `AtlLabel`.
	 */
	optionalText?: string;
	/**
	 * Visually hides the label while keeping it accessible to screen readers.
	 * @default false
	 */
	visuallyHidden?: boolean;
	/**
	 * Renders the label as a `<legend>` element.
	 * @default false
	 */
	isLegend?: boolean;
	/**
	 * Helper description rendered below the label.
	 */
	description?: React.ReactNode;
	/**
	 * Additional CSS classes applied to the root wrapper element.
	 */
	className?: string;
	/**
	 * Accessible label for the trigger when no visible `label` is provided.
	 */
	"aria-label"?: string;
	/**
	 * Space-separated IDs of elements describing the trigger.
	 */
	"aria-describedby"?: string;
	/**
	 * Compositional `AtlSelectItem`, `AtlSelectGroup`, `AtlSelectSeparator` children.
	 */
	children?: React.ReactNode;
}

/**
 * Accessible select dropdown (`AtlSelect`), built on `radix-ui` `Select`.
 */
export const AtlSelect = forwardRef<HTMLButtonElement, AtlSelectProps>(
	function AtlSelect(
		{
			options,
			portalContainer,
			placeholder = "Select an option",
			variant = "default",
			showCheck = false,
			icon = null,
			id,
			error = false,
			errorText,
			label,
			optional = false,
			optionalText,
			visuallyHidden = false,
			isLegend = false,
			description,
			disabled = false,
			required = false,
			className = "",
			"aria-label": ariaLabel,
			"aria-describedby": ariaDescribedBy,
			children,
			...rootProps
		},
		ref,
	) {
		const fallbackId = useId();
		const resolvedId = id || fallbackId;

		const hasLabel = label !== undefined && label !== null && label !== "";
		const hasDescription =
			hasLabel &&
			description !== undefined &&
			description !== null &&
			description !== "";
		const descriptionId = hasDescription
			? `${resolvedId}-description`
			: undefined;

		const hasErrorText =
			error &&
			errorText !== undefined &&
			errorText !== null &&
			errorText !== "";
		const errorId = hasErrorText ? `${resolvedId}-error` : undefined;

		const describedBy =
			[ariaDescribedBy, descriptionId, errorId].filter(Boolean).join(" ") ||
			undefined;

		const triggerClass = [
			"trigger",
			variant === "active" && "active",
			error && "error",
		]
			.filter(Boolean)
			.join(" ");

		return (
			<div className={`atl-select ${className}`.trim()}>
				{hasLabel && (
					<AtlLabel
						htmlFor={resolvedId}
						descriptionId={descriptionId}
						label={label}
						optional={optional}
						optionalText={optionalText}
						visuallyHidden={visuallyHidden}
						isLegend={isLegend}
						disabled={disabled}
						description={description}
					/>
				)}

				<Select.Root
					disabled={disabled}
					required={required}
					{...rootProps}
					onOpenChange={(open) => {
						keepPageSpacing(open);
						rootProps.onOpenChange?.(open);
					}}
				>
					<Select.Trigger
						ref={ref}
						id={resolvedId}
						className={triggerClass}
						aria-label={ariaLabel}
						aria-invalid={error || undefined}
						aria-describedby={describedBy}
					>
						{icon && (
							<span className="icon" aria-hidden="true">
								<AtlIcon icon={icon} size="16px" />
							</span>
						)}
						<Select.Value placeholder={placeholder} />
						<Select.Icon className="arrow" aria-hidden="true">
							<AtlIcon icon={keyboardArrowDown} size="24px" />
						</Select.Icon>
					</Select.Trigger>

					<Select.Portal container={portalContainer ?? undefined}>
						<Select.Content
							className={["atl-select-content", showCheck && "with-check"]
								.filter(Boolean)
								.join(" ")}
							position="popper"
							sideOffset={4}
						>
							<AtlSelectCheckContext.Provider value={showCheck}>
							<Select.Viewport className="viewport">
								{children ??
									options?.map((opt) => {
										const itemValue =
											typeof opt === "string" ? opt : opt.value;
										const itemLabel =
											typeof opt === "string" ? opt : opt.label;
										const itemDisabled =
											typeof opt === "string" ? false : Boolean(opt.disabled);
										return (
											<AtlSelectItem
												key={itemValue}
												value={itemValue}
												disabled={itemDisabled}
											>
												{itemLabel}
											</AtlSelectItem>
										);
									})}
							</Select.Viewport>
							</AtlSelectCheckContext.Provider>
						</Select.Content>
					</Select.Portal>
				</Select.Root>

				{hasErrorText && (
					<div id={errorId} className="error">
						<AtlMessage inline kind="error">
							{errorText}
						</AtlMessage>
					</div>
				)}
			</div>
		);
	},
);

/**
 * Props for AtlSelectItem.
 */
export interface AtlSelectItemProps
	extends React.ComponentPropsWithoutRef<typeof Select.Item> {}

/**
 * Selectable option item inside `AtlSelect`.
 */
export const AtlSelectItem = forwardRef<HTMLDivElement, AtlSelectItemProps>(
	function AtlSelectItem({ className = "", children, ...restProps }, ref) {
		const showCheck = useContext(AtlSelectCheckContext);
		return (
			<Select.Item
				ref={ref}
				{...restProps}
				className={`item ${className}`.trim()}
			>
				<Select.ItemText>{children}</Select.ItemText>
				{showCheck && (
					<Select.ItemIndicator className="check">
						<AtlIcon icon={checkCircleFill} size="20px" />
					</Select.ItemIndicator>
				)}
			</Select.Item>
		);
	},
);

/**
 * Props for AtlSelectGroup.
 */
export interface AtlSelectGroupProps
	extends React.ComponentPropsWithoutRef<typeof Select.Group> {}

/**
 * Option group inside `AtlSelect`.
 */
export const AtlSelectGroup = forwardRef<HTMLDivElement, AtlSelectGroupProps>(
	function AtlSelectGroup(props, ref) {
		return <Select.Group ref={ref} {...props} />;
	},
);

/**
 * Props for AtlSelectLabel.
 */
export interface AtlSelectLabelProps
	extends React.ComponentPropsWithoutRef<typeof Select.Label> {}

/**
 * Group label inside `AtlSelectGroup`.
 */
export const AtlSelectLabel = forwardRef<HTMLDivElement, AtlSelectLabelProps>(
	function AtlSelectLabel({ className = "", ...restProps }, ref) {
		return (
			<Select.Label
				ref={ref}
				{...restProps}
				className={`group-label ${className}`.trim()}
			/>
		);
	},
);

/**
 * Props for AtlSelectSeparator.
 */
export interface AtlSelectSeparatorProps
	extends React.ComponentPropsWithoutRef<typeof Select.Separator> {}

/**
 * Visual separator between option groups inside `AtlSelect`.
 */
export const AtlSelectSeparator = forwardRef<
	HTMLDivElement,
	AtlSelectSeparatorProps
>(function AtlSelectSeparator({ className = "", ...restProps }, ref) {
	return (
		<Select.Separator
			ref={ref}
			{...restProps}
			className={`separator ${className}`.trim()}
		/>
	);
});
