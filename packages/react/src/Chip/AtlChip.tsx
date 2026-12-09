import React, { forwardRef, useEffect, useRef } from "react";
import { close as closeIcon, type IconDefinition } from "@design-atlas/ms-icons";
import { AtlIcon } from "../Icon";
import { useAtlLocale } from "../LocaleProvider";
import "./AtlChip.css";

export type AtlChipKind =
	| "default"
	| "selected"
	| "info"
	| "success"
	| "warning"
	| "error";

/**
 * Props for AtlChip.
 */
export interface AtlChipProps
	extends Omit<React.HTMLAttributes<HTMLElement>, "onClick"> {
	/**
	 * Visual semantic variant of the chip.
	 * @default "default"
	 */
	kind?: AtlChipKind;
	/**
	 * Marks the chip as selected (applies selected styling and `aria-pressed` when interactive).
	 * @default false
	 */
	selected?: boolean;
	/**
	 * Visible text label (overridden by `children` when provided).
	 */
	label?: React.ReactNode;
	/**
	 * Optional leading icon definition or name from `@design-atlas/ms-icons`.
	 */
	startIcon?: IconDefinition | string | null;
	/**
	 * Optional trailing icon definition or name from `@design-atlas/ms-icons`.
	 * Not allowed together with `removable` or `onRemove`: the remove button
	 * takes the trailing position, so `endIcon` is ignored (a warning is logged to the console).
	 */
	endIcon?: IconDefinition | string | null;
	/**
	 * Renders a trailing remove button (`cancel` icon) when true or when `onRemove` is provided.
	 * @default false
	 */
	removable?: boolean;
	/**
	 * Accessible label for the remove button; defaults to `AtlLocaleProvider` (`common.close`).
	 */
	removeText?: string;
	/**
	 * Disables pointer and keyboard interaction.
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Makes the chip interactive (renders as `<button type="button">` when not removable).
	 */
	onClick?: (event: React.MouseEvent<HTMLElement>) => void;
	/**
	 * Called when the trailing remove button is clicked.
	 */
	onRemove?: (event: React.MouseEvent<HTMLButtonElement>) => void;
	/**
	 * Custom chip label content.
	 */
	children?: React.ReactNode;
}

const semanticUtilityClasses: Partial<Record<AtlChipKind, string>> = {
	info: "bgn-info border-color-info color-info",
	success: "bgn-success border-color-success color-success",
	warning: "bgn-warning border-color-warning color-warning",
	error: "bgn-error border-color-error color-error",
};

/**
 * Compact chip / tag component (`AtlChip`).
 *
 * Matches Figma component set `atl-chip` (`952:3380`): `default`, `selected`,
 * `info`, `success`, `warning`, and `error` variants with optional leading/trailing
 * icons and removable action.
 */
export const AtlChip = forwardRef<HTMLElement, AtlChipProps>(function AtlChip(
	{
		kind = "default",
		selected = false,
		label,
		startIcon = null,
		endIcon = null,
		removable = false,
		removeText,
		disabled = false,
		className = "",
		onClick,
		onRemove,
		children,
		...restProps
	},
	ref,
) {
	const { messages } = useAtlLocale();
	const resolvedKind: AtlChipKind =
		selected && kind === "default" ? "selected" : kind;
	const showRemove = removable || Boolean(onRemove);
	const isInteractive = Boolean(onClick);
	const resolvedRemoveText = removeText ?? messages.common.close;
	const showEndIcon = Boolean(endIcon) && !showRemove;

	const warnedEndIcon = useRef(false);
	const endIconIgnored = Boolean(endIcon) && showRemove;
	useEffect(() => {
		if (endIconIgnored && !warnedEndIcon.current && typeof console !== "undefined") {
			warnedEndIcon.current = true;
			console.warn(
				"[Design Atlas] AtlChip: `endIcon` is ignored when the chip is removable. Use `startIcon` instead.",
			);
		}
	}, [endIconIgnored]);

	const rootClass = [
		"atl-chip",
		resolvedKind,
		semanticUtilityClasses[resolvedKind],
		isInteractive && "interactive",
		disabled && "disabled",
		className,
	]
		.filter(Boolean)
		.join(" ");

	const content = (
		<>
			{startIcon && (
				<span className="icon" aria-hidden="true">
					<AtlIcon icon={startIcon} size="16px" />
				</span>
			)}
			<span className="label">{children ?? label}</span>
			{showEndIcon && (
				<span className="icon" aria-hidden="true">
					<AtlIcon icon={endIcon} size="16px" />
				</span>
			)}
		</>
	);

	if (isInteractive && !showRemove) {
		return (
			<button
				ref={ref as React.Ref<HTMLButtonElement>}
				type="button"
				disabled={disabled}
				aria-pressed={selected || resolvedKind === "selected" ? true : undefined}
				{...(restProps as React.ButtonHTMLAttributes<HTMLButtonElement>)}
				className={rootClass}
				onClick={disabled ? undefined : onClick}
			>
				{content}
			</button>
		);
	}

	return (
		<span
			ref={ref as React.Ref<HTMLSpanElement>}
			{...(restProps as React.HTMLAttributes<HTMLSpanElement>)}
			className={rootClass}
			onClick={disabled ? undefined : onClick}
		>
			{content}
			{showRemove && (
				<button
					type="button"
					className="remove"
					disabled={disabled}
					aria-label={resolvedRemoveText}
					onClick={(event) => {
						event.stopPropagation();
						if (!disabled) {
							onRemove?.(event);
						}
					}}
				>
					<AtlIcon icon={closeIcon} size="12px" />
				</button>
			)}
		</span>
	);
});
