import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlUserChip } from "@atlas/User";

const meta = {
	title: "Components/UserChip",
	component: AtlUserChip,
	tags: ["!autodocs", "alpha"],
	args: { name: "Maria Silva", href: "https://www.openstreetmap.org/" },
} satisfies Meta<typeof AtlUserChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {};

export const WithoutLink: Story = { args: { href: undefined } };
