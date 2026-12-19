import React, { forwardRef, useState } from "react";
import { Avatar } from "radix-ui";
import { AtlIcon } from "../Icon";
import "./AtlAvatar.css";

export type AtlAvatarSize = "xs" | "sm" | "md" | "lg";

/**
 * Props for AtlAvatar.
 */
export interface AtlAvatarProps
	extends React.HTMLAttributes<HTMLSpanElement> {
	/**
	 * Image URL. When it fails to load (or is missing), the fallback is shown.
	 */
	src?: string;
	/**
	 * Accessible name of the person or entity (used as image `alt` and to derive initials).
	 */
	name?: string;
	/**
	 * Custom fallback content. Overrides the initials derived from `name`;
	 * with neither, a person icon is shown.
	 */
	fallback?: React.ReactNode;
	/**
	 * Avatar size: `"xs"` (20px), `"sm"` (32px), `"md"` (40px) or `"lg"` (64px).
	 * @default "sm"
	 */
	size?: AtlAvatarSize;
	/**
	 * Delay in milliseconds before rendering the fallback, avoiding a flash while the image loads.
	 * @default 0
	 */
	fallbackDelayMs?: number;
	/**
	 * Callback invoked when the image loading status changes.
	 */
	onLoadingStatusChange?: (
		status: "idle" | "loading" | "loaded" | "error",
	) => void;
}

/**
 * Returns up to two uppercase initials from a name.
 */
export function getAvatarInitials(name?: string): string {
	if (!name) return "";
	const parts = name.trim().split(/\s+/).filter(Boolean);
	if (parts.length === 0) return "";
	const first = parts[0][0] ?? "";
	const last = parts.length > 1 ? (parts[parts.length - 1][0] ?? "") : "";
	return (first + last).toUpperCase();
}

/**
 * User avatar (`AtlAvatar`) with a photo, initials or a person icon, built on `radix-ui` `Avatar`.
 */
export const AtlAvatar = forwardRef<HTMLSpanElement, AtlAvatarProps>(
	function AtlAvatar(
		{
			src,
			name,
			fallback,
			size = "sm",
			fallbackDelayMs,
			onLoadingStatusChange,
			className = "",
			...restProps
		},
		ref,
	) {
		const [status, setStatus] = useState("idle");
		const loaded = Boolean(src) && status === "loaded";
		const label = restProps["aria-label"] ?? name;

		const rootClass = ["atl-avatar", size, className]
			.filter(Boolean)
			.join(" ");
		const initials = getAvatarInitials(name);
		const fallbackContent =
			fallback ??
			(initials || <AtlIcon icon="person-fill" size="125%" className="person" />);

		return (
			<Avatar.Root
				ref={ref}
				{...restProps}
				className={rootClass}
				role={!loaded && label ? "img" : restProps.role}
				aria-label={loaded ? undefined : label}
			>
				{src ? (
					<Avatar.Image
						className="image"
						src={src}
						alt={label ?? ""}
						onLoadingStatusChange={(next) => {
							setStatus(next);
							onLoadingStatusChange?.(next);
						}}
					/>
				) : null}
				<Avatar.Fallback
					className="fallback"
					delayMs={fallbackDelayMs}
					aria-hidden={label ? true : undefined}
				>
					{fallbackContent}
				</Avatar.Fallback>
			</Avatar.Root>
		);
	},
);
