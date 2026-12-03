import type { MDXComponents } from "mdx/types";
import { DemoPreview } from "./components/DemoPreview";
import { PropsTable } from "./components/PropsTable";
import { CodeBlock } from "./components/CodeBlock";

export function useMDXComponents(components: MDXComponents): MDXComponents {
	return {
		DemoPreview,
		PropsTable,
		CodeBlock,
		...components,
	};
}
