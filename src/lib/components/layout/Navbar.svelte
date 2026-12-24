<script lang="ts">
	/**
	 * The site bar: mellow-ui's `Navbar` with chess's brand and the theme and
	 * language buttons. The links themselves are data, from `nav.ts`.
	 *
	 * The bar is sticky, so content starts below it without a spacer.
	 */
	import { IconButton, Navbar, type NavItem } from '@msvens/mellow-ui';
	import { theme } from '$lib/stores/theme.svelte';
	import type { NavBrand, NavIconAction } from './nav';

	interface NavbarProps {
		brand: NavBrand;
		/** e.g. `page.url.pathname`, for marking the current section. */
		currentPath: string;
		centerItems?: NavItem[];
		rightItems?: NavItem[];
		/** The theme and language buttons, before "More" on wide screens and the menu on phones. */
		actions?: NavIconAction[];
		/** Accessible name of the phone menu's button. */
		menuLabel: string;
		/** Accessible name of the bar itself. */
		label: string;
	}

	let {
		brand,
		currentPath,
		centerItems = [],
		rightItems = [],
		actions = [],
		menuLabel,
		label
	}: NavbarProps = $props();
</script>

{#snippet brandMark()}
	<!-- Plain <img>, decorative: the link is named by `brandLabel`. -->
	<img
		src={brand.logo[theme.current]}
		alt=""
		width="40"
		height="40"
		class="size-10 object-contain"
	/>
	<span class="text-base leading-tight font-light tracking-widest uppercase">
		{#each brand.lines as line (line)}
			<span class="block">{line}</span>
		{/each}
	</span>
{/snippet}

{#snippet actionButtons()}
	{#each actions as action (action.id)}
		<IconButton icon={action.icon} title={action.label} onclick={action.onClick} size="small">
			{#if action.emoji}
				<span class="text-lg leading-none">{action.emoji}</span>
			{/if}
		</IconButton>
	{/each}
{/snippet}

<!-- The two stacked lines would otherwise be read as one word ("msvenschess"). -->
<Navbar
	href={brand.href}
	brand={brandMark}
	brandLabel={brand.lines.join(' ')}
	{currentPath}
	items={centerItems}
	endItems={rightItems}
	leadingActions={actionButtons}
	{menuLabel}
	aria-label={label}
	dense
/>
