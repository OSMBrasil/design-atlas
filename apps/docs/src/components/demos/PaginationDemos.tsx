/**
 * Live Pagination examples for the docs page. Each export is one demo in a DemoFrame;
 * keep the preview (`*Preview`) and its `code` string in sync.
 */
import { useState } from 'react';
import { AtlPagination } from '@design-atlas/react';
import { DemoFrame } from '../sandbox/DemoFrame';

const results = Array.from({ length: 45 }, (_, i) => `Changeset #${1200 + i}`);
const perPage = 5;

function SimplePreview() {
	return <AtlPagination totalPages={5} defaultPage={2} />;
}

function LongPreview() {
	return <AtlPagination totalPages={20} defaultPage={10} />;
}

function ControlledPreview() {
	const [page, setPage] = useState(1);
	const start = (page - 1) * perPage;
	return (
		<div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-16)' }}>
			<ul style={{ margin: 0, paddingInlineStart: 'var(--spacing-20)' }}>
				{results.slice(start, start + perPage).map((item) => (
					<li key={item}>{item}</li>
				))}
			</ul>
			<AtlPagination
				aria-label="Changesets pages"
				totalPages={Math.ceil(results.length / perPage)}
				page={page}
				onPageChange={setPage}
			/>
		</div>
	);
}

function DisabledPreview() {
	return <AtlPagination totalPages={5} defaultPage={3} disabled />;
}

export function SimpleDemo() {
	return (
		<DemoFrame code={`
import { AtlPagination } from '@design-atlas/react';

<AtlPagination totalPages={5} defaultPage={2} />
`}>
			<SimplePreview />
		</DemoFrame>
	);
}

export function LongDemo() {
	return (
		<DemoFrame code={`
<AtlPagination totalPages={20} defaultPage={10} />
`}>
			<LongPreview />
		</DemoFrame>
	);
}

export function ControlledDemo() {
	return (
		<DemoFrame code={`
const [page, setPage] = useState(1);

<ul>{results.slice((page - 1) * 5, page * 5).map(...)}</ul>
<AtlPagination
	aria-label="Changesets pages"
	totalPages={9}
	page={page}
	onPageChange={setPage}
/>
`}>
			<ControlledPreview />
		</DemoFrame>
	);
}

export function DisabledDemo() {
	return (
		<DemoFrame code={`
<AtlPagination totalPages={5} defaultPage={3} disabled />
`}>
			<DisabledPreview />
		</DemoFrame>
	);
}
