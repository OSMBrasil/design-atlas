/**
 * Pagination sandbox: wires AtlPagination into the generic Sandbox.
 */
import { AtlPagination } from '@design-atlas/react';
import { Sandbox, type SandboxControl } from './Sandbox';

const props: SandboxControl[] = [
	{ name: 'totalPages', label: 'Total pages', type: 'text', default: '10' },
	{ name: 'defaultPage', label: 'Start page', type: 'text', default: '1' },
	{ name: 'siblingCount', label: 'Siblings', type: 'select', options: ['1', '0', '2'] },
	{ name: 'disabled', label: 'Disabled', type: 'boolean' },
];

const toNumber = (value: unknown, fallback: number) => {
	const n = Number(value);
	return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback;
};

export default function PaginationSandbox() {
	return (
		<Sandbox
			component={AtlPagination}
			tagName="AtlPagination"
			props={props}
			slots={[]}
			mapProps={({ totalPages, defaultPage, siblingCount, ...rest }) => ({
				...rest,
				totalPages: toNumber(totalPages, 1),
				defaultPage: toNumber(defaultPage, 1),
				siblingCount: Number(siblingCount),
			})}
		/>
	);
}
