import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, waitFor } from "storybook/test";
import { AtlWizardDialog } from "@atlas/WizardDialog";
import { AtlButton } from "@atlas/Button";

const STEPS = ["Area", "License", "Summary"];

function Demo() {
	const [open, setOpen] = useState(false);
	const [step, setStep] = useState(0);
	return (
		<>
			<AtlButton onClick={() => { setStep(0); setOpen(true); }}>New project</AtlButton>
			<AtlWizardDialog
				open={open}
				onOpenChange={setOpen}
				title="New project"
				steps={STEPS}
				step={step}
				onBack={() => setStep(step - 1)}
				onNext={() => (step < STEPS.length - 1 ? setStep(step + 1) : setOpen(false))}
			>
				<p style={{ margin: 0 }}>Content of the step “{STEPS[step]}”.</p>
			</AtlWizardDialog>
		</>
	);
}

const meta = {
	title: "Components/WizardDialog",
	component: AtlWizardDialog,
	tags: ["!autodocs", "alpha"],
	args: { title: "New project", steps: STEPS, step: 0, onNext: () => {} },
} satisfies Meta<typeof AtlWizardDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {
	render: () => <Demo />,
	play: async ({ canvas, userEvent }) => {
		await userEvent.click(canvas.getByRole("button", { name: "New project" }));
		const dialog = await screen.findByRole("dialog", { name: "New project" });
		await expect(dialog).toHaveAccessibleDescription(/Step 1 of 3: Area/);
		await expect(screen.queryByRole("button", { name: "Back" })).toBeNull();
		await userEvent.click(screen.getByRole("button", { name: "Next" }));
		await expect(dialog).toHaveAccessibleDescription(/Step 2 of 3: License/);
		await userEvent.click(screen.getByRole("button", { name: "Next" }));
		await userEvent.click(screen.getByRole("button", { name: "Finish" }));
		await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
	},
};
