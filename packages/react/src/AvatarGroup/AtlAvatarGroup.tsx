import React, { forwardRef } from "react";
import { AtlAvatar, type AtlAvatarSize } from "../Avatar/AtlAvatar";
import "./AtlAvatarGroup.css";

/**
 * Props for AtlAvatarGroup.
 */
export interface AtlAvatarGroupProps
	extends React.HTMLAttributes<HTMLDivElement> {
	/**
	 * Size applied to every avatar in the group.
	 * @default "md"
	 */
	size?: AtlAvatarSize;
	/**
	 * Maximum number of avatars shown. The rest collapse into a `+N` avatar.
	 */
	max?: number;
	/**
	 * Accessible label for the `+N` avatar. Receives the hidden count.
	 * @default (count) => `${count} more`
	 */
	overflowLabel?: (count: number) => string;
	/**
	 * `AtlAvatar` elements.
	 */
	children?: React.ReactNode;
}

type AvatarElement = React.ReactElement<{ size?: AtlAvatarSize }>;

/** Lists child elements, looking inside fragments. */
function flattenChildren(children: React.ReactNode): AvatarElement[] {
	return React.Children.toArray(children).flatMap((child) => {
		if (!React.isValidElement(child)) return [];
		if (child.type === React.Fragment) {
			return flattenChildren(
				(child.props as { children?: React.ReactNode }).children,
			);
		}
		return [child as AvatarElement];
	});
}

/**
 * Overlapping stack of `AtlAvatar`s (`AtlAvatarGroup`) with an optional
 * `+N` overflow avatar.
 */
export const AtlAvatarGroup = forwardRef<HTMLDivElement, AtlAvatarGroupProps>(
	function AtlAvatarGroup(
		{
			size = "md",
			max,
			overflowLabel = (count) => `${count} more`,
			className = "",
			children,
			...rest
		},
		ref,
	) {
		const avatars = flattenChildren(children);
		const limit =
			max !== undefined && max > 0 && avatars.length > max ? max : avatars.length;
		const hidden = avatars.length - limit;

		return (
			<div
				ref={ref}
				role="group"
				{...rest}
				className={["atl-avatar-group", size, className]
					.filter(Boolean)
					.join(" ")}
			>
				{avatars
					.slice(0, limit)
					.map((avatar) => React.cloneElement(avatar, { size }))}
				{hidden > 0 && (
					<AtlAvatar
						size={size}
						className="overflow"
						fallback={`+${hidden}`}
						role="img"
						aria-label={overflowLabel(hidden)}
					/>
				)}
			</div>
		);
	},
);
