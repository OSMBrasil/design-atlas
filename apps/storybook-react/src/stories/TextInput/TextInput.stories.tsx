import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlTextInput } from "@atlas/TextInput";
import { AtlField } from "@atlas/Field";
import { AtlButton } from "@atlas/Button";
import { expect, userEvent, within } from "storybook/test";

const meta = {
	title: "Components/TextInput",
	component: AtlTextInput,
	tags: ["!autodocs"],
	args: {
		placeholder: "Enter text...",
		type: "text",
		status: "default",
		clearable: false,
		disabled: false,
		readOnly: false,
		error: false,
	},
	argTypes: {
		startIcon: { control: "select" },
		endIcon: { control: "select" },
		status: {
			control: "inline-radio",
			options: ["default", "success", "error"],
		},
	},
} satisfies Meta<typeof AtlTextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {};

export const WithIcons: Story = {
	args: {
		placeholder: "Username",
		startIcon: "person",
		endIcon: "info",
	},
};

export const ClearableWithCounter: Story = {
	args: {
		"aria-label": "Project name",
		defaultValue: "Design Atlas",
		clearable: true,
		maxCount: 24,
	},
};

export const error: Story = {
	args: {
		defaultValue: "invalid-email",
		error: true,
	},
};

export const Success: Story = {
	args: {
		defaultValue: "available_user",
		status: "success",
		endIcon: "check_circle-fill",
	},
};

export const Disabled: Story = {
	args: {
		defaultValue: "Disabled value",
		disabled: true,
	},
};

export const ReadOnly: Story = {
	args: {
		defaultValue: "Read-only value",
		readOnly: true,
	},
};

// Native HTML validation: the browser checks required/type="email", and
// AtlField shows the browser's message after a failed submit or on blur.
export const NativeValidation: Story = {
	render: (args) => (
		<form
			onSubmit={(event) => event.preventDefault()}
			style={{ display: "grid", gap: "16px", maxWidth: 400 }}
		>
			<AtlField label="Email" required>
				<AtlTextInput {...args} type="email" placeholder="name@example.com" />
			</AtlField>
			<AtlButton type="submit">Save</AtlButton>
		</form>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByRole("textbox", { name: /Email/ });

		await expect(input).not.toHaveAttribute("aria-invalid");

		await userEvent.click(canvas.getByRole("button", { name: "Save" }));
		await expect(input).toHaveAttribute("aria-invalid", "true");
		await expect(input).toHaveFocus();
		await expect(input).toHaveAccessibleDescription(/.+/);

		// Still error: not an email address.
		await userEvent.type(input, "mapper");
		await expect(input).toHaveAttribute("aria-invalid", "true");

		await userEvent.type(input, "@example.com");
		await expect(input).not.toHaveAttribute("aria-invalid");
	},
};
