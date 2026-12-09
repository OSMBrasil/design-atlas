/**
 * Framework chips of the component page header: a success check for frameworks the
 * component ships in, an error cancel icon otherwise, each with an AtlTooltip.
 */
import { AtlChip, AtlTooltip } from '@design-atlas/react';

interface Props {
	all: string[];
	available: string[];
}

export default function FrameworkChips({ all, available }: Props) {
	return (
		<>
			{all.map((name) => {
				const ok = available.includes(name);
				const text = ok ? `Available in ${name}` : `Not available in ${name} yet`;
				return (
					<AtlTooltip key={name} text={text} direction="bottom" aria-label={`${name}: ${text}`}>
						<AtlChip className={`framework ${ok ? 'available' : 'unavailable'}`} startIcon={ok ? 'check' : 'cancel'}>
							{name}
						</AtlChip>
					</AtlTooltip>
				);
			})}
		</>
	);
}
