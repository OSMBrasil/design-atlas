/**
 * Right side of the component page header (Figma: Alexandria, node 6054:6383):
 * framework and reading-direction pickers. Each trigger looks like a top-nav
 * item and opens an Atlas menu (AtlMenuButton) with single-choice items.
 */
import { useState } from 'react';
import { AtlMenuButton, AtlMenuRadioGroup, AtlMenuRadioItem } from '@design-atlas/react';
import { setPageDir, usePageDir, type PageDir } from './pageDir';

interface Props {
	frameworks: string[];
}

const directions: { value: PageDir; label: string }[] = [
	{ value: 'ltr', label: 'LTR' },
	{ value: 'rtl', label: 'RTL' },
];

export default function ComponentHeaderControls({ frameworks }: Props) {
	const [framework, setFramework] = useState(frameworks[0] ?? 'React');
	const dir = usePageDir();

	return (
		<div className="selects">
			<AtlMenuButton className="nav-select" label={framework} align="end" aria-label={`Framework: ${framework}`}>
				<AtlMenuRadioGroup value={framework} onValueChange={setFramework}>
					{frameworks.map((name) => (
						<AtlMenuRadioItem key={name} value={name} label={name} />
					))}
				</AtlMenuRadioGroup>
			</AtlMenuButton>
			<AtlMenuButton
				className="nav-select"
				label={dir.toUpperCase()}
				align="end"
				aria-label={`Reading direction of the examples: ${dir.toUpperCase()}`}
			>
				<AtlMenuRadioGroup value={dir} onValueChange={(value) => setPageDir(value as PageDir)}>
					{directions.map((d) => (
						<AtlMenuRadioItem key={d.value} value={d.value} label={d.label} />
					))}
				</AtlMenuRadioGroup>
			</AtlMenuButton>
		</div>
	);
}
