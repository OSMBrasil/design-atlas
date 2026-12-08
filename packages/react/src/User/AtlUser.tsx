import React, { forwardRef } from "react";
import { AtlAvatar, type AtlAvatarSize } from "../Avatar/AtlAvatar";
import "./AtlUser.css";

/**
 * Props for AtlUser.
 */
export interface AtlUserProps extends React.HTMLAttributes<HTMLSpanElement> {
	/**
	 * Display name shown as the title.
	 */
	name: string;
	/**
	 * Secondary line under the name (e.g. `@username` or an email).
	 */
	caption?: React.ReactNode;
	/**
	 * Avatar image URL. Without it the avatar shows the name's initials.
	 */
	src?: string;
	/**
	 * Avatar size.
	 * @default "md"
	 */
	size?: AtlAvatarSize;
}

/**
 * A person's avatar with their name and a caption (`AtlUser`).
 */
export const AtlUser = forwardRef<HTMLSpanElement, AtlUserProps>(
	function AtlUser(
		{ name, caption, src, size = "md", className = "", ...rest },
		ref,
	) {
		return (
			<span
				ref={ref}
				{...rest}
				className={["atl-user", className].filter(Boolean).join(" ")}
			>
				{/* The name is read from the text next to it, so the avatar is decorative. */}
				<AtlAvatar src={src} name={name} size={size} aria-hidden="true" />
				<span className="text">
					<span className="name">{name}</span>
					{caption && <span className="caption">{caption}</span>}
				</span>
			</span>
		);
	},
);
