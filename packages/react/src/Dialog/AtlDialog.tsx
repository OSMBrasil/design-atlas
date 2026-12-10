import React, { forwardRef, useState } from "react";
import { Dialog } from "radix-ui";
import { AtlButton } from "../Button";
import type { AtlButtonTone } from "../Button";
import { AtlCloseButton } from "../CloseButton";
import "./AtlDialog.css";

/**
 * A footer action of AtlDialog.
 */
export interface AtlDialogAction {
	/** Button text. */
	label: string;
	/** Called on click. Primary and default actions close the dialog unless the handler calls `event.preventDefault()`. */
	onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
	/** Button tone. Use `"danger"` for destructive primary actions. */
	tone?: AtlButtonTone;
	/** Disables the button. */
	disabled?: boolean;
}

/**
 * Props for AtlDialog.
 */
export interface AtlDialogProps
	extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
	/** Controlled open state. */
	open?: boolean;
	/** Initial open state when uncontrolled. @default false */
	defaultOpen?: boolean;
	/** Called when the dialog opens or closes. */
	onOpenChange?: (open: boolean) => void;
	/** Element that opens the dialog (rendered as the Radix trigger, `asChild`). */
	trigger?: React.ReactElement;
	/** Dialog title, used as the accessible name. */
	title: React.ReactNode;
	/** Hides the title visually; it stays the accessible name. @default false */
	hideTitle?: boolean;
	/** Short text under the title, linked as the accessible description. */
	description?: React.ReactNode;
	/** Main action, shown as a solid button at the end of the footer. */
	primaryAction?: AtlDialogAction;
	/** Secondary action (usually "Cancel"), shown as a ghost button. */
	defaultAction?: AtlDialogAction;
	/** Custom footer content; replaces `primaryAction` and `defaultAction`. */
	footer?: React.ReactNode;
	/** Shows the close button in the top end corner. @default true */
	useCloseButton?: boolean;
	/** Accessible label of the close button. Defaults to the locale "Close" text. */
	closeText?: string;
	/** Closes when the user clicks the overlay. @default true */
	closeOnOverlayClick?: boolean;
	/** Element the dialog is portaled into. @default document.body */
	container?: HTMLElement | null;
}

/**
 * Modal dialog (`AtlDialog`) built on the Radix UI Dialog primitive.
 *
 * Matches Figma node `3304:5277`: 480px surface, 8px radius, large shadow,
 * bold 24px title, 16px body text and end-aligned actions.
 * Radix handles focus trapping, focus return, Escape to close, scroll lock
 * and the `dialog` role with `aria-labelledby` / `aria-describedby`.
 */
export const AtlDialog = forwardRef<HTMLDivElement, AtlDialogProps>(
	function AtlDialog(
		{
			open,
			defaultOpen,
			onOpenChange,
			trigger,
			title,
			hideTitle = false,
			description,
			primaryAction,
			defaultAction,
			footer,
			useCloseButton = true,
			closeText,
			closeOnOverlayClick = true,
			container,
			className = "",
			children,
			...restProps
		},
		ref,
	) {
		const [innerOpen, setInnerOpen] = useState(defaultOpen ?? false);
		const isOpen = open ?? innerOpen;
		const setOpen = (next: boolean) => {
			if (open === undefined) setInnerOpen(next);
			onOpenChange?.(next);
		};
		const hasActions = footer !== undefined || primaryAction || defaultAction;
		const renderAction = (
			action: AtlDialogAction,
			kind: "solid" | "ghost",
		) => (
			<AtlButton
				kind={kind}
				tone={action.tone ?? (kind === "solid" ? "accent" : "neutral")}
				disabled={action.disabled}
				onClick={(event) => {
					action.onClick?.(event);
					if (!event.defaultPrevented) setOpen(false);
				}}
			>
				{action.label}
			</AtlButton>
		);

		return (
			<Dialog.Root
				open={isOpen}
				onOpenChange={setOpen}
			>
				{trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
				<Dialog.Portal container={container}>
					<Dialog.Overlay className="atl-dialog-overlay" />
					<Dialog.Content
						ref={ref}
						{...restProps}
						className={["atl-dialog", className].filter(Boolean).join(" ")}
						{...(description ? {} : { "aria-describedby": restProps["aria-describedby"] })}
						onPointerDownOutside={(event) => {
							if (!closeOnOverlayClick) event.preventDefault();
						}}
					>
						<div className="header">
							<Dialog.Title
								className={["title header-5 bold", hideTitle && "sr-only"]
									.filter(Boolean)
									.join(" ")}
							>
								{title}
							</Dialog.Title>
							{description && (
								<Dialog.Description className="description body-md">
									{description}
								</Dialog.Description>
							)}
						</div>
						{children && <div className="body body-md">{children}</div>}
						{hasActions && (
							<div className="footer">
								{footer !== undefined ? (
									footer
								) : (
									<>
										{defaultAction && renderAction(defaultAction, "ghost")}
										{primaryAction && renderAction(primaryAction, "solid")}
									</>
								)}
							</div>
						)}
						{useCloseButton && (
							<AtlCloseButton
								className="close"
								closeText={closeText}
								onClick={() => setOpen(false)}
							/>
						)}
					</Dialog.Content>
				</Dialog.Portal>
			</Dialog.Root>
		);
	},
);
