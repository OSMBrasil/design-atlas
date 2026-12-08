import React, {
	forwardRef,
	useCallback,
	useEffect,
	useRef,
	useState,
} from "react";
import {
	infoFill,
	checkCircleFill,
	warningFill,
	reportFill,
	type IconDefinition,
} from "@design-atlas/ms-icons";
import { AtlCloseButton } from "../CloseButton";
import { AtlIcon } from "../Icon";
import { useAtlLocale } from "../LocaleProvider";
import "./AtlMessage.css";

export type AtlMessageKind = "neutral" | "info" | "success" | "warning" | "error";

export interface AtlMessageCloseDetail {
	timeout: boolean;
	preventDefault: () => void;
}

/**
 * Props for AtlMessage.
 */
export interface AtlMessageProps
	extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "role"> {
	/**
	 * Semantic severity and visual style of the message.
	 * @default "info"
	 */
	kind?: AtlMessageKind;
	/**
	 * Compact borderless inline layout for form validation messages.
	 * @default false
	 */
	inline?: boolean;
	/**
	 * Controlled visibility of the message.
	 */
	open?: boolean;
	/**
	 * Initial visibility when uncontrolled.
	 * @default true
	 */
	defaultOpen?: boolean;
	/**
	 * Optional heading text displayed above the message body.
	 */
	title?: React.ReactNode;
	/**
	 * Hides the title heading even when `title` is provided.
	 * @default false
	 */
	hideTitle?: boolean;
	/**
	 * Plain-text body content (used when `children` is not provided).
	 */
	subtitle?: React.ReactNode;
	/**
	 * Custom icon override (only applied for `kind="info"` or `kind="neutral"`).
	 * @default null
	 */
	icon?: IconDefinition | string | null;
	/**
	 * Renders a close button so the user can dismiss the message.
	 * @default false
	 */
	allowUserDismiss?: boolean;
	/**
	 * Accessible label for the dismiss button.
	 * @default "Close"
	 */
	dismissText?: string;
	/**
	 * Enables a subtle fade-in transition (skipped under `prefers-reduced-motion`).
	 * @default false
	 */
	fadeIn?: boolean;
	/**
	 * Auto-dismiss duration in milliseconds (`true` uses 4000ms; ignored for `kind="error"` and `inline`).
	 * @default false
	 */
	timeout?: boolean | number;
	/**
	 * Explicit ARIA role override (`"alert"` for error/warning, `"status"` otherwise).
	 */
	role?: string | null;
	/**
	 * Fired before the message closes; call `detail.preventDefault()` to keep it open.
	 */
	onClose?: (detail: AtlMessageCloseDetail) => void;
	/**
	 * Rich body content for the message.
	 */
	children?: React.ReactNode;
}

const DEFAULT_TIMEOUT_MS = 4000;

const kindIcons: Record<AtlMessageKind, IconDefinition> = {
	neutral: infoFill,
	info: infoFill,
	success: checkCircleFill,
	warning: warningFill,
	error: reportFill,
};

/**
 * Contextual message for feedback, status updates, and guidance (`AtlMessage`).
 */
