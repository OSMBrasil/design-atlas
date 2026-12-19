import React, { forwardRef, useId, useState } from "react";
import { Popover } from "radix-ui";
import {
	check as checkIcon,
	keyboardArrowDown,
	type IconDefinition,
} from "@design-atlas/ms-icons";
import { AtlChip } from "../Chip";
import { AtlCloseButton } from "../CloseButton";
import { useAtlField } from "../Field";
import { AtlIcon } from "../Icon";
import { AtlLabel } from "../Label";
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
	 * @default true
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
 * Multi-value select dropdown (`AtlMultiSelect`), built on `radix-ui` `Popover`.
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
			clearable = true,
			clearText,
			selectAll = true,
			selectAllText,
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
		const [open, setOpen] = useState(false);
		const [contentDir, setContentDir] = useState<string>();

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
		}

		const selectedOptions = selectedValues
			.map((val) => normalized.find((o) => o.value === val))
			.filter((o): o is MultiSelectOption => Boolean(o));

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
					selectedValues.map((val) => (
						<input
							key={val}
							type="hidden"
							name={name}
							form={form}
							value={val}
						/>
					))}

				<Popover.Root open={isDisabled ? false : open} onOpenChange={setOpen}>
					<Popover.Trigger asChild disabled={isDisabled}>
						<button
							ref={ref}
							id={resolvedId}
							type="button"
							role="combobox"
							aria-expanded={open}
							aria-haspopup="listbox"
							aria-required={isRequired || undefined}
							aria-invalid={isError || undefined}
							aria-describedby={describedBy}
							disabled={isDisabled}
							onClick={(event) =>
								setContentDir(getComputedStyle(event.currentTarget).direction)
							}
							className={["trigger", isError && "error"]
								.filter(Boolean)
								.join(" ")}
						>
							{icon && (
								<span className="icon" aria-hidden="true">
									<AtlIcon icon={icon} size="20px" />
								</span>
							)}

							<span className="values">
								{selectedOptions.length > 0 ? (
									selectedOptions.map((opt) => (
										<AtlChip
											key={opt.value}
											kind="selected"
											label={opt.label}
											removable={!isDisabled}
											disabled={isDisabled}
											onRemove={() => toggleOption(opt.value)}
										/>
									))
								) : (
									<span className="placeholder">{resolvedPlaceholder}</span>
								)}
							</span>

							{clearable && selectedOptions.length > 0 && !isDisabled && (
								<AtlCloseButton
									className="clear"
									closeText={resolvedClearText}
									onClick={handleClear}
								/>
							)}

							<span className="arrow" aria-hidden="true">
								<AtlIcon icon={keyboardArrowDown} size="20px" />
							</span>
						</button>
					</Popover.Trigger>

					<Popover.Portal>
						<Popover.Content
							className="atl-multiselect-content"
							// The portal does not inherit `dir`, and the page may set it without a provider.
							dir={contentDir}
							sideOffset={4}
							align="start"
						>
							<div
								role="listbox"
								aria-multiselectable="true"
								className="listbox"
							>
								{selectAll && enabledOptions.length > 0 && (
									<button
										type="button"
										role="option"
										aria-selected={allEnabledSelected}
										className={[
											"option",
											"select-all",
											allEnabledSelected && "selected",
										]
											.filter(Boolean)
											.join(" ")}
										onClick={toggleSelectAll}
									>
										<span className="check" aria-hidden="true">
											{allEnabledSelected && (
												<AtlIcon icon={checkIcon} size="16px" />
											)}
										</span>
										<span className="text">{resolvedSelectAllText}</span>
									</button>
								)}

								{normalized.map((opt) => {
									const isSelected = selectedValues.includes(opt.value);
									return (
										<button
											key={opt.value}
											type="button"
											role="option"
											aria-selected={isSelected}
											disabled={opt.disabled}
											className={[
												"option",
												isSelected && "selected",
												opt.disabled && "disabled",
											]
												.filter(Boolean)
												.join(" ")}
											onClick={() => !opt.disabled && toggleOption(opt.value)}
										>
											<span className="check" aria-hidden="true">
												{isSelected && (
													<AtlIcon icon={checkIcon} size="16px" />
												)}
											</span>
											<span className="text">{opt.label}</span>
										</button>
									);
								})}
							</div>
						</Popover.Content>
					</Popover.Portal>
				</Popover.Root>

				{hasErrorText && (
					<p id={errorId} className="error" role="alert">
						{errorText}
					</p>
				)}
			</div>
		);
	},
);
