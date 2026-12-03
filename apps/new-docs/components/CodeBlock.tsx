"use client";

import React, { useState } from "react";

export interface CodeBlockProps {
	code: string;
}

export function CodeBlock({ code }: CodeBlockProps) {
	const [copied, setCopied] = useState(false);

	async function handleCopy() {
		if (typeof navigator === "undefined" || !navigator.clipboard) return;
		await navigator.clipboard.writeText(code.trim());
		setCopied(true);
		setTimeout(() => setCopied(false), 1500);
	}

	return (
		<div
			style={{
				position: "relative",
				margin: "16px 0 24px",
				border: "1px solid var(--border-color-subtle)",
				borderRadius: "var(--border-radius-8)",
				backgroundColor: "var(--bgn-base)",
			}}
		>
			<button
				type="button"
				onClick={handleCopy}
				style={{
					position: "absolute",
					top: "8px",
					right: "8px",
					padding: "4px 8px",
					fontSize: "12px",
					border: "1px solid var(--border-color-subtle)",
					borderRadius: "var(--border-radius-4)",
					backgroundColor: "var(--bgn-surface)",
					color: "var(--color-base)",
					cursor: "pointer",
				}}
			>
				{copied ? "Copied" : "Copy"}
			</button>
			<pre style={{ margin: 0, padding: "16px", overflowX: "auto" }}>
				<code style={{ background: "transparent", padding: 0 }}>
					{code.trim()}
				</code>
			</pre>
		</div>
	);
}
