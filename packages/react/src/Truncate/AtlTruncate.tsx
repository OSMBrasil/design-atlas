import React, {
	forwardRef,
	useCallback,
	useEffect,
	useRef,
	useState,
} from "react";
import { AtlButton } from "../Button";
import { AtlTooltip, type TooltipDirection } from "../Tooltip";
import "./AtlTruncate.css";

export type TruncateClamp = "end" | "front";
export type TruncateReveal = "none" | "tooltip" | "expand";

/**
 * Props for AtlTruncate.
 */
export interface AtlTruncateProps extends React.HTMLAttributes<HTMLElement> {
	/**
	 * Side where text is clipped with an ellipsis (`"front"` is single-line only).
	 * @default "end"
	 */
	clamp?: TruncateClamp;
	/**
	 * Maximum number of visible lines before clipping.
	 * @default 1
	 */
	lines?: number;
	/**
	 * HTML tag used for the root wrapper element.
	 * @default "p"
	 */
	tag?: keyof React.JSX.IntrinsicElements;
	/**
	 * Strategy for revealing clipped text (`"none"`, `"tooltip"`, or `"expand"`).
	 * @default "none"
	 */
	reveal?: TruncateReveal;
	/**
	 * Controlled expanded state when `reveal="expand"`.
	 */
	expanded?: boolean;
	/**
	 * Initial expanded state when uncontrolled.
	 * @default false
	 */
	defaultExpanded?: boolean;
	/**
	 * Callback invoked when the expanded state toggles.
	 */
	onExpandedChange?: (expanded: boolean) => void;
	/**
	 * Label for the expand toggle button.
	 * @default "Show more"
	 */
	expandText?: string;
	/**
	 * Label for the collapse toggle button.
	 * @default "Show less"
	 */
	collapseText?: string;
	/**
	 * Placement of the reveal tooltip when `reveal="tooltip"`.
	 * @default "top"
	 */
	tooltipAlign?: TooltipDirection;
	/**
	 * Text content to truncate.
	 */
	children?: React.ReactNode;
}

/**
 * Overflow text clipping (`AtlTruncate`).
 */
export const AtlTruncate = forwardRef<HTMLElement, AtlTruncateProps>(
	function AtlTruncate(
		{
			clamp = "end",
			lines = 1,
			tag = "p",
			reveal = "none",
			expanded,
			defaultExpanded = false,
			onExpandedChange,
			expandText = "Show more",
			collapseText = "Show less",
			tooltipAlign = "top",
			className = "",
			children,
			...restProps
		},
		ref,
	) {
		const textRef = useRef<HTMLElement | null>(null);
		const isControlled = expanded !== undefined;
		const [internalExpanded, setInternalExpanded] = useState(
			Boolean(defaultExpanded),
		);
		const isExpanded =
			reveal === "expand" &&
			(isControlled ? Boolean(expanded) : internalExpanded);

		const [isTruncated, setIsTruncated] = useState(false);
		const [fullText, setFullText] = useState("");

		const normalizedLines = Math.max(1, Math.floor(Number(lines) || 1));
		const effectiveClamp: TruncateClamp =
			clamp === "front" && normalizedLines === 1 ? "front" : "end";

		const measure = useCallback(() => {
			const el = textRef.current;
			if (!el) return;
			setFullText(el.textContent || "");
			if (isExpanded) {
				setIsTruncated(false);
				return;
			}
			setIsTruncated(
				normalizedLines > 1
					? el.scrollHeight > el.clientHeight
					: el.scrollWidth > el.clientWidth,
			);
		}, [isExpanded, normalizedLines]);

		useEffect(() => {
			const el = textRef.current;
			if (!el) return;
			measure();
			if (typeof ResizeObserver === "undefined") return;
			const observer = new ResizeObserver(measure);
			observer.observe(el);
			return () => observer.disconnect();
		}, [measure, effectiveClamp, children]);

		function handleToggleExpand() {
			const next = !isExpanded;
			if (!isControlled) {
				setInternalExpanded(next);
			}
			onExpandedChange?.(next);
		}

		const textClass = [
			"text",
			!isExpanded &&
				(normalizedLines > 1
					? "clamp-lines"
					: effectiveClamp === "front"
						? "clamp-front"
						: "clamp-end"),
		]
			.filter(Boolean)
			.join(" ");

		const textStyle: React.CSSProperties | undefined =
			!isExpanded && normalizedLines > 1
				? { WebkitLineClamp: normalizedLines }
				: undefined;

		const InnerTag = tag === "div" ? "div" : "span";
		const textNode = (
			<InnerTag
				ref={textRef as React.Ref<HTMLDivElement & HTMLSpanElement>}
				className={textClass}
				style={textStyle}
			>
				<bdi>{children}</bdi>
			</InnerTag>
		);

		const RootTag = tag as React.ElementType;

		return (
			<RootTag
				ref={ref}
				{...restProps}
				className={`atl-truncate ${className}`.trim()}
			>
				{reveal === "tooltip" && isTruncated && fullText ? (
					<AtlTooltip text={fullText} direction={tooltipAlign}>
						{textNode}
					</AtlTooltip>
				) : (
					textNode
				)}

				{reveal === "expand" && (isTruncated || isExpanded) && (
					<span className="toggle">
						<AtlButton variant="outline" onClick={handleToggleExpand}>
							{isExpanded ? collapseText : expandText}
						</AtlButton>
					</span>
				)}
			</RootTag>
		);
	},
);
