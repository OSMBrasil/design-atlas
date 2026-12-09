import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtlAnchor, AtlAnchorItem } from "@atlas/Anchor";

const meta = {
	title: "Components/Anchor",
	component: AtlAnchor,
	tags: ["autodocs", "alpha"],
} satisfies Meta<typeof AtlAnchor>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicUsage: Story = {
	render: () => {
		const [active, setActive] = useState("#level-1");
		const items = [
			{ id: "#level-1", label: "Level 1", level: 1 as const },
			{ id: "#level-2-a", label: "Level 2", level: 2 as const },
			{ id: "#level-2-b", label: "Level 2", level: 2 as const },
			{ id: "#level-3", label: "Level 3", level: 3 as const },
			{ id: "#level-1-b", label: "Level 1", level: 1 as const },
		];

		return (
			<AtlAnchor title="Anchor item">
				{items.map((item) => (
					<AtlAnchorItem
						key={item.id}
						href={item.id}
						level={item.level}
						active={active === item.id}
						onClick={(e) => {
							e.preventDefault();
							setActive(item.id);
						}}
					>
						{item.label}
					</AtlAnchorItem>
				))}
			</AtlAnchor>
		);
	},
};
