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
	 * The table's Elo column reads the player cache, filled for the table on
	 * screen only, and only while that column shows. A division has hundreds of
	 * players, and asking for all of them at once once overwhelmed SSF.
	 */
	import { untrack } from 'svelte';
	import { MediaQuery } from 'svelte/reactivity';
	import PageTitle from '$lib/components/layout/PageTitle.svelte';
	import { Link, Notice, Select, Tabs } from '@msvens/mellow-ui';
	import { toSelectOptions } from '$lib/components/ui/listItems';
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
	let active = $derived(
		tables?.find((table) => table.label === selectedAge) ?? tables?.[0] ?? null
	);

	$effect(() => {
		if (infoColumn !== 'elo') return;
		const memberIds = active?.rows.map((row) => row.memberId) ?? [];
		if (memberIds.length === 0) return;
		const now = Date.now();
		untrack(() =>
			playerCache.fetchManyByDate(memberIds.map((playerId) => ({ playerId, date: now })))
		);
	});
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
</script>

<PageTitle title={t.title} subtitleSnippet={subtitle} />

{#snippet subtitle()}
	{t.subtitle} ·
	<Link href={OFFICIAL_JGP_URL}>{t.officialPageLink}</Link>
{/snippet}

<Tabs
	items={JGP_DIVISIONS.map((candidate) => ({ value: candidate, label: t.tabs[candidate] }))}
	value={division}
	onchange={selectDivision}
	label={t.tabsLabel}
	class="mb-4"
/>

{#if standings.loading}
	<Notice variant="line" align="start">{t.loading}</Notice>
{:else if standings.error}
	<Notice variant="line" tone="error" align="start">{t.error}: {standings.error}</Notice>
{:else if !active || active.rows.length === 0}
	<Notice variant="line" align="start">{t.noData}</Notice>
{:else}
	<div class="mb-8">
		<JgpTournamentLegend tournaments={standings.tournaments} />
		{#if lastUpdated}
			<p class="mt-2 text-sm text-fg-muted">{t.lastUpdated} {lastUpdated}</p>
		{/if}
		<p class="mt-1 text-sm text-fg-muted">{t.eloNote}</p>
	</div>

	{#if tables && tables.length > 1}
		<Tabs
			items={tables.map((table) => ({
				value: table.label,
				label: ageLabel(table.label, phone.current)
			}))}
			value={active.label}
			onchange={(age) => (selectedAge = age)}
			label={t.ageTabsLabel}
			compact
			class="mb-4"
		/>
	{/if}

	<div class="mb-2 flex justify-end">
		<div role="group" aria-label={t.infoColumn} class="w-fit">
			<Select
				options={toSelectOptions([
					{ id: 'elo', label: t.infoOptions.elo },
					{ id: 'born', label: t.infoOptions.born }
				])}
				value={infoColumn}
				onchange={selectInfoColumn}
				placeholder={t.infoColumn}
				compact
				class="w-auto"
			/>
		</div>
	</div>

	<JgpStandingsTable table={active} tournaments={standings.tournaments} {infoColumn} />
{/if}
