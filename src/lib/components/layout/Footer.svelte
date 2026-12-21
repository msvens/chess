<script lang="ts">
	/** Site footer: mellow-ui's `Footer` with the translated links. */
	import { Footer } from '@msvens/mellow-ui';
	import { language } from '$lib/stores/language.svelte';
	import { getTranslation } from '$lib/translations';

	let t = $derived(getTranslation(language.current).footer);
	let links = $derived([
		{ href: '/about', label: t.navigation.about },
		{ href: '/contact', label: t.navigation.contact },
		{ href: '/changelog', label: t.navigation.changelog }
	]);
</script>

<Footer {links} label={t.label} />
