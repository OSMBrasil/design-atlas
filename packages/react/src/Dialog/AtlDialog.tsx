import React, { forwardRef, useState } from "react";
import { Dialog } from "radix-ui";
import { AtlButton } from "../Button";
import type { AtlButtonTone } from "../Button";
import { useAtlLocale } from "../LocaleProvider";
import { AtlTooltip } from "../Tooltip";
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
	/** Secondary line right under the title, part of the accessible description. Hidden with `hideTitle`. */
	subtitle?: React.ReactNode;
	/** Short text under the title, linked as the accessible description. */
	description?: React.ReactNode;
	/** Main action, shown as a solid button at the end of the footer. */
	primaryAction?: AtlDialogAction;
	/** Secondary action (usually "Cancel"), shown as a ghost button. */
	defaultAction?: AtlDialogAction;
	/** Back button at the start of the footer. It never closes the dialog by itself. */
	backAction?: AtlDialogAction;
	/** Text above the footer actions, such as terms to read before confirming. */
	footerText?: React.ReactNode;
	/** Stacks the actions, main action on top. Narrow screens always stack. @default false */
	stackedActions?: boolean;
	/** Names of the steps of a multi-step dialog, shown as a counter and progress bars. */
	steps?: string[];
	/** Index of the current step, from 0. @default 0 */
	step?: number;
	/** Text of the step counter. @default "Step 1 of 4: Name" */
	stepText?: (current: number, total: number, name: string) => string;
	/** Width of the dialog. @default "lg" with `steps`, otherwise "md" */
	size?: "md" | "lg";
	/** Keeps the same height whatever the content. @default true with `steps` */
	fixedHeight?: boolean;
	/** Custom header content. `title` stays as the accessible name. */
	header?: React.ReactNode;
	/** Custom content of the actions row; replaces the action buttons. */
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

const defaultStepText = (current: number, total: number, name: string) =>
	`Step ${current} of ${total}: ${name}`;

/**
 * Modal dialog (`AtlDialog`) built on the Radix UI Dialog primitive.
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
			subtitle,
			description,
			primaryAction,
			defaultAction,
			footer,
			header,
			backAction,
			footerText,
			stackedActions = false,
			steps,
			step = 0,
			stepText = defaultStepText,
			size,
			fixedHeight,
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
		const { messages } = useAtlLocale();
		const closeLabel = closeText || messages.common.close;
		const stepped = Boolean(steps?.length);
		const hasActions =
			footer !== undefined || primaryAction || defaultAction || backAction;
		const classes = [
			"atl-dialog",
			(size ?? (stepped ? "lg" : "md")) === "lg" && "lg",
			(fixedHeight ?? stepped) && "fixed-height",
			stepped && "stepped",
			className,
		]
			.filter(Boolean)
			.join(" ");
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
						className={classes}
						// Without a description, pass the key explicitly (even as
						// undefined) so Radix does not warn about a missing one.
						{...(subtitle || description || stepped ? {} : { "aria-describedby": restProps["aria-describedby"] })}
						onPointerDownOutside={(event) => {
							if (!closeOnOverlayClick) event.preventDefault();
						}}
					>
						<div className="header">
							<Dialog.Title
								className={["title header-5 bold", (hideTitle || header) && "sr-only"]
									.filter(Boolean)
									.join(" ")}
							>
								{title}
							</Dialog.Title>
							{header}
							{(subtitle || description || steps?.length) && (
								<Dialog.Description className="description body-md">
									{subtitle && (
										<span
											className={[
												"subtitle",
												(description || stepped) && "spaced",
												hideTitle && "sr-only",
											]
												.filter(Boolean)
												.join(" ")}
										>
											{subtitle}
										</span>
									)}
									{description}
									{steps?.length ? (
										<>
											{description && " · "}
											{stepText(step + 1, steps.length, steps[step] ?? "")}
											<span className="steps" aria-hidden="true">
												{steps.map((name, i) => (
													<span key={name} className={i <= step ? "on" : undefined} />
												))}
											</span>
										</>
									) : null}
								</Dialog.Description>
							)}
						</div>
						{children && <div className="body body-md">{children}</div>}
						{(hasActions || footerText) && (
							<div className={stackedActions ? "footer stacked" : "footer"}>
								{footerText && <div className="footer-text body-sm">{footerText}</div>}
								{footer !== undefined ? (
									<div className="actions">{footer}</div>
								) : (
									<div className="actions">
										{backAction && (
											<AtlButton
												className="back"
												tone={backAction.tone}
												disabled={backAction.disabled}
												onClick={backAction.onClick}
											>
												{backAction.label}
											</AtlButton>
										)}
										{defaultAction && renderAction(defaultAction, "ghost")}
										{primaryAction && renderAction(primaryAction, "solid")}
									</div>
								)}
							</div>
						)}
						{useCloseButton && (
							<AtlTooltip
								className="close"
								text={closeLabel}
								direction="bottom"
								enterDelayMs={300}
							>
								<AtlButton
									kind="ghost"
									tone="neutral"
									icon="close"
									aria-label={closeLabel}
									onClick={() => setOpen(false)}
								/>
							</AtlTooltip>
						)}
					</Dialog.Content>
				</Dialog.Portal>
			</Dialog.Root>
		);
	},
);
