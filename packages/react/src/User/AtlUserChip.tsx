import React, { forwardRef } from "react";
import { AtlAvatar } from "../Avatar/AtlAvatar";
import "./AtlUserChip.css";

/**
 * Props for AtlUserChip.
 */
export interface AtlUserChipProps
	extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
	/** Name shown in the pill. */
	name: string;
	/** Avatar image URL. Without it the avatar shows the name's initials. */
	src?: string;
}

/**
 * A person as a small pill with their avatar and name (`AtlUserChip`).
 * With `href` it is a link to their profile.
 */
export const AtlUserChip = forwardRef<HTMLAnchorElement, AtlUserChipProps>(
	function AtlUserChip({ name, src, href, className = "", ...rest }, ref) {
		const Tag = href ? "a" : "span";
		return (
			<Tag
				ref={ref as React.Ref<HTMLAnchorElement>}
				{...rest}
				href={href}
				className={["atl-user-chip", className].filter(Boolean).join(" ")}
			>
				<AtlAvatar src={src} name={name} size="xs" aria-hidden="true" />
				<span className="name">{name}</span>
			</Tag>
		);
	},
);
