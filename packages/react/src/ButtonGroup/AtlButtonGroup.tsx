import React, { forwardRef } from "react";
import { AtlButtonSizeContext, type AtlButtonSize } from "../Button/AtlButton";
import "./AtlButtonGroup.css";

/**
 * Props for AtlButtonGroup.
 */
export interface AtlButtonGroupProps
	extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * Size applied to every `AtlButton` inside the group (a button's own
	 * `size` still wins).
	 */
	size?: AtlButtonSize;
	/**
	 * Joins the buttons edge to edge, sharing borders.
	 * @default false
	 */
	attached?: boolean;
	/**
	 * Accessible name for the group.
	 */
	ariaLabel?: string;
	children?: React.ReactNode;
}

/**
 * Groups related `AtlButton` actions side by side (`AtlButtonGroup`).
 */
export const AtlButtonGroup = forwardRef<HTMLDivElement, AtlButtonGroupProps>(
	function AtlButtonGroup(
		{ size, attached = false, ariaLabel, className = "", children, ...rest },
		ref,
	) {
		const classes = ["atl-button-group", attached && "attached", className]
			.filter(Boolean)
			.join(" ");

		return (
			<div
				ref={ref}
				role="group"
				aria-label={ariaLabel}
				{...rest}
				className={classes}
			>
				<AtlButtonSizeContext.Provider value={size}>
					{children}
				</AtlButtonSizeContext.Provider>
			</div>
		);
	},
);
