/**
 * Live Truncate examples for the docs page. Each export is one demo in a DemoFrame;
 * keep the preview (`*Preview`) and its `code` string in sync.
 */
import { AtlTruncate } from '@design-atlas/react';
import { DemoFrame } from '../sandbox/DemoFrame';

const box = { width: '20rem', maxWidth: '100%' } as const;

const longText =
	'The import of the city boundary failed because the uploaded file has 12 polygons that overlap the neighboring municipality.';

function EndPreview() {
	return (
		<div style={box}>
			<AtlTruncate>{longText}</AtlTruncate>
		</div>
	);
}

function FrontPreview() {
	return (
		<div style={box}>
			<AtlTruncate clamp="front">
				/exports/brasil/sao-paulo/campinas/buildings/2026-12-08/campinas-buildings.geojson
			</AtlTruncate>
		</div>
	);
}

function TooltipPreview() {
	return (
		<div style={box}>
			<AtlTruncate reveal="tooltip">Avenida Brigadeiro Faria Lima, 3477, Itaim Bibi, São Paulo</AtlTruncate>
		</div>
	);
}

function ExpandPreview() {
	return (
		<div style={box}>
			<AtlTruncate reveal="expand" lines={2}>
				{longText} Fix the overlapping polygons in your editor and upload the file again. The previous
				boundary stays on the map until the new one is accepted.
			</AtlTruncate>
		</div>
	);
}

export function EndDemo() {
	return (
		<DemoFrame code={`
import { AtlTruncate } from '@design-atlas/react';

<div style={{ width: '20rem' }}>
	<AtlTruncate>
		The import of the city boundary failed because the uploaded file has 12 polygons…
	</AtlTruncate>
</div>
`}>
			<EndPreview />
		</DemoFrame>
	);
}

export function FrontDemo() {
	return (
		<DemoFrame code={`
<AtlTruncate clamp="front">
	/exports/brasil/sao-paulo/campinas/buildings/2026-12-08/campinas-buildings.geojson
</AtlTruncate>
`}>
			<FrontPreview />
		</DemoFrame>
	);
}

export function TooltipDemo() {
	return (
		<DemoFrame code={`
<AtlTruncate reveal="tooltip">
	Avenida Brigadeiro Faria Lima, 3477, Itaim Bibi, São Paulo
</AtlTruncate>
`}>
			<TooltipPreview />
		</DemoFrame>
	);
}

export function ExpandDemo() {
	return (
		<DemoFrame code={`
<AtlTruncate reveal="expand" lines={2}>
	The import of the city boundary failed because…
</AtlTruncate>
`}>
			<ExpandPreview />
		</DemoFrame>
	);
}
