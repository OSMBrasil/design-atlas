/**
 * Page-wide reading direction for the live examples, set by the direction
 * select in the component page header. Demos follow it through usePageDir().
 */
import { useEffect, useState } from 'react';

export type PageDir = 'ltr' | 'rtl';
const EVENT = 'atl-docs-dir';

export function getPageDir(): PageDir {
	if (typeof document === 'undefined') return 'ltr';
	return document.documentElement.dataset.atlDemoDir === 'rtl' ? 'rtl' : 'ltr';
}

export function setPageDir(dir: PageDir) {
	document.documentElement.dataset.atlDemoDir = dir;
	window.dispatchEvent(new CustomEvent<PageDir>(EVENT, { detail: dir }));
}

export function usePageDir(): PageDir {
	const [dir, setDir] = useState<PageDir>('ltr');
	useEffect(() => {
		setDir(getPageDir());
		const onChange = (event: Event) => setDir((event as CustomEvent<PageDir>).detail);
		window.addEventListener(EVENT, onChange);
		return () => window.removeEventListener(EVENT, onChange);
	}, []);
	return dir;
}
