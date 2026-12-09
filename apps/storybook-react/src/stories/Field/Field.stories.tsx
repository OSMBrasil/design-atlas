import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlField } from "@atlas/Field";
import { AtlTextInput } from "@atlas/TextInput";
import { AtlCheckbox, AtlCheckboxGroup } from "@atlas/Checkbox";

const meta = {
	title: "Components/Field",
	component: AtlField,
	tags: ["autodocs"],
	args: {
		label: "Email address",
		description: "We will only use this for account notifications.",
		helpText: "Use your organization email when available.",
		optional: false,
		hideLabel: false,
		isFieldset: false,
		disabled: false,
		status: "default",
	},
	argTypes: {
		labelIcon: { control: "select" },
		status: {
			control: "inline-radio",
			options: ["default", "error", "warning", "success"],
		},
	},
} satisfies Meta<typeof AtlField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {
	render: (args) => (
		<AtlField {...args}>
			{({ fieldId, describedBy, disabled, status }) => (
				<AtlTextInput
					id={fieldId}
					aria-describedby={describedBy}
					disabled={disabled}
					error={status === "error"}
					status={status === "success" ? "success" : "default"}
					placeholder="name@example.org"
				/>
			)}
		</AtlField>
	),
};

export const FieldsetWithCheckboxGroup: Story = {
	render: () => {
		const [selected, setSelected] = useState<string[]>(["roads"]);

		return (
			<AtlField
				isFieldset
				label="Map layers"
				description="Select which layers are visible on the map."
				helpText="You can change these preferences at any time."
			>
				<AtlCheckboxGroup
					name="layers"
					selected={selected}
					onSelectedChange={setSelected}
				>
					<AtlCheckbox value="roads" label="Roads" />
					<AtlCheckbox value="buildings" label="Buildings" />
					<AtlCheckbox value="water" label="Waterways" />
				</AtlCheckboxGroup>
			</AtlField>
		);
	},
};

export const ValidationStates: Story = {
	render: () => (
		<div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
			<AtlField
				label="Username"
				status="error"
				messages={{ error: "This username is already taken." }}
			>
				{({ fieldId, describedBy }) => (
					<AtlTextInput
						id={fieldId}
						aria-describedby={describedBy}
						error
						defaultValue="admin"
					/>
				)}
			</AtlField>

			<AtlField
				label="Display name"
				status="warning"
				messages={{ warning: "Special characters may be stripped." }}
			>
				{({ fieldId, describedBy }) => (
					<AtlTextInput
						id={fieldId}
						aria-describedby={describedBy}
						defaultValue="Ada_Lovelace!"
					/>
				)}
			</AtlField>

			<AtlField
				label="Handle"
				status="success"
				messages={{ success: "Handle is available." }}
			>
				{({ fieldId, describedBy }) => (
					<AtlTextInput
						id={fieldId}
						aria-describedby={describedBy}
						status="success"
						defaultValue="adalovelace"
					/>
				)}
			</AtlField>
		</div>
	),
};

export const NestedFields: Story = {
	render: () => (
		<AtlField
			isFieldset
			label="Coordinates"
			description="Enter the geographic coordinates in decimal degrees."
		>
			<AtlField label="Latitude" optional>
				{({ fieldId, describedBy }) => (
					<AtlTextInput
						id={fieldId}
						aria-describedby={describedBy}
						placeholder="-23.5505"
					/>
				)}
			</AtlField>
			<AtlField label="Longitude" optional>
				{({ fieldId, describedBy }) => (
					<AtlTextInput
						id={fieldId}
						aria-describedby={describedBy}
						placeholder="-46.6333"
					/>
				)}
			</AtlField>
		</AtlField>
	),
};
