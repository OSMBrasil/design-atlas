import React, { forwardRef, useId, useRef, useState } from "react";
import { Popover } from "radix-ui";
import { keyboardArrowDown, type IconDefinition } from "@design-atlas/ms-icons";
import { AtlCheckbox, type CheckedState } from "../Checkbox";
import { AtlCloseButton } from "../CloseButton";
import { useAtlField } from "../Field";
import { AtlIcon } from "../Icon";
import { AtlLabel } from "../Label";
import { AtlMessage } from "../Message";
import { useAtlLocale } from "../LocaleProvider";
import "./AtlMultiSelect.css";

export interface MultiSelectOption {
	value: string;
	label: string;
	disabled?: boolean;
}

/**
 * Props for AtlMultiSelect.
 */
export interface AtlMultiSelectProps
	extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
	/**
	 * List of selectable options (strings or `{ value, label, disabled }` objects).
	 * @default []
	 */
	options?: Array<string | MultiSelectOption>;
	/**
	 * Controlled array of selected option values.
	 */
	value?: string[];
	/**
	 * Initial selected option values when uncontrolled.
	 * @default []
	 */
	defaultValue?: string[];
	/**
	 * Callback invoked when the selected values change.
	 */
	onValueChange?: (value: string[]) => void;
	/**
	 * Disables the multi-select control.
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Marks the multi-select as required (`aria-required="true"`).
	 * @default false
	 */
	required?: boolean;
	/**
	 * Name attribute for native form submission (renders one hidden input per selected value).
	 */
	name?: string;
	/**
	 * Associates the hidden inputs with a `<form>` element by its `id`.
	 */
	form?: string;
	/**
	 * Marks the multi-select as having an error (`aria-invalid="true"`).
	 * @default false
	 */
	error?: boolean;
	/**
	 * Inline error message displayed below the multi-select when `error` is true (suppressed inside `AtlField`).
	 */
	errorText?: React.ReactNode;
	/**
	 * Placeholder text shown when no options are selected.
	 */
	placeholder?: string;
	/**
	 * Displays a clear-all button when one or more options are selected.
	 * @default false
	 */
	clearable?: boolean;
	/**
	 * Accessible label for the clear-all button.
	 */
	clearText?: string;
	/**
	 * Includes a "Select all" option at the top of the listbox.
	 * @default true
	 */
	selectAll?: boolean;
	/**
	 * Label for the "Select all" option.
	 */
	selectAllText?: string;
	/**
	 * Word shown in the trigger when every option is selected, as `All (8)`.
	 */
	allText?: string;
	/**
	 * Optional leading icon displayed in the trigger.
	 */
	icon?: IconDefinition | string | null;
	/**
	 * Standalone label text rendered via `AtlLabel` (suppressed inside `AtlField`).
	 */
	label?: React.ReactNode;
	/**
	 * Marks the standalone label as optional.
	 * @default false
	 */
	optional?: boolean;
	/**
	 * Custom optional indicator text forwarded to `AtlLabel`.
	 */
	optionalText?: string;
	/**
	 * Visually hides the standalone label while keeping it accessible to screen readers.
	 * @default false
	 */
	hideLabel?: boolean;
	/**
	 * Helper description rendered below the standalone label.
	 */
	description?: React.ReactNode;
}

function normalizeOptions(
	options: Array<string | MultiSelectOption>,
): MultiSelectOption[] {
	return options.map((opt) =>
		typeof opt === "string" ? { value: opt, label: opt } : opt,
	);
}

/**
 * Multi-value select (`AtlMultiSelect`): a trigger that summarizes the selection and a `radix-ui` `Popover` listing one `AtlCheckbox` per option, with an optional "Select all" checkbox.
 */
