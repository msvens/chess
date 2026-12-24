<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { preventFieldZoom } from '@msvens/mellow-ui';
	import './layout.css';
	import { language, initLanguage } from '$lib/stores/language.svelte';
	import { theme } from '$lib/stores/theme.svelte';
	import { setOrganizationsState } from '$lib/stores/organizations.svelte';
	import { brand, centerItems, iconActions, rightItems } from '$lib/components/layout/nav';
	import Navbar from '$lib/components/layout/Navbar.svelte';
	import Footer from '$lib/components/layout/Footer.svelte';
	import { getTranslation } from '$lib/translations';

	let { children } = $props();

	// The layout owns the side effects; the stores themselves stay effect-free.
	const organizations = setOrganizationsState();

	// Before any page renders, not on mount: a child page's mount code runs before
	// this layout's `onMount`, so a page that translated while loading got the
	// default language instead of the visitor's saved one.
	initLanguage();

	onMount(() => {
		organizations.load();
		// iOS zooms into fields under 16px and stays zoomed; this stops that on iOS only.
		preventFieldZoom();
		// Syncs with the choice app.html already applied, and keeps <html>'s `.dark` in step.
		return theme.init();
	});

	// The Next app hardcoded lang="en" while defaulting to Swedish.
	$effect(() => {
		document.documentElement.lang = language.current;
	});

	// Rebuilt whenever the language or theme changes — every label is translated and
	// the two toggles advertise the state they'd switch to.
	let center = $derived(centerItems(language.current));
	let right = $derived(rightItems(language.current));
	let actions = $derived(
		iconActions(
			language.current,
			theme.current,
			() => theme.toggle(),
			() => language.toggle()
		)
	);
</script>

<svelte:head>
	<!-- Follows the site's theme, like the navbar logo. Until this runs the
	     browser falls back to /favicon.ico, the dark one — dark is the default. -->
	<link rel="icon" type="image/png" href="/favicon-{theme.current}.png" />
</svelte:head>

<Navbar
	{brand}
	currentPath={page.url.pathname}
	centerItems={center}
	rightItems={right}
	{actions}
	menuLabel={getTranslation(language.current).navbar.menu}
	label={getTranslation(language.current).navbar.label}
/>

<main class="min-h-screen">
	{@render children()}
</main>

<Footer />
