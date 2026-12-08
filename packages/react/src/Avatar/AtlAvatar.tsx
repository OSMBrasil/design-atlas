import React, { forwardRef } from "react";
import { Avatar } from "radix-ui";
import "./AtlAvatar.css";

export type AtlAvatarSize = "sm" | "md" | "lg";
export type AtlAvatarShape = "circle" | "square";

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
	 * Custom fallback content (overrides the initials derived from `name`).
	 */
	fallback?: React.ReactNode;
	/**
	 * Avatar size: `"sm"` (24px), `"md"` (40px) or `"lg"` (64px).
	 * @default "md"
	 */
	size?: AtlAvatarSize;
	/**
	 * Avatar shape.
	 * @default "circle"
	 */
	shape?: AtlAvatarShape;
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
 * User avatar (`AtlAvatar`) with image and fallback, built on `radix-ui` `Avatar`.
 */
export const AtlAvatar = forwardRef<HTMLSpanElement, AtlAvatarProps>(
	function AtlAvatar(
		{
			src,
			name,
			fallback,
			size = "md",
			shape = "circle",
			fallbackDelayMs,
			onLoadingStatusChange,
			className = "",
			...restProps
		},
		ref,
	) {
		const rootClass = ["atl-avatar", size, shape, "bgn-surface", className]
			.filter(Boolean)
			.join(" ");
		const fallbackContent = fallback ?? getAvatarInitials(name);

		return (
			<Avatar.Root
				ref={ref}
				{...restProps}
				className={rootClass}
				role={!src && name ? "img" : restProps.role}
				aria-label={!src && name ? name : restProps["aria-label"]}
			>
				{src ? (
					<Avatar.Image
						className="image"
						src={src}
						alt={name ?? ""}
						onLoadingStatusChange={onLoadingStatusChange}
					/>
				) : null}
				<Avatar.Fallback
					className="fallback color-subtle semibold"
					delayMs={fallbackDelayMs}
					aria-hidden={name ? true : undefined}
				>
					{fallbackContent}
				</Avatar.Fallback>
			</Avatar.Root>
		);
	},
);
