import React from "react";
import {
	Controls,
	Description,
	Primary,
	Stories,
	Subtitle,
	Title,
	useOf,
} from "@storybook/addon-docs/blocks";
import { AtlMessage } from "@atlas/Message";

// Storybook's default autodocs layout, plus a warning for components tagged
// "alpha" (the same tag that draws the sidebar badge).
export function DocsPage() {
	const { preparedMeta } = useOf("meta");
	const isAlpha = preparedMeta.tags?.includes("alpha");

	return (
		<>
			<AtlMessage
				kind="warning"
				title="Beta docs"
				inline={false}
				style={{ marginBlockEnd: "16px" }}
			>
				You're viewing the docs for the beta version of Design Atlas, which
				may contain features that have not been released yet. Design Atlas
				users should visit the{" "}
				<a href="https://design-atlas.vercel.app/" target="_blank" rel="noreferrer">
					official docs
				</a>
				.
			</AtlMessage>
			<Title />
			<Subtitle />
			{isAlpha && (
				<AtlMessage
					kind="warning"
					title="Alpha component"
					inline={false}
					style={{ marginBlock: "16px" }}
				>
					This component is still in alpha. Its API and look can change
					without notice, so avoid it in production for now.
				</AtlMessage>
			)}
			<Description />
			<Primary />
			<Controls />
			<Stories />
		</>
	);
}
