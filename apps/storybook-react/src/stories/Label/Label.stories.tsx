import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlLabel } from "@atlas/Label";

const meta: Meta<typeof AtlLabel> = {
	title: "Components/Label",
	component: AtlLabel,
	tags: ["!autodocs"],
	args: {
		label: "Username",
		htmlFor: "username-input",
		optional: false,
		disabled: false,
		visuallyHidden: false,
		isLegend: false,
		description: "",
	},
	argTypes: {
		icon: { control: "select" },
		label: { control: "text", table: { category: "Content" } },
		description: { control: "text", table: { category: "Content" } },
		optional: { control: "boolean", table: { category: "Content" } },
		optionalText: { control: "text", table: { category: "Content" } },
		disabled: { control: "boolean", table: { category: "State" } },
		visuallyHidden: { control: "boolean", table: { category: "Accessibility" } },
		isLegend: { control: "boolean", table: { category: "Semantics" } },
	},
};

export default meta;
type Story = StoryObj<typeof AtlLabel>;

export const Default: Story = {};

export const Optional: Story = {
	args: {
		label: "Nickname",
		optional: true,
	},
};

export const WithIcon: Story = {
	args: {
		label: "Information",
		icon: "info",
	},
};

export const WithDescription: Story = {
	args: {
		label: "Email address",
		description: "We will never share your email with anyone else.",
		descriptionId: "email-desc",
	},
};

export const Legend: Story = {
	render: () => (
		<fieldset style={{ border: "none", padding: 0, margin: 0 }}>
			<AtlLabel
				isLegend
				label="Map layers"
				description="Select which overlays should appear on the map."
			/>
		</fieldset>
	),
};

export const Disabled: Story = {
	args: {
		label: "Disabled field",
		disabled: true,
	},
};
