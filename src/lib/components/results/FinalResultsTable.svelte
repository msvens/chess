<script lang="ts">
	import { Table } from '@msvens/mellow-ui';
	import { densityForRows } from '$lib/components/ui/tableDensity';
	/**
	 * Final standings for an individual tournament.
	 * Ports `components/results/FinalResultsTable.tsx`.
	 */
	import type { TableColumn, TableDensity, TablePhoneDensity } from '@msvens/mellow-ui';
	import {
		formatPlayerName,
		formatRatingWithType,
		getPlayerRatingByAlgorithm,
		isUnplaced,
		type TournamentEndResultDto
	} from '$lib/api';
	import { formatQualityPoints } from '$lib/results/formatResult';
	import { language } from '$lib/stores/language.svelte';
	import { getTranslation } from '$lib/translations';
	import { compareNames } from '$lib/utils/nameOrder';

	interface FinalResultsTableProps {
		results: TournamentEndResultDto[];
		rankingAlgorithm?: number | null;
		loading?: boolean;
		error?: string;
		onRowClick?: (result: TournamentEndResultDto) => void;
		density?: TableDensity;
		/** Phones: 10px unless told otherwise. */
		phoneDensity?: TablePhoneDensity;
		/** Off in a group that isn't Elo-rated, where a rating means nothing. */
		showRating?: boolean;
		/**
		 * Contender id -> 1-based rank within the currently-shown subset. When the
		 * results have been filtered (e.g. to women only), the placement column
		 * shows that rank with the official overall place in parentheses — "1 (6)" —
		 * so a prize list reads top-down while the true standing stays visible. A
		 * map rather than a row index because the table re-sorts internally.
		 */
		subsetRank?: ReadonlyMap<number, number>;
	}

	let {
		results,
		rankingAlgorithm,
		loading = false,
		error,
		onRowClick,
		density,
		phoneDensity = 'micro',
		showRating = true,
		subsetRank
	}: FinalResultsTableProps = $props();

	let t = $derived(getTranslation(language.current).pages.tournamentResults);
	let labels = $derived(t.finalResultsTable);

	const idOf = (row: TournamentEndResultDto) => row.playerInfo?.id ?? row.contenderId;
	const rankOf = (row: TournamentEndResultDto) => subsetRank?.get(idOf(row));
	/** The name as it sorts: surname first, so a column of names reads like a register. */
	const surnameFirst = (row: TournamentEndResultDto) =>
		row.playerInfo ? `${row.playerInfo.lastName} ${row.playerInfo.firstName}` : '';

	let allColumns = $derived<TableColumn<TournamentEndResultDto>[]>([
		{
			id: 'pos',
			header: labels.pos,
			accessor: (row) => {
				// An unplaced row means the group has no standings; the page routes
				// those to the seeded start list instead, so this is a backstop that
				// keeps the NO_PLACE sentinel from ever reaching the screen.
				const place = isUnplaced(row) ? '-' : row.place;
				const rank = rankOf(row);
				return rank == null ? place : `${rank} (${place})`;
			},
			noWrap: true,
			sortValue: (row) => rankOf(row) ?? row.place
		},
		{
			id: 'name',
			header: labels.name,
			// On a phone, long names wrap (balanced over two lines) to leave room for
			// the club. A rem cap, not ch, so it holds whatever the table's text size.
			cellClass: 'max-w-[6.5rem] sm:max-w-none text-balance',
			accessor: (row) =>
				row.playerInfo
					? formatPlayerName(
							row.playerInfo.firstName,
							row.playerInfo.lastName,
							row.playerInfo.elo?.title
						)
					: t.unknownPlayer,
			sortValue: surnameFirst,
			compare: (a, b) => compareNames(surnameFirst(a), surnameFirst(b))
		},
		{
			id: 'club',
			header: labels.club,
			accessor: (row) => row.playerInfo?.club || '-',
			// Club names are long and the least important column on a phone; cut them
			// with an ellipsis rather than let them push the score columns off-screen.
			cellClass: 'max-w-[5.5rem] sm:max-w-none truncate sm:whitespace-normal',
			sortValue: (row) => row.playerInfo?.club || '',
			compare: (a, b) => compareNames(a.playerInfo?.club || '', b.playerInfo?.club || '')
		},
		{
			id: 'ranking',
			header: labels.ranking,
			accessor: (row) => {
				const { rating, ratingType } = getPlayerRatingByAlgorithm(
					row.playerInfo?.elo,
					rankingAlgorithm
				);
				return formatRatingWithType(rating, ratingType, language.current);
			},
			noWrap: true,
			sortValue: (row) =>
				getPlayerRatingByAlgorithm(row.playerInfo?.elo, rankingAlgorithm).rating ?? 0
		},
		{
			id: 'gp',
			header: labels.gp,
			accessor: (row) => (row.wonGames || 0) + (row.drawGames || 0) + (row.lostGames || 0) || '-',
			align: 'center',
			noWrap: true,
			// Games played is derivable from won/draw/lost, so it is the first to go.
			headerClass: 'hidden sm:table-cell',
			cellClass: 'hidden sm:table-cell'
		},
		{
			id: 'won',
			header: labels.won,
			accessor: (row) => row.wonGames ?? '-',
			align: 'center',
			noWrap: true
		},
		{
			id: 'draw',
			header: labels.draw,
			accessor: (row) => row.drawGames ?? '-',
			align: 'center',
			noWrap: true
		},
		{
			id: 'lost',
			header: labels.lost,
			accessor: (row) => row.lostGames ?? '-',
			align: 'center',
			noWrap: true
		},
		{
			id: 'points',
			header: labels.points,
			accessor: (row) => row.points ?? '-',
			align: 'center',
			noWrap: true,
			// The Next app set `cellStyle: { fontWeight: 'medium' }` here, which is
			// not a valid CSS font-weight and never applied. Left unstyled so this
			// matches what the live site actually renders.
			sortValue: (row) => row.points ?? 0
		},
		{
			id: 'qp',
			header: labels.qp,
			// The quality points without the packed tie-breaks; see `formatQualityPoints`.
			accessor: (row) =>
				row.secPoints !== undefined ? formatQualityPoints(Number(row.secPoints)) : '-',
			align: 'center',
			noWrap: true,
			sortValue: (row) => Number(row.secPoints) || 0
		}
	]);
	let columns = $derived(
		showRating ? allColumns : allColumns.filter((column) => column.id !== 'ranking')
	);
</script>

{#if loading}
	<p class="p-6 text-center text-gray-600 dark:text-gray-400">{labels.loadingResults}</p>
{:else if error}
	<p class="p-6 text-center text-red-600 dark:text-red-400">{error}</p>
{:else}
	<Table
		data={results}
		{columns}
		empty={labels.noResults}
		{onRowClick}
		getRowKey={(row) => idOf(row) ?? `row-${results.indexOf(row)}`}
		density={density ?? densityForRows(results.length)}
		{phoneDensity}
	/>
{/if}
