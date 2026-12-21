import { describe, expect, it, vi } from 'vitest';
import { Moon, Sun } from 'svelte-hero-icons';
import { brand, centerItems, iconActions, moreDropdown, rightItems } from './nav';

describe('nav structure', () => {
	it('brands to the root with the stacked wordmark', () => {
		expect(brand.href).toBe('/');
		expect(brand.lines).toEqual(['msvens', 'chess']);
	});

	it('lists the primary sections in order', () => {
		// Elo moved under the guide, reached through More.
		expect(centerItems('sv').map((i) => i.href)).toEqual([
			'/today',
			'/calendar',
			'/results',
			'/players',
			'/organizations'
		]);
	});

	it('translates labels', () => {
		expect(centerItems('sv').map((i) => i.label)).not.toEqual(
			centerItems('en').map((i) => i.label)
		);
	});

	it('gives every item an icon', () => {
		for (const item of centerItems('sv')) expect(item.icon).toBeTruthy();
	});

	it('keeps only Today in the bar on phones', () => {
		expect(
			centerItems('sv')
				.filter((i) => i.pinned)
				.map((i) => i.href)
		).toEqual(['/today']);
	});
});

describe('more dropdown', () => {
	it('holds the two secondary links', () => {
		// Theme and language moved out to their own buttons beside it.
		expect(moreDropdown('sv').items.map((i) => i.href)).toEqual(['/junior', '/guide']);
	});

	it('is the only right-hand item', () => {
		const items = rightItems('sv');
		expect(items).toHaveLength(1);
		expect(items[0].label).toBe('Mer');
	});
});

describe('icon actions', () => {
	const noop = () => {};
	const byId = (actions: ReturnType<typeof iconActions>, id: string) =>
		actions.find((a) => a.id === id);

	it('puts the theme first, then the language', () => {
		expect(iconActions('sv', 'dark', noop, noop).map((a) => a.id)).toEqual(['theme', 'language']);
	});

	// Both advertise the destination, not the current state — a moon while
	// already dark would read as a status, not an action.
	it('offers the theme you would switch TO', () => {
		expect(byId(iconActions('en', 'dark', noop, noop), 'theme')).toMatchObject({
			icon: Sun,
			label: 'Light Mode'
		});
		expect(byId(iconActions('en', 'light', noop, noop), 'theme')).toMatchObject({
			icon: Moon,
			label: 'Dark Mode'
		});
		expect(byId(iconActions('sv', 'dark', noop, noop), 'theme')).toMatchObject({
			label: 'Ljust Läge'
		});
	});

	it('offers the language you would switch TO, as its flag', () => {
		expect(byId(iconActions('en', 'dark', noop, noop), 'language')).toMatchObject({
			emoji: '🇸🇪',
			label: 'Svenska'
		});
		expect(byId(iconActions('sv', 'dark', noop, noop), 'language')).toMatchObject({
			emoji: '🇬🇧',
			label: 'English'
		});
	});

	it('wires the handlers through', () => {
		const onTheme = vi.fn();
		const onLanguage = vi.fn();
		const actions = iconActions('sv', 'dark', onTheme, onLanguage);
		byId(actions, 'theme')?.onClick();
		byId(actions, 'language')?.onClick();
		expect(onTheme).toHaveBeenCalledOnce();
		expect(onLanguage).toHaveBeenCalledOnce();
	});
});
