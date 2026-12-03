import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlIcon } from "@atlas/Icon";

const iconNames = ["info", "settings", "home", "search", "check", "close", "open_in_new"];

const meta: Meta<typeof AtlIcon> = {
	title: "Components/Icon",
	component: AtlIcon,
	args: {
		icon: "info",
		size: "1.5rem",
		label: "",
	},
	argTypes: {
		icon: {
			control: "select",
			options: iconNames,
			description: "IconDefinition from `@design-atlas/ms-icons` or its string name.",
			table: { category: "Content" },
		},
		size: {
			control: "text",
			description: "Width and height CSS size (e.g. `1.5rem`, `24px`, `1em`).",
			table: { category: "Appearance" },
		},
		label: {
			control: "text",
			description:
				"Accessible label (`aria-label`). Sets `role=\"img\"` when non-empty; otherwise `aria-hidden=\"true\"`.",
			table: { category: "Accessibility" },
		},
	},
};

export default meta;
type Story = StoryObj<typeof AtlIcon>;

export const Default: Story = {};

export const WithLabel: Story = {
	args: {
		icon: "info",
		size: "2rem",
		label: "Information",
	},
};

export const Sizes: Story = {
	render: () => (
		<div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
			<AtlIcon icon="info" size="1rem" />
			<AtlIcon icon="info" size="1.5rem" />
			<AtlIcon icon="info" size="2rem" />
			<AtlIcon icon="info" size="3rem" />
		</div>
	),
};
