/**
 * Menu sandbox: shows the full menu panel (AtlMenu) open, without a trigger,
 * so every part of a menu item can be turned on and off.
 */
import { AtlMenu, AtlMenuDivider, AtlMenuItem } from '@design-atlas/react';
import { Sandbox, type SandboxControl } from './Sandbox';

interface MenuPreviewProps {
	icons?: boolean;
	shortcuts?: boolean;
	badge?: boolean;
	divider?: boolean;
	danger?: boolean;
	disabledItem?: boolean;
}

function MenuPreview({ icons, shortcuts, badge, divider, danger, disabledItem }: MenuPreviewProps) {
	return (
		<AtlMenu aria-label="Layer actions" style={{ width: '16rem' }}>
			<AtlMenuItem icon={icons ? 'edit' : null} shortcut={shortcuts ? 'Ctrl+E' : ''} label="Edit" />
			<AtlMenuItem icon={icons ? 'content_copy' : null} shortcut={shortcuts ? 'Ctrl+D' : ''} label="Duplicate" />
			<AtlMenuItem icon={icons ? 'notifications' : null} badgeNumber={badge ? 12 : undefined} label="Notifications" />
			<AtlMenuItem icon={icons ? 'download' : null} label="Export GeoJSON" disabled={disabledItem} />
			{divider && <AtlMenuDivider />}
			<AtlMenuItem icon={icons ? 'delete' : null} danger={danger} label="Delete" />
		</AtlMenu>
	);
}

const props: SandboxControl[] = [
	{ name: 'icons', label: 'Icons', type: 'boolean', default: true },
	{ name: 'shortcuts', label: 'Shortcuts', type: 'boolean', default: true },
	{ name: 'badge', label: 'Badge', type: 'boolean', default: true },
	{ name: 'divider', label: 'Divider', type: 'boolean', default: true },
	{ name: 'danger', label: 'Danger item', type: 'boolean', default: true },
	{ name: 'disabledItem', label: 'Disabled item', type: 'boolean' },
];

function codeFor(v: Record<string, unknown>) {
	const icon = (name: string) => (v.icons ? ` icon="${name}"` : '');
	const shortcut = (key: string) => (v.shortcuts ? ` shortcut="${key}"` : '');
	return [
		'<AtlMenu aria-label="Layer actions">',
		`\t<AtlMenuItem${icon('edit')}${shortcut('Ctrl+E')} label="Edit" />`,
		`\t<AtlMenuItem${icon('content_copy')}${shortcut('Ctrl+D')} label="Duplicate" />`,
		`\t<AtlMenuItem${icon('notifications')}${v.badge ? ' badgeNumber={12}' : ''} label="Notifications" />`,
		`\t<AtlMenuItem${icon('download')}${v.disabledItem ? ' disabled' : ''} label="Export GeoJSON" />`,
		...(v.divider ? ['\t<AtlMenuDivider />'] : []),
		`\t<AtlMenuItem${icon('delete')}${v.danger ? ' danger' : ''} label="Delete" />`,
		'</AtlMenu>',
	].join('\n');
}

export default function MenuSandbox() {
	return <Sandbox component={MenuPreview} tagName="AtlMenu" props={props} slots={[]} codeFor={codeFor} />;
}
