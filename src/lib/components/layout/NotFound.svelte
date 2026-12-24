<script lang="ts">
	/**
	 * What a visitor sees instead of a page that isn't there: a wrong URL, or an
	 * id that matches nothing. Every not-found and the error page use this, so
	 * none of them is ever blank and each offers a way onward.
	 *
	 * Without props it is the generic "we couldn't find the page", linking home;
	 * a page passes its own title and a nearer link ("back to the standings").
	 *
	 * It also tells search engines not to index the address. The site answers
	 * every path with the app (a 200), so without this a missing player or a
	 * mistyped URL would be indexed as a real page.
	 */
	import { Link } from '@msvens/mellow-ui';
	import { language } from '$lib/stores/language.svelte';
	import { getTranslation } from '$lib/translations';

	interface NotFoundProps {
		title?: string;
		message?: string;
		href?: string;
		linkLabel?: string;
	}

	let { title, message, href = '/', linkLabel }: NotFoundProps = $props();

	let t = $derived(getTranslation(language.current).notFound);
</script>

<svelte:head>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="text-center">
	<div class="rounded-lg border border-line bg-surface p-8">
		<h1 class="mb-4 text-2xl font-semibold text-fg">
			{title ?? t.title}
		</h1>
		{#if message !== undefined || title === undefined}
			<p class="mb-6 text-lg text-fg-muted">{message ?? t.message}</p>
		{/if}
		<Link {href}>{linkLabel ?? t.home}</Link>
	</div>
</div>
