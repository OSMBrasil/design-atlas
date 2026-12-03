"use client";

import React, { useState } from "react";
import "./DemoPreview.css";

export interface DemoPreviewProps {
	children: React.ReactNode;
	code?: string;
}

export function DemoPreview({ children, code }: DemoPreviewProps) {
	const [showCode, setShowCode] = useState(false);

	return (
		<div className="docs-demo">
			<div className="canvas">{children}</div>
			{code && (
				<>
					<div className="toolbar">
						<button type="button" onClick={() => setShowCode((v) => !v)}>
							{showCode ? "Hide code" : "Show code"}
						</button>
					</div>
					{showCode && (
						<pre className="source">
							<code>{code.trim()}</code>
						</pre>
					)}
				</>
			)}
		</div>
	);
}
