import React, { forwardRef } from "react";
import { AtlButton } from "../Button";
import { AtlDialog, type AtlDialogProps } from "../Dialog";
import { useAtlLocale } from "../LocaleProvider";
import { AtlTooltip } from "../Tooltip";
import "./AtlWizardDialog.css";

/**
 * Props for AtlWizardDialog.
 */
export interface AtlWizardDialogProps
	extends Omit<AtlDialogProps, "description" | "primaryAction" | "defaultAction" | "footer"> {
	/** Names of the steps, in order. */
	steps: string[];
	/** Index of the current step, from 0. */
	step: number;
	/** Called by the back button, shown from the second step on. */
	onBack?: () => void;
	/** Called by the main button on every step, including the last one. */
	onNext: () => void;
	/** Called by the cancel and close buttons. The dialog also reports it through `onOpenChange`. */
	onCancel?: () => void;
	/** Disables the main button. */
	nextDisabled?: boolean;
	/** Text before the step counter, such as what the wizard is creating something for. */
	context?: React.ReactNode;
	/** @default "Back" */
	backText?: string;
	/** @default "Next" */
	nextText?: string;
	/** Main button text on the last step. @default "Finish" */
	finishText?: string;
	/** @default "Cancel" */
	cancelText?: string;
	/** Text of the step counter. @default "Step 1 of 4: Name" */
	stepText?: (current: number, total: number, name: string) => string;
	/** Replaces the footer buttons, for states such as a running job. */
	footer?: React.ReactNode;
}

const defaultStepText = (current: number, total: number, name: string) =>
	`Step ${current} of ${total}: ${name}`;

/**
 * Multi-step dialog (`AtlWizardDialog`): an `AtlDialog` with a step counter,
 * progress pills and Back, Cancel and Next buttons. The steps are the caller's.
 */
export const AtlWizardDialog = forwardRef<HTMLDivElement, AtlWizardDialogProps>(
	function AtlWizardDialog(
		{
			steps,
			step,
			onBack,
			onNext,
			onCancel,
			onOpenChange,
			nextDisabled,
			context,
			backText = "Back",
			nextText = "Next",
			finishText = "Finish",
			cancelText = "Cancel",
			stepText = defaultStepText,
			footer,
			useCloseButton = true,
			closeText,
			closeOnOverlayClick = false,
			className = "",
			children,
			...restProps
		},
		ref,
	) {
		const { messages } = useAtlLocale();
		const last = step >= steps.length - 1;
		const closeLabel = closeText || messages.common.close;
		const cancel = () => {
			onCancel?.();
			onOpenChange?.(false);
		};

		return (
			<AtlDialog
				ref={ref}
				{...restProps}
				className={["atl-wizard-dialog", className].filter(Boolean).join(" ")}
				onOpenChange={onOpenChange}
				closeOnOverlayClick={closeOnOverlayClick}
				useCloseButton={false}
				description={
					<>
						{context && <>{context} · </>}
						{stepText(step + 1, steps.length, steps[step] ?? "")}
						<span className="pills" aria-hidden="true">
							{steps.map((name, i) => (
								<span key={name} className={i <= step ? "on" : undefined} />
							))}
						</span>
					</>
				}
				footer={
					<>
						{footer ?? (
						<>
							{step > 0 && onBack && <AtlButton onClick={onBack}>{backText}</AtlButton>}
							<span className="spacer" />
							<AtlButton kind="ghost" tone="neutral" onClick={cancel}>
								{cancelText}
							</AtlButton>
							<AtlButton className="next" disabled={nextDisabled} onClick={onNext}>
								{last ? finishText : nextText}
							</AtlButton>
						</>
					)}
						{useCloseButton && (
							<AtlTooltip
								className="close-wizard"
								text={closeLabel}
								direction="bottom"
								enterDelayMs={300}
							>
								<AtlButton
									kind="ghost"
									tone="neutral"
									icon="close"
									aria-label={closeLabel}
									onClick={cancel}
								/>
							</AtlTooltip>
						)}
					</>
				}
			>
				{children}
			</AtlDialog>
		);
	},
);
