/**
 * Theme picker for the docs top bar and mobile menu (Figma: Alexandria, node 6170:891):
 * an icon-only trigger (light_mode, dark_mode or language for System) with a small
 * caret, opening an Atlas menu. Keeps Starlight's storage key and data-theme contract.
 */
import { useEffect, useRef, useState } from 'react';
import { AtlMenuButton, AtlMenuRadioGroup, AtlMenuRadioItem } from '@design-atlas/react';
// Load the component styles here too: pages without component demos import nothing else that does.
import '@design-atlas/react/index.css';

type Theme = 'light' | 'dark' | 'auto';

const STORAGE_KEY = 'starlight-theme';
const EVENT = 'atl-docs-theme';

const options: { value: Theme; label: string; icon: string }[] = [
	{ value: 'light', label: 'Light', icon: 'light_mode' },
	{ value: 'dark', label: 'Dark', icon: 'dark_mode' },
	{ value: 'auto', label: 'System', icon: 'language' },
];

const parse = (value: unknown): Theme => (value === 'light' || value === 'dark' ? value : 'auto');
const load = (): Theme => parse(typeof localStorage !== 'undefined' && localStorage.getItem(STORAGE_KEY));
const systemScheme = () => (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');

function apply(theme: Theme) {
	document.documentElement.dataset.theme = theme === 'auto' ? systemScheme() : theme;
	localStorage.setItem(STORAGE_KEY, theme === 'auto' ? '' : theme);
	document.documentElement.dataset.atlThemePref = theme;
	window.dispatchEvent(new CustomEvent<Theme>(EVENT, { detail: theme }));
}

export default function ThemeMenu() {
	const [theme, setTheme] = useState<Theme>('auto');
	// Inside Starlight's mobile menu (a top-layer popover), render the menu there so it shows above it.
	const wrapRef = useRef<HTMLDivElement>(null);
	const [container, setContainer] = useState<HTMLElement | null>(null);
	useEffect(() => setContainer(wrapRef.current?.closest<HTMLElement>('[popover]') ?? null), []);

	useEffect(() => {
		setTheme(load());
		const onChange = (e: Event) => setTheme((e as CustomEvent<Theme>).detail);
		const media = matchMedia('(prefers-color-scheme: light)');
		const onSystem = () => load() === 'auto' && apply('auto');
		window.addEventListener(EVENT, onChange);
		media.addEventListener('change', onSystem);
		return () => {
			window.removeEventListener(EVENT, onChange);
			media.removeEventListener('change', onSystem);
		};
	}, []);

	const current = options.find((o) => o.value === theme) ?? options[2];

	return (
		<div className="atl-theme-menu-wrap" ref={wrapRef}>
		<AtlMenuButton
			className="atl-theme-menu"
			icon={current.icon}
			align="end"
			portalContainer={container}
			aria-label={`Theme: ${current.label}`}
		>
			<AtlMenuRadioGroup value={theme} onValueChange={(v) => apply(parse(v))}>
				{options.map((o) => (
					<AtlMenuRadioItem key={o.value} value={o.value} label={o.label} icon={o.icon} />
				))}
			</AtlMenuRadioGroup>
		</AtlMenuButton>
		<span className="tip" aria-hidden="true">
			Theme: {current.label}
		</span>
		</div>
	);
}