export const AtlMessage = forwardRef<HTMLDivElement, AtlMessageProps>(
	function AtlMessage(
		{
			kind = "info",
			inline = false,
			open,
			defaultOpen = true,
			title,
			hideTitle = false,
			subtitle,
			icon = null,
			allowUserDismiss = false,
			dismissText,
			fadeIn = false,
			timeout = false,
			role,
			className = "",
			onClose,
			onMouseEnter,
			onMouseLeave,
			onFocus,
			onBlur,
			children,
			...restProps
		},
		forwardedRef,
	) {
		const { messages } = useAtlLocale();
		const resolvedDismissText = dismissText ?? messages.alert.dismiss;
		const isControlled = open !== undefined;
		const [internalOpen, setInternalOpen] = useState(Boolean(defaultOpen));
		const isOpen = isControlled ? Boolean(open) : internalOpen;

		const rootRef = useRef<HTMLDivElement | null>(null);
		const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
		const remainingRef = useRef(0);
		const startedAtRef = useRef(0);
		const hoveredRef = useRef(false);
		const focusedRef = useRef(false);

		const activeKind: AtlMessageKind = kind in kindIcons ? kind : "info";
		const canOverrideIcon = activeKind === "info" || activeKind === "neutral";
		const activeIcon = canOverrideIcon && icon ? icon : kindIcons[activeKind];
		const iconColorClass =
			activeKind === "neutral" ? "color-base" : `color-${activeKind}`;
		const canDismiss = allowUserDismiss && !inline;
		const showTitle =
			!inline && !hideTitle && title !== undefined && title !== null && title !== "";
		const hasBody =
			(children !== undefined && children !== null && children !== "") ||
			(subtitle !== undefined && subtitle !== null && subtitle !== "");

		const variantClasses = inline
			? activeKind === "success" || activeKind === "error"
				? `color-${activeKind}`
				: "color-base"
			: activeKind === "neutral"
				? "bgn-base border-color-base"
				: `bgn-${activeKind} border-color-${activeKind}`;

		const resolvedRole =
			role === undefined
				? activeKind === "error" || activeKind === "warning"
					? "alert"
					: "status"
				: role || undefined;

		const effectiveTimeoutMs =
			inline || activeKind === "error"
				? 0
				: timeout === true
					? DEFAULT_TIMEOUT_MS
					: typeof timeout === "number" && timeout > 0
						? timeout
						: 0;

		const clearDismissTimer = useCallback(() => {
			if (timerRef.current !== undefined) {
				clearTimeout(timerRef.current);
				timerRef.current = undefined;
			}
		}, []);

		const dismiss = useCallback(
			(viaTimeout = false) => {
				clearDismissTimer();
				let prevented = false;
				onClose?.({
					timeout: viaTimeout,
					preventDefault() {
						prevented = true;
					},
				});
				if (!prevented && !isControlled) {
					setInternalOpen(false);
				}
			},
			[clearDismissTimer, isControlled, onClose],
		);

		const startTimer = useCallback(
			(durationMs: number) => {
				clearDismissTimer();
				if (durationMs <= 0) return;
				remainingRef.current = durationMs;
				if (hoveredRef.current || focusedRef.current) return;
				startedAtRef.current = Date.now();
				timerRef.current = setTimeout(() => {
					timerRef.current = undefined;
					remainingRef.current = 0;
					dismiss(true);
				}, remainingRef.current);
			},
			[clearDismissTimer, dismiss],
		);

		const pauseTimer = useCallback(() => {
			if (timerRef.current === undefined) return;
			clearDismissTimer();
			const elapsed = Date.now() - startedAtRef.current;
			remainingRef.current = Math.max(0, remainingRef.current - elapsed);
		}, [clearDismissTimer]);

		const resumeTimer = useCallback(() => {
			if (
				!isOpen ||
				effectiveTimeoutMs <= 0 ||
				hoveredRef.current ||
				focusedRef.current
			) {
				return;
			}
			if (timerRef.current !== undefined || remainingRef.current <= 0) return;
			startTimer(remainingRef.current);
		}, [effectiveTimeoutMs, isOpen, startTimer]);

		useEffect(() => {
			clearDismissTimer();
			if (isOpen && effectiveTimeoutMs > 0) {
				startTimer(effectiveTimeoutMs);
			} else {
				remainingRef.current = 0;
				if (!isOpen) {
					hoveredRef.current = false;
					focusedRef.current = false;
				}
			}
			return () => clearDismissTimer();
		}, [isOpen, effectiveTimeoutMs, clearDismissTimer, startTimer]);

		function setRefs(node: HTMLDivElement | null) {
			rootRef.current = node;
			if (typeof forwardedRef === "function") {
				forwardedRef(node);
			} else if (forwardedRef) {
				forwardedRef.current = node;
			}
		}

		function handleMouseEnter(event: React.MouseEvent<HTMLDivElement>) {
			hoveredRef.current = true;
			pauseTimer();
			onMouseEnter?.(event);
		}

		function handleMouseLeave(event: React.MouseEvent<HTMLDivElement>) {
			hoveredRef.current = false;
			resumeTimer();
			onMouseLeave?.(event);
		}

		function handleFocus(event: React.FocusEvent<HTMLDivElement>) {
			focusedRef.current = true;
			pauseTimer();
			onFocus?.(event);
		}

		function handleBlur(event: React.FocusEvent<HTMLDivElement>) {
			if (
				rootRef.current &&
				event.relatedTarget instanceof Node &&
				rootRef.current.contains(event.relatedTarget)
			) {
				onBlur?.(event);
				return;
			}
			focusedRef.current = false;
			resumeTimer();
			onBlur?.(event);
		}

		if (!isOpen) {
			return null;
		}

		const rootClass = [
			"atl-message",
			activeKind,
			variantClasses,
			inline && "inline",
			canDismiss && "dismissible",
			fadeIn && "fade-in",
			className,
		]
			.filter(Boolean)
			.join(" ");

		return (
			<div
				ref={setRefs}
				{...restProps}
				className={rootClass}
				role={resolvedRole}
				onMouseEnter={handleMouseEnter}
				onMouseLeave={handleMouseLeave}
				onFocus={handleFocus}
				onBlur={handleBlur}
			>
				<div className={`icon ${iconColorClass}`} aria-hidden="true">
					<AtlIcon icon={activeIcon} size={inline ? "20px" : "24px"} />
				</div>

				<div className="content">
					{showTitle && (
						<div className="title semibold color-base">{title}</div>
					)}
					{hasBody && (
						<div
							className={`body ${inline ? "body-sm bold" : "body-md color-base"}`}
						>
							{children ?? subtitle}
						</div>
					)}
				</div>

				{canDismiss && (
					<div className="close">
						<AtlCloseButton
							closeText={resolvedDismissText}
							onClick={() => dismiss(false)}
						/>
					</div>
				)}
			</div>
		);
	},
);
