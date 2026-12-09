/**
 * Tabs sandbox: three tabs wired into the generic Sandbox.
 * The tab labels and panel text are the slots.
 */
import { AtlTab, AtlTabContent, AtlTabList, AtlTabs } from '@design-atlas/react';
import { Sandbox, type SandboxControl } from './Sandbox';

const props: SandboxControl[] = [
	{ name: 'icon', label: 'Icon', type: 'text' },
	{ name: 'disableLast', label: 'Disable last tab', type: 'boolean' },
];

const slots: SandboxControl[] = [
	{ name: 'label', label: 'Tab label', type: 'text', default: 'Tab' },
	{ name: 'children', label: 'Panel content', type: 'text', default: 'Panel content' },
];

const N = [1, 2, 3];

function TabsPreview({ icon, disableLast, label, children }: Record<string, unknown>) {
	return (
		<div style={{ width: '100%' }}>
			<AtlTabs defaultValue="1">
				<AtlTabList ariaLabel="Example tabs">
					{N.map((n) => (
						<AtlTab key={n} value={String(n)} icon={(icon as string) || null} disabled={n === 3 && Boolean(disableLast)}>
							{`${label} ${n}`}
						</AtlTab>
					))}
				</AtlTabList>
				{N.map((n) => (
					<AtlTabContent key={n} value={String(n)}>{`${children} ${n}`}</AtlTabContent>
				))}
			</AtlTabs>
		</div>
	);
}

function codeFor({ icon, disableLast, label, children }: Record<string, unknown>) {
	const tabs = N.map((n) => {
		const attrs = [`value="${n}"`, icon && `icon="${icon}"`, n === 3 && disableLast && 'disabled'].filter(Boolean);
		return `\t\t<AtlTab ${attrs.join(' ')}>${label} ${n}</AtlTab>`;
	}).join('\n');
	const panels = N.map((n) => `\t<AtlTabContent value="${n}">${children} ${n}</AtlTabContent>`).join('\n');
	return `<AtlTabs defaultValue="1">\n\t<AtlTabList ariaLabel="Example tabs">\n${tabs}\n\t</AtlTabList>\n${panels}\n</AtlTabs>`;
}

export default function TabsSandbox() {
	return <Sandbox component={TabsPreview} tagName="AtlTabs" props={props} slots={slots} codeFor={codeFor} />;
}
