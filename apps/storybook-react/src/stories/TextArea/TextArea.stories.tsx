import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlTextArea } from "@atlas/TextArea";
import { AtlField } from "@atlas/Field";
import { AtlButton } from "@atlas/Button";
import { expect, userEvent, within } from "storybook/test";

// AtlTextArea is only the box: label and description come from AtlField.
const meta = {
	title: "Components/TextArea",
	component: AtlTextArea,
	tags: ["!autodocs"],
	args: {
		placeholder: "Write your message...",
		rows: 3,
		status: "default",
		resizable: true,
		resize: "both",
		autosize: false,
		disabled: false,
		readOnly: false,
		error: false,
	},
	argTypes: {
		status: {
			control: "inline-radio",
			options: ["default", "success", "error"],
		},
		resize: {
			control: "inline-radio",
			options: ["none", "vertical", "horizontal", "both"],
		},
	},
	render: (args) => (
		<AtlField label="Comments" description="Share any additional context.">
			<AtlTextArea {...args} />
		</AtlField>
	),
} satisfies Meta<typeof AtlTextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {};

export const Standalone: Story = {
	args: {
		"aria-label": "Comments",
	},
	render: (args) => <AtlTextArea {...args} />,
};

export const WithCounter: Story = {
	args: {
		defaultValue: "Building accessible design systems.",
		maxCount: 120,
	},
	render: (args) => (
		<AtlField label="Short bio" description="Maximum 120 characters.">
			<AtlTextArea {...args} />
		</AtlField>
	),
};

export const Autosize: Story = {
	args: {
		autosize: true,
	},
	render: (args) => (
		<AtlField label="Autosize notes" description="Grows automatically as you type.">
			<AtlTextArea {...args} />
		</AtlField>
	),
};

export const error: Story = {
	render: (args) => (
		<AtlField
			label="Description"
			status="error"
			messages={{ error: "Description cannot be empty." }}
		>
			<AtlTextArea {...args} />
		</AtlField>
	),
};

export const Success: Story = {
	args: {
		defaultValue: "Everything looks great!",
		status: "success",
	},
	render: (args) => (
		<AtlField label="Feedback">
			<AtlTextArea {...args} />
		</AtlField>
	),
};

export const Disabled: Story = {
	args: {
		defaultValue: "This field is disabled.",
		disabled: true,
	},
	render: (args) => (
		<AtlField label="Archived notes">
			<AtlTextArea {...args} />
		</AtlField>
	),
};

// AtlField examples: everything around the box comes from the field.

export const FieldRequired: Story = {
	render: (args) => (
		<AtlField
			label="Reason for the change"
			description="Reviewers read this before approving."
			required
		>
			<AtlTextArea {...args} />
		</AtlField>
	),
};

export const FieldOptional: Story = {
	render: (args) => (
		<AtlField label="Notes" optional>
			<AtlTextArea {...args} />
		</AtlField>
	),
};

export const FieldHelpText: Story = {
	args: {
		maxCount: 280,
	},
	render: (args) => (
		<AtlField
			label="Map description"
			helpText="Shown on the public map page. Markdown is not supported."
		>
			<AtlTextArea {...args} />
		</AtlField>
	),
};

export const FieldWarning: Story = {
	args: {
		defaultValue: "ok",
	},
	render: (args) => (
		<AtlField
			label="Changeset comment"
			status="warning"
			messages={{ warning: "Short comments make the history harder to follow." }}
		>
			<AtlTextArea {...args} />
		</AtlField>
	),
};

export const FieldSuccess: Story = {
	args: {
		defaultValue: "Added missing street names in the city center.",
	},
	render: (args) => (
		<AtlField
			label="Changeset comment"
			status="success"
			messages={{ success: "Looks good." }}
		>
			<AtlTextArea {...args} />
		</AtlField>
	),
};

export const FieldHiddenLabel: Story = {
	render: (args) => (
		<AtlField label="Search notes" hideLabel>
			<AtlTextArea {...args} placeholder="Search notes..." />
		</AtlField>
	),
};

export const FieldDisabled: Story = {
	args: {
		defaultValue: "Editing is locked while the review is open.",
	},
	render: (args) => (
		<AtlField label="Reviewer notes" disabled>
			<AtlTextArea {...args} />
		</AtlField>
	),
};

// Native HTML validation: the browser checks required/minLength, and AtlField
// shows the browser's message after a failed submit or when leaving the box.
export const NativeValidation: Story = {
	render: (args) => (
		<form
			onSubmit={(event) => event.preventDefault()}
			style={{ display: "grid", gap: "16px", maxWidth: 600 }}
		>
			<AtlField label="Changeset comment" required>
				<AtlTextArea {...args} minLength={10} />
			</AtlField>
			<AtlButton type="submit">Save</AtlButton>
		</form>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const textarea = canvas.getByRole("textbox", { name: /Changeset comment/ });

		// Pristine: no error before the user interacts.
		await expect(textarea).not.toHaveAttribute("aria-invalid");

		// Failed submit shows the native message inside AtlField.
		await userEvent.click(canvas.getByRole("button", { name: "Save" }));
		await expect(textarea).toHaveAttribute("aria-invalid", "true");
		await expect(textarea).toHaveFocus();
		await expect(textarea).toHaveAccessibleDescription(/.+/);

		// A valid value clears the error while typing.
		await userEvent.type(textarea, "Fixed street names");
		await expect(textarea).not.toHaveAttribute("aria-invalid");
	},
};
