/**
 * Right side of the component page header (Figma: Alexandria, node 6054:6383):
 * framework and reading-direction selects drawn as plain text with a caret.
 */
import { useState } from 'react';
import { setPageDir, usePageDir, type PageDir } from './pageDir';

interface Props {
	frameworks: string[];
}

const caret = (
	<svg className="caret" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
		<path d="M7 10l5 5 5-5z" fill="currentColor" />
	</svg>
);

export default function ComponentHeaderControls({ frameworks }: Props) {
	const [framework, setFramework] = useState(frameworks[0] ?? 'React');
	const dir = usePageDir();

	return (
		<div className="selects">
			<label className="item">
				<span className="sr-only">Framework</span>
				<select value={framework} onChange={(e) => setFramework(e.currentTarget.value)}>
					{frameworks.map((name) => (
						<option key={name} value={name}>
							{name}
						</option>
					))}
				</select>
				{caret}
			</label>
			<label className="item">
				<span className="sr-only">Reading direction of the examples</span>
				<select value={dir} onChange={(e) => setPageDir(e.currentTarget.value as PageDir)}>
					<option value="ltr">LTR</option>
					<option value="rtl">RTL</option>
				</select>
				{caret}
			</label>
		</div>
	);
}
