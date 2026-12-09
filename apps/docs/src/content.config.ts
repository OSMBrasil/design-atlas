import { defineCollection, z } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
	docs: defineCollection({
		loader: docsLoader(),
		schema: docsSchema({
			extend: z.object({
				/** Component maturity, shown as a chip in the component page header. */
				status: z.enum(['stable', 'beta', 'alpha', 'deprecated']).optional(),
				/** Frameworks that ship the component, shown as chips in the header. */
				frameworks: z.array(z.enum(['React', 'Svelte', 'WebComponents'])).optional(),
			}),
		}),
	}),
};