export const AtlMultiSelect = forwardRef<HTMLButtonElement, AtlMultiSelectProps>(
	function AtlMultiSelect(
		{
			options = [],
			value,
			defaultValue = [],
			onValueChange,
			disabled = false,
			required = false,
			name,
			form,
			error = false,
			errorText,
			placeholder,
			clearable = false,
			clearText,
			selectAll = true,
			selectAllText,
			allText,
			icon = null,
			id,
			label,
			optional = false,
			optionalText,
			hideLabel = false,
			description,
			className = "",
			"aria-describedby": ariaDescribedBy,
			...restProps
		},
		ref,
	) {
		const uid = useId();
		const { messages } = useAtlLocale();
		const fieldCtx = useAtlField();

		const inField = Boolean(fieldCtx && !fieldCtx.isFieldset);
		const resolvedId = id || (inField ? fieldCtx!.fieldId : `atl-multiselect-${uid}`);
		const isDisabled = disabled || Boolean(fieldCtx?.disabled);
		const isRequired = required || Boolean(fieldCtx?.required);
		const isError = !isDisabled && (error || fieldCtx?.status === "error");

		const normalized = normalizeOptions(options);
		const enabledOptions = normalized.filter((opt) => !opt.disabled);

		const isControlled = value !== undefined;
		const [internalValue, setInternalValue] = useState<string[]>(defaultValue);
		const selectedValues = isControlled ? value : internalValue;
		const [open, setOpenState] = useState(false);
		const triggerRef = useRef<HTMLButtonElement | null>(null);
		const setTriggerRef = (node: HTMLButtonElement | null) => {
			triggerRef.current = node;
			if (typeof ref === "function") ref(node);
			else if (ref) ref.current = node;
		};
		// Name the popup after the field label, not the trigger text, which
		// changes with the selection. Inside AtlField the label is rendered
		// by the field, so read it from the DOM when the popup opens.
		const [popupLabel, setPopupLabel] = useState<string | undefined>(
			typeof label === "string" ? label : undefined,
		);
		const setOpen = (next: boolean) => {
			if (next && triggerRef.current) {
				const labelEl = triggerRef.current.ownerDocument.querySelector(
					`label[for="${CSS.escape(resolvedId)}"]`,
				);
				const text = labelEl?.textContent?.trim();
				if (text) setPopupLabel(text);
			}
			setOpenState(next);
		};

		const resolvedPlaceholder = placeholder ?? messages.multiSelect.placeholder;
		const resolvedClearText = clearText ?? messages.multiSelect.clear;
		const resolvedSelectAllText = selectAllText ?? messages.multiSelect.selectAll;

		const hasStandaloneLabel = !inField && Boolean(label);
		const hasErrorText = !inField && isError && Boolean(errorText);
		const errorId = hasErrorText ? `${resolvedId}-error` : undefined;
		const describedBy =
			[ariaDescribedBy, inField ? fieldCtx?.describedBy : undefined, errorId]
				.filter(Boolean)
				.join(" ") || undefined;

		const allEnabledSelected =
			enabledOptions.length > 0 &&
			enabledOptions.every((opt) => selectedValues.includes(opt.value));

		function updateSelection(next: string[]) {
			if (isDisabled) return;
			if (!isControlled) {
				setInternalValue(next);
			}
			onValueChange?.(next);
		}

		function toggleOption(optionValue: string) {
			const next = selectedValues.includes(optionValue)
				? selectedValues.filter((v) => v !== optionValue)
				: [...selectedValues, optionValue];
			updateSelection(next);
		}

		function toggleSelectAll() {
			if (allEnabledSelected) {
				const enabledSet = new Set(enabledOptions.map((o) => o.value));
				updateSelection(selectedValues.filter((v) => !enabledSet.has(v)));
			} else {
				const merged = Array.from(
					new Set([...selectedValues, ...enabledOptions.map((o) => o.value)]),
				);
				updateSelection(merged);
			}
		}

		function handleClear(event: React.MouseEvent<HTMLButtonElement>) {
			event.stopPropagation();
			updateSelection([]);
			// The clear button unmounts, so keep focus on the trigger.
			triggerRef.current?.focus();
		}

		const selectedOptions = selectedValues
			.map((val) => normalized.find((o) => o.value === val))
			.filter((o): o is MultiSelectOption => Boolean(o));

		const someEnabledSelected = enabledOptions.some((opt) =>
			selectedValues.includes(opt.value),
		);
		const selectAllState: CheckedState = allEnabledSelected
			? true
			: someEnabledSelected
				? "indeterminate"
				: false;

		const resolvedAllText = allText ?? messages.multiSelect.all;
		const summary =
			selectedOptions.length === 0
				? null
				: allEnabledSelected
					? `${resolvedAllText} (${selectedOptions.length})`
					: selectedOptions.map((opt) => opt.label).join(", ");

		const showClear = clearable && selectedOptions.length > 0 && !isDisabled;
		const listId = `${resolvedId}-list`;

		return (
			<div
				{...restProps}
				className={["atl-multiselect", isDisabled && "disabled", className]
					.filter(Boolean)
					.join(" ")}
			>
				{hasStandaloneLabel && (
					<AtlLabel
						htmlFor={resolvedId}
						optional={optional}
						optionalText={optionalText}
						visuallyHidden={hideLabel}
						disabled={isDisabled}
						description={description}
					>
						{label}
					</AtlLabel>
				)}

				{name &&
					selectedOptions.map((opt) => (
						<input
							key={opt.value}
							type="hidden"
							name={name}
							form={form}
							value={opt.value}
						/>
					))}

				<Popover.Root open={isDisabled ? false : open} onOpenChange={setOpen}>
					<div className="control">
						<Popover.Trigger asChild disabled={isDisabled}>
							<button
								ref={setTriggerRef}
								id={resolvedId}
								type="button"
								aria-haspopup="dialog"
								aria-expanded={open}
								aria-required={isRequired || undefined}
								aria-invalid={isError || undefined}
								aria-describedby={describedBy}
								disabled={isDisabled}
								className={["trigger", isError && "error", showClear && "clearable"]
									.filter(Boolean)
									.join(" ")}
							>
								{icon && (
									<span className="icon" aria-hidden="true">
										<AtlIcon icon={icon} size="20px" />
									</span>
								)}

								<span
									className={summary ? "value" : "value placeholder"}
									title={summary ?? undefined}
								>
									{summary ?? resolvedPlaceholder}
								</span>

								<span className="arrow" aria-hidden="true">
									<AtlIcon icon={keyboardArrowDown} size="24px" />
								</span>
							</button>
						</Popover.Trigger>
						{showClear && (
							<AtlCloseButton
								className="clear"
								closeText={resolvedClearText}
								onClick={handleClear}
							/>
						)}
						{isRequired && !isDisabled && selectedOptions.length === 0 && (
							// Hidden inputs skip native validation, so an empty
							// required text input blocks submit and sends focus
							// back to the trigger.
							<input
								className="validation"
								tabIndex={-1}
								aria-hidden="true"
								required
								form={form}
								value=""
								onChange={() => {}}
								onFocus={() => triggerRef.current?.focus()}
							/>
						)}
					</div>

					<Popover.Portal>
						<Popover.Content
							className="atl-multiselect-content"
							sideOffset={4}
							align="start"
							aria-label={popupLabel}
						>
							<div id={listId} role="group" aria-label={popupLabel} className="list">
								{selectAll && enabledOptions.length > 0 && (
									<AtlCheckbox
										className="item select-all"
										checked={selectAllState}
										onCheckedChange={toggleSelectAll}
										label={resolvedSelectAllText}
									/>
								)}

								{normalized.map((opt) => (
									<AtlCheckbox
										key={opt.value}
										className="item"
										value={opt.value}
										checked={selectedValues.includes(opt.value)}
										disabled={opt.disabled}
										onCheckedChange={() => toggleOption(opt.value)}
										label={opt.label}
									/>
								))}
							</div>
						</Popover.Content>
					</Popover.Portal>
				</Popover.Root>

				{hasErrorText && (
					<div id={errorId} className="message">
						<AtlMessage inline kind="error">
							{errorText}
						</AtlMessage>
					</div>
				)}
			</div>
		);
	},
);
