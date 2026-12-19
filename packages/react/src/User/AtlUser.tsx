import React, { forwardRef } from "react";
import { AtlAvatar } from "../Avatar/AtlAvatar";
import "./AtlUser.css";

export type AtlUserSize = "sm" | "md" | "lg";

const AVATAR_SIZE = { sm: "xs", md: "md", lg: "lg" } as const;

/**
 * One count shown under the name on `lg` users (e.g. 42 Edits).
 */
export interface AtlUserStat {
	value: React.ReactNode;
	label: string;
}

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
	 * Not shown at `sm`.
	 */
	caption?: React.ReactNode;
	/**
	 * Avatar image URL. Without it the avatar shows the name's initials.
	 */
	src?: string;
	/**
	 * Size of the avatar and text: `sm` (name only, 12px), `md` (16px name
	 * and caption) or `lg` (24px name, caption and `stats`).
	 * @default "md"
	 */
	size?: AtlUserSize;
	/**
	 * Counts shown under the caption at `lg` (e.g. edits, followers).
	 */
	stats?: AtlUserStat[];
}

/**
 * A person's avatar with their name and a caption (`AtlUser`).
 */
export const AtlUser = forwardRef<HTMLSpanElement, AtlUserProps>(
	function AtlUser(
		{ name, caption, src, size = "md", stats, className = "", ...rest },
		ref,
	) {
		return (
			<span
				ref={ref}
				{...rest}
				className={["atl-user", size, className].filter(Boolean).join(" ")}
			>
				{/* The name is read from the text next to it, so the avatar is decorative. */}
				<AtlAvatar src={src} name={name} size={AVATAR_SIZE[size]} aria-hidden="true" />
				<span className="text">
					<span className="name">{name}</span>
					{caption && size !== "sm" && (
						<span className="caption">{caption}</span>
					)}
					{stats && stats.length > 0 && size === "lg" && (
						<span className="stats">
							{stats.map((stat) => (
								<span key={stat.label} className="stat">
									<span className="count">{stat.value}</span>
									<span className="stat-name">{stat.label}</span>
								</span>
							))}
						</span>
					)}
				</span>
			</span>
		);
	},
);
