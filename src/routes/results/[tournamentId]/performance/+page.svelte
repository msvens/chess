<script lang="ts">
	/**
	 * Every player of every group in the tournament, ranked by performance —
	 * resultat.schack.se's "Individuella resultat". Loaded only when opened: it
	 * needs every group's results and, for a multi-month event, historical
	 * ratings.
	 */
	import { page } from '$app/state';
	import NotFound from '$lib/components/layout/NotFound.svelte';
	import PageLayout from '$lib/components/layout/PageLayout.svelte';
	import { Link } from '@msvens/mellow-ui';
	import IndividualPerformanceTable from '$lib/components/results/IndividualPerformanceTable.svelte';
	import { IndividualPerformanceState } from '$lib/stores/individualPerformance.svelte';
	import { language } from '$lib/stores/language.svelte';
	import { getTranslation } from '$lib/translations';
	import PageHead from '$lib/components/layout/PageHead.svelte';

	const list = new IndividualPerformanceState();

	let t = $derived(getTranslation(language.current));
	let tr = $derived(t.pages.tournamentResults);
	let ip = $derived(tr.individualPerformance);

	let tournamentId = $derived(Number.parseInt(page.params.tournamentId ?? '', 10));
	let validId = $derived(Number.isFinite(tournamentId));

	$effect(() => {
		if (validId) list.load(tournamentId);
	});
</script>

<PageHead
	title={list.tournament ? `${ip.title} · ${list.tournament.name}` : ip.title}
	description={list.tournament
		? t.seo.performance.replace('{tournament}', list.tournament.name)
		: undefined}
/>

<PageLayout fullScreen maxWidth="5xl">
	{#if !validId || list.notFound}
		<NotFound title={t.notFound.tournament} />
	{:else if list.failed}
		<div class="text-center text-lg text-fg-muted">
			{tr.errors.tournamentFetchFailed}
		</div>
	{:else if list.tournament}
		<div class="mb-6">
			<h1 class="mb-2 text-2xl font-light text-fg md:text-3xl">
				{list.tournament.name}
			</h1>
			<div class="flex flex-wrap gap-4 text-sm text-fg-muted">
				<span>{list.tournament.start} - {list.tournament.end}</span>
				{#if list.tournament.city}<span>{list.tournament.city}</span>{/if}
			</div>
			<div class="mt-3 text-sm">
				<Link href="/results/{tournamentId}" color="link">{ip.backToResults}</Link>
			</div>
		</div>

		<h2 class="mb-4 text-xl font-semibold text-fg">{ip.title}</h2>

		{#if !list.available}
			<p class="text-fg-muted">{ip.notAvailable}</p>
		{:else if list.loading}
			<p class="text-fg-muted">
				{ip.loadingRatings
					.replace('{done}', String(list.fetched))
					.replace('{total}', String(list.total))}
			</p>
		{:else}
			<IndividualPerformanceTable
				rows={list.rows}
				{tournamentId}
				playerOf={(playerId) => list.playerOf(playerId)}
				clubOf={(playerId) => list.clubOf(playerId)}
			/>
		{/if}
	{:else if !list.loading}
		<div class="text-center text-lg text-fg-muted">{tr.notFound}</div>
	{/if}
</PageLayout>
