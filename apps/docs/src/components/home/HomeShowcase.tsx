/**
 * Live preview on the home page: a small map-editing panel built only from
 * @design-atlas/react components, so visitors see the system working.
 */
import { useState } from 'react';
import {
	AtlButton,
	AtlChip,
	AtlMessage,
	AtlTextInput,
	AtlToggleSwitch,
} from '@design-atlas/react';
import '@design-atlas/react/index.css';

const layers = ['Roads', 'Buildings', 'Water', 'Parks'];

export default function HomeShowcase() {
	const [selected, setSelected] = useState<string[]>(['Roads', 'Water']);
	const [query, setQuery] = useState('');
	const [saved, setSaved] = useState(false);

	const toggle = (name: string) =>
		setSelected((list) => (list.includes(name) ? list.filter((n) => n !== name) : [...list, name]));

	return (
		<div className="atl-home-showcase">
			<AtlTextInput
				startIcon="search"
				placeholder="Search a place"
				aria-label="Search a place"
				value={query}
				onChange={(e) => setQuery(e.currentTarget.value)}
				clearable
				onClear={() => setQuery('')}
			/>
			<div className="chips" role="group" aria-label="Visible layers">
				{layers.map((name) => (
					<AtlChip
						key={name}
						selected={selected.includes(name)}
						startIcon={selected.includes(name) ? 'check' : null}
						onClick={() => toggle(name)}
					>
						{name}
					</AtlChip>
				))}
			</div>
			<AtlToggleSwitch label="Show labels on the map" defaultChecked />
			{saved ? (
				<AtlMessage kind="success">Your changes were saved.</AtlMessage>
			) : (
				<AtlMessage kind="info">{selected.length} layers visible.</AtlMessage>
			)}
			<div className="actions">
				<AtlButton kind="ghost" tone="neutral" onClick={() => { setSelected([]); setSaved(false); }}>
					Clear
				</AtlButton>
				<AtlButton icon="save" onClick={() => setSaved(true)}>
					Save changes
				</AtlButton>
			</div>
		</div>
	);
}
