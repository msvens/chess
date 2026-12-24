import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { tick } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Navbar from './Navbar.svelte';
import { brand, centerItems, iconActions, rightItems } from './nav';
import { theme } from '$lib/stores/theme.svelte';

/**
 * The bar itself (layout, phone menu, dropdowns) is mellow-ui's and tested
 * there. These cover what chess puts into it.
 */
function renderNavbar(overrides: Partial<Parameters<typeof Navbar>[1]> = {}) {
	return render(Navbar, {
		props: {
			brand,
			currentPath: '/results/7535/19801',
			centerItems: centerItems('sv'),
			rightItems: rightItems('sv'),
			actions: iconActions('sv', 'dark', vi.fn(), vi.fn()),
			menuLabel: 'Meny',
			label: 'Huvudnavigering',
			...overrides
		}
	});
}

describe('Navbar', () => {
	it('names the bar', () => {
		renderNavbar();
		expect(screen.getByRole('navigation', { name: 'Huvudnavigering' })).toBeInTheDocument();
	});

	afterEach(() => theme.set('dark'));

	it('links the brand home, named by its two stacked lines', () => {
		renderNavbar();
		// Two block spans would otherwise be read as "msvenschess".
		expect(screen.getByRole('link', { name: 'msvens chess' })).toHaveAttribute('href', '/');
	});

	it('shows the logo for the current theme', async () => {
		const { container } = renderNavbar();
		// Decorative (alt=""), so found through its container.
		const logo = () => container.querySelector('img')?.getAttribute('src');

		theme.set('dark');
		await tick();
		expect(logo()).toBe('/logo-dark.png');

		theme.set('light');
		await tick();
		expect(logo()).toBe('/logo-light.png');
	});

	it('links every primary section and marks the one being shown', () => {
		renderNavbar();
		for (const item of centerItems('sv')) {
			expect(screen.getAllByRole('link', { name: item.label })[0]).toHaveAttribute(
				'href',
				item.href
			);
		}
		expect(screen.getAllByRole('link', { name: 'Resultat' })[0]).toHaveAttribute(
			'aria-current',
			'true'
		);
	});

	it('switches theme and language from their buttons', async () => {
		const user = userEvent.setup();
		const onTheme = vi.fn();
		const onLanguage = vi.fn();
		renderNavbar({ actions: iconActions('sv', 'dark', onTheme, onLanguage) });

		// Swedish and dark: they offer light mode and English.
		await user.click(screen.getByRole('button', { name: 'Ljust Läge' }));
		await user.click(screen.getByRole('button', { name: 'English' }));

		expect(onTheme).toHaveBeenCalledOnce();
		expect(onLanguage).toHaveBeenCalledOnce();
		expect(screen.getByText('🇬🇧')).toBeInTheDocument();
	});

	it('names the phone menu button in the site language', () => {
		renderNavbar();
		expect(screen.getByRole('button', { name: 'Meny' })).toBeInTheDocument();
	});
});
