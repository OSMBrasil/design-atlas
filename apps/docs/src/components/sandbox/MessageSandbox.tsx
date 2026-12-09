/**
 * Message sandbox: wires AtlMessage into the generic Sandbox.
 */
import { AtlMessage } from '@design-atlas/react';
import { Sandbox, type SandboxControl } from './Sandbox';

const props: SandboxControl[] = [
	{ name: 'kind', label: 'Kind', type: 'select', options: ['info', 'neutral', 'success', 'warning', 'error'] },
	{ name: 'inline', label: 'Inline', type: 'boolean' },
	{ name: 'allowUserDismiss', label: 'Dismiss button', type: 'boolean' },
	{ name: 'fadeIn', label: 'Fade in', type: 'boolean' },
];

const slots: SandboxControl[] = [
	{ name: 'title', label: 'Title', type: 'text' },
	{ name: 'children', label: 'Default', type: 'text', default: 'A new version of the editor is available.' },
];

export default function MessageSandbox() {
	return (
		<Sandbox
			component={AtlMessage}
			tagName="AtlMessage"
			props={props}
			slots={slots}
			// Keep the preview full width like a real message.
			mapProps={(values) => ({ ...values, style: { width: '100%' } })}
		/>
	);
}
