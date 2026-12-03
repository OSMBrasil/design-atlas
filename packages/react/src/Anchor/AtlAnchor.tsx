import React, { forwardRef } from "react";
import "./AtlAnchor.css";

export type AnchorLevel = 1 | 2 | 3;

/**
 * Props for AtlAnchor.
 */
export interface AtlAnchorProps
	extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
	/**
	 * Optional heading displayed at the top of the anchor list (`level=0` Title).
	 */
	title?: React.ReactNode;
	/**
	 * Accessible label for the `<nav>` landmark.
	 * @default "On this page"
	 */
	"aria-label"?: string;
}

/**
 * In-page table of contents / anchor navigation (`AtlAnchor`).
 */
export const AtlAnchor = forwardRef<HTMLElement, AtlAnchorProps>(
	function AtlAnchor(
		{
			title,
			"aria-label": ariaLabel = "On this page",
			className = "",
			children,
			...restProps
		},
		ref,
	) {
		const hasTitle = title !== undefined && title !== null && title !== "";

		return (
			<nav
				ref={ref}
				aria-label={ariaLabel}
				{...restProps}
				className={`atl-anchor ${className}`.trim()}
			>
				{hasTitle && <div className="title">{title}</div>}
				<ul className="list">{children}</ul>
			</nav>
		);
	},
);

/**
 * Props for AtlAnchorItem.
 */
export interface AtlAnchorItemProps {
	/**
	 * Target hash or URL (renders `<a>` when provided, `<button>` otherwise).
	 */
	href?: string;
	/**
	 * Visual indentation level (`1`, `2`, or `3`).
	 * @default 1
	 */
	level?: AnchorLevel;
	/**
	 * Marks this anchor item as currently active/selected.
	 * @default false
	 */
	active?: boolean;
	/**
	 * Click handler for the anchor item.
	 */
	onClick?: (
		event: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
	) => void;
	/**
	 * Additional CSS classes applied to the anchor link/button.
	 */
	className?: string;
	/**
	 * Anchor item label.
	 */
	children?: React.ReactNode;
}

/**
 * Individual navigation item inside `AtlAnchor`.
 */
export const AtlAnchorItem = forwardRef<
	HTMLAnchorElement | HTMLButtonElement,
	AtlAnchorItemProps
>(function AtlAnchorItem(
	{
		href,
		level = 1,
		active = false,
		onClick,
		className = "",
		children,
	},
	ref,
) {
	const itemClass = [
		"item",
		level === 2 && "level-2",
		level === 3 && "level-3",
		active && "active",
		className,
	]
		.filter(Boolean)
		.join(" ");

	return (
		<li>
			{href !== undefined ? (
				<a
					ref={ref as React.Ref<HTMLAnchorElement>}
					href={href}
					className={itemClass}
					aria-current={active ? "location" : undefined}
					onClick={onClick}
				>
					{children}
				</a>
			) : (
				<button
					ref={ref as React.Ref<HTMLButtonElement>}
					type="button"
					className={itemClass}
					aria-current={active ? "location" : undefined}
					onClick={onClick}
				>
					{children}
				</button>
			)}
		</li>
	);
});
