import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlLink } from "@atlas/Link";

const meta: Meta<typeof AtlLink> = {
	title: "Components/Link",
	component: AtlLink,
	tags: ["!autodocs"],
	args: {
		href: "https://github.com/OSMBrasil/design-atlas",
		children: "Design Atlas",
		kind: "underline",
		size: "md",
		external: false,
		inline: false,
		showVisited: false,
		iconPosition: "end",
	},
	argTypes: {
		icon: { control: "select" },
		kind: {
			control: "inline-radio",
			options: ["underline", "basic"],
			table: { category: "Appearance" },
		},
		size: {
			control: "inline-radio",
			options: ["md", "sm"],
			table: { category: "Appearance" },
		},
		external: {
			control: "boolean",
			table: { category: "Behavior" },
		},
		inline: {
			control: "boolean",
			table: { category: "Layout" },
		},
		showVisited: {
			control: "boolean",
			table: { category: "Appearance" },
		},
		iconPosition: {
			control: "inline-radio",
			options: ["start", "end"],
			table: { category: "Content" },
		},
	},
};

export default meta;
type Story = StoryObj<typeof AtlLink>;

export const Default: Story = {};

export const Basic: Story = {
	args: {
		kind: "basic",
	},
};

export const External: Story = {
	args: {
		external: true,
		children: "Open documentation",
	},
};

export const IconAtStart: Story = {
	args: {
		icon: "info",
		iconPosition: "start",
		children: "More information",
	},
};

export const Inline: Story = {
	render: (args) => (
		<p className="body-md">
			Read the{" "}
			<AtlLink {...args} inline>
				component guidelines
			</AtlLink>{" "}
			before contributing.
		</p>
	),
};
