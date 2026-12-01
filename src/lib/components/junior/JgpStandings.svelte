<script lang="ts">
	/**
	 * The Stockholms JGP standings: division tabs, the tournament key, and one
	 * table per age class. Ports `components/junior/JgpStandings.tsx`.
	 *
	 * The standings are Stockholms Schackförbund's own, current season only, so
	 * there is no season to pick. The open series has a table per birth-year
	 * class; girls is one combined ranking, which arrives as a single unlabelled
	 * table.
	 *
	 * The table's Elo column reads the player cache; one batch fills it for every
	 * player in the division.
	 */
	import { untrack } from 'svelte';
	import { MediaQuery } from 'svelte/reactivity';
	import PageTitle from '$lib/components/layout/PageTitle.svelte';
	import Link from '$lib/components/ui/Link.svelte';
	import SelectableList from '$lib/components/ui/SelectableList.svelte';
	import JgpStandingsTable from './JgpStandingsTable.svelte';
	import JgpTournamentLegend from './JgpTournamentLegend.svelte';
	import {
		JGP_DIVISIONS,
		initialDivision,
		initialInfoColumn,
		saveDivision,
		saveInfoColumn,
		type JgpInfoColumn
	} from './juniorPrefs';
	import type { JgpDivision } from '$lib/api/sthlm';
	import { formatDay } from '$lib/dateFormat';
	import { JgpStandingsState } from '$lib/stores/jgpStandings.svelte';
	import { language } from '$lib/stores/language.svelte';
	import { playerCache } from '$lib/stores/playerCache.svelte';
	import { getTranslation } from '$lib/translations';

	const OFFICIAL_JGP_URL = 'https://www.stockholmsschack.se/juniortavlingar/#junior-grand-prix';

	const standings = new JgpStandingsState();

	let division = $state<JgpDivision>(initialDivision());
	let selectedAge = $state<string | null>(null);
	let infoColumn = $state<JgpInfoColumn>(initialInfoColumn());

	function selectInfoColumn(id: string | number) {
		infoColumn = id === 'born' ? 'born' : 'elo';
		saveInfoColumn(infoColumn);
	}

	let t = $derived(getTranslation(language.current).pages.junior);

	function selectDivision(next: JgpDivision) {
		division = next;
		saveDivision(next);
		selectedAge = null;
	}

	$effect(() => {
		const current = division;
		untrack(() => standings.load(current));
	});

	let tables = $derived(standings.tables);

	$effect(() => {
		const memberIds = tables?.flatMap((table) => table.rows.map((row) => row.memberId)) ?? [];
		if (memberIds.length === 0) return;
		const now = Date.now();
		untrack(() =>
			playerCache.fetchManyByDate(memberIds.map((playerId) => ({ playerId, date: now })))
		);
	});
	let active = $derived(
		tables?.find((table) => table.label === selectedAge) ?? tables?.[0] ?? null
	);
	let lastUpdated = $derived(
		standings.lastUpdated ? formatDay(new Date(standings.lastUpdated), language.current) : null
	);

	const phone = new MediaQuery('(max-width: 767px)');

	/**
	 * The age-class tabs as labelled upstream (`2006-2009`, `2013`, `2018 onward`),
	 * with the open-ended class as `2018+`, which needs no translating. On a phone
	 * every year keeps only its last two digits (`06–09`, `13`, `18+`), so all the
	 * classes fit on one line, even 360px wide.
	 */
	function ageLabel(label: string, short: boolean): string {
		const year = (full: string) => (short ? full.slice(2) : full);
		const onward = /^(\d{4}) onward$/.exec(label);
		if (onward) return `${year(onward[1])}+`;
		const range = /^(\d{4})-(\d{4})$/.exec(label);
		if (range) return short ? `${year(range[1])}–${year(range[2])}` : label;
		return /^\d{4}$/.test(label) ? year(label) : label;
	}

	const tabClasses = {
		selected: 'border-b-2 border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400',
		idle: 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
	} as const;
</script>

{#snippet tab(label: string, selected: boolean, select: () => void)}
	<button
		type="button"
		onclick={select}
		class="pb-2 text-sm font-medium transition-colors {selected
			? tabClasses.selected
			: tabClasses.idle}"
	>
		{label}
	</button>
{/snippet}

<PageTitle title={t.title} subtitleSnippet={subtitle} />

{#snippet subtitle()}
	{t.subtitle} ·
	<Link href={OFFICIAL_JGP_URL}>{t.officialPageLink}</Link>
{/snippet}

<div class="mb-4 flex gap-4 border-b border-gray-200 dark:border-gray-700">
	{#each JGP_DIVISIONS as candidate (candidate)}
		{@render tab(t.tabs[candidate], division === candidate, () => selectDivision(candidate))}
	{/each}
</div>

{#if standings.loading}
	<p class="py-8 text-gray-600 dark:text-gray-400">{t.loading}</p>
{:else if standings.error}
	<p class="py-8 text-red-600 dark:text-red-400">{t.error}: {standings.error}</p>
{:else if !active || active.rows.length === 0}
	<p class="py-8 text-gray-600 dark:text-gray-400">{t.noData}</p>
{:else}
	<div class="mb-8">
		<JgpTournamentLegend tournaments={standings.tournaments} />
		{#if lastUpdated}
			<p class="mt-2 text-sm text-gray-500 dark:text-gray-400">{t.lastUpdated} {lastUpdated}</p>
		{/if}
		<p class="mt-1 text-sm text-gray-500 dark:text-gray-400">{t.eloNote}</p>
	</div>

	{#if tables && tables.length > 1}
		<div class="mb-4 flex flex-wrap gap-x-4 gap-y-1 border-b border-gray-200 dark:border-gray-700">
			{#each tables as table (table.label)}
				{@render tab(
					ageLabel(table.label, phone.current),
					active.label === table.label,
					() => (selectedAge = table.label)
				)}
			{/each}
		</div>
	{/if}

	<div class="mb-2 flex justify-end">
		<div role="group" aria-label={t.infoColumn} class="w-fit">
			<SelectableList
				items={[
					{ id: 'elo', label: t.infoOptions.elo },
					{ id: 'born', label: t.infoOptions.born }
				]}
				selectedId={infoColumn}
				onSelect={selectInfoColumn}
				placeholder={t.infoColumn}
				variant="dropdown"
				density="compact"
			/>
		</div>
	</div>

	<JgpStandingsTable table={active} tournaments={standings.tournaments} {infoColumn} />
{/if}
