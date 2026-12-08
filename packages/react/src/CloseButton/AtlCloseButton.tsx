import React, { forwardRef } from "react";
import { close as closeIcon } from "@design-atlas/ms-icons";
import { AtlIcon } from "../Icon";
import { useAtlLocale } from "../LocaleProvider";
import { AtlTooltip } from "../Tooltip";
import "./AtlCloseButton.css";

/**
 * Props for AtlCloseButton.
 */
export interface AtlCloseButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	/**
	 * Accessible `aria-label` and tooltip text.
	 * @default "Close"
	 */
	closeText?: string;
	/**
	 * Accessible label override.
	 * @deprecated Use `closeText` instead.
	 */
	label?: string;
	/**
	 * Delay in milliseconds before showing the tooltip on pointer hover.
	 * @default 1400
	 */
	enterDelayMs?: number;
}

/**
 * Reusable circular icon-only close button (`AtlCloseButton`).
 *
 * Matches Figma node `904:11139` (`24px` circle, `20px` close icon, subtle
 * circular hover highlight, and WCAG AA focus ring).
 */
export const AtlCloseButton = forwardRef<HTMLButtonElement, AtlCloseButtonProps>(
	function AtlCloseButton(
		{
			closeText = "",
			label = "",
			disabled = false,
			enterDelayMs = 1400,
			className = "",
			"aria-label": ariaLabel,
			type = "button",
			...restProps
		},
		ref,
	) {
		const { messages } = useAtlLocale();
		const resolvedLabel =
			closeText ||
			label ||
			ariaLabel ||
			messages.common.close ||
			messages.alert.dismiss;
		const resolvedClass = [
			"atl-close-button",
			disabled && "disabled",
			className,
		]
			.filter(Boolean)
			.join(" ");

		return (
			<AtlTooltip
				text={resolvedLabel}
				direction="top"
				enterDelayMs={enterDelayMs}
				disabled={disabled}
				tabIndex={-1}
			>
				<button
					ref={ref}
					type={type}
					{...restProps}
					className={resolvedClass}
					aria-label={resolvedLabel}
					disabled={disabled}
				>
					<AtlIcon icon={closeIcon} size="20px" />
				</button>
			</AtlTooltip>
		);
	},
);
