/**
 * The navbar's contents, as data for mellow-ui's `Navbar`.
 *
 * Kept as a plain module so the structure can be unit-tested without rendering.
 * Functions rather than constants because every label is translated and the
 * theme/language buttons flip with current state; the caller rebuilds them in a
 * `$derived`.
 */
import {
	BookOpen,
	BuildingOffice2,
	Calendar,
	Clock,
	Cog6Tooth,
	Moon,
	Sun,
	Trophy,
	User,
	UserGroup,
	type IconSource
} from 'svelte-hero-icons';
import type { NavGroup, NavLink } from '@msvens/mellow-ui';
import type { Language } from '$lib/i18n';
import { getTranslation } from '$lib/translations';
import type { Theme } from '$lib/stores/theme.svelte';

export interface NavBrand {
	href: string;
	/** Stacked wordmark lines. */
	lines: string[];
	logo: Record<Theme, string>;
}

/** A button at the right of the bar: the theme and language switches. */
export interface NavIconAction {
	id: string;
	icon?: IconSource;
	/** Shown instead of an icon, e.g. a flag. */
	emoji?: string;
	label: string;
	onClick: () => void;
}

export const brand: NavBrand = {
	href: '/',
	lines: ['msvens', 'chess'],
	logo: { light: '/logo-light.png', dark: '/logo-dark.png' }
};

/** The main sections, in the middle of the bar. Today stays in the bar on phones. */
export function centerItems(language: Language): NavLink[] {
	const t = getTranslation(language);
	return [
		{ href: '/today', icon: Clock, label: t.navbar.navigation.today, pinned: true },
		{ href: '/calendar', icon: Calendar, label: t.navbar.navigation.calendar },
		{ href: '/results', icon: Trophy, label: t.navbar.navigation.results },
		{ href: '/players', icon: User, label: t.navbar.navigation.players },
		{ href: '/organizations', icon: BuildingOffice2, label: t.navbar.navigation.organizations }
	];
}

export function moreDropdown(language: Language): NavGroup {
	const t = getTranslation(language);
	return {
		icon: Cog6Tooth,
		label: t.navbar.more,
		items: [
			{ href: '/junior', icon: UserGroup, label: t.navbar.navigation.junior },
			{ href: '/guide', icon: BookOpen, label: t.navbar.navigation.guide }
		]
	};
}

export function rightItems(language: Language): NavGroup[] {
	return [moreDropdown(language)];
}

/**
 * The theme and language buttons beside "More". Each shows what you would
 * switch TO, not the current state: the sun in dark mode, the Swedish flag on
 * the English site.
 */
export function iconActions(
	language: Language,
	theme: Theme,
	onToggleTheme: () => void,
	onToggleLanguage: () => void
): NavIconAction[] {
	const t = getTranslation(language);
	return [
		{
			id: 'theme',
			icon: theme === 'dark' ? Sun : Moon,
			label: theme === 'dark' ? t.navbar.lightMode : t.navbar.darkMode,
			onClick: onToggleTheme
		},
		{
			id: 'language',
			emoji: language === 'en' ? '🇸🇪' : '🇬🇧',
			label: language === 'en' ? t.navbar.language.swedish : t.navbar.language.english,
			onClick: onToggleLanguage
		}
	];
}
