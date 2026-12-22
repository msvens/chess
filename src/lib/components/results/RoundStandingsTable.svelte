<script lang="ts">
	import { Table } from '@msvens/mellow-ui';
	import { densityForRows } from '$lib/components/ui/tableDensity';
	/**
	 * Standings as they stood after a given round.
	 * Ports `components/results/RoundStandingsTable.tsx`.
	 *
	 * Mirrors FinalResultsTable's columns but reads round snapshots: `points` are
	 * exact, while `qualityPoints` are the SDK's indicative tie-break estimate —
	 * hence the `≈` on that header and the caveat the page renders.
	 */
	import type { TableColumn, TableDensity, TablePhoneDensity } from '@msvens/mellow-ui';
	import {
		formatPlayerName,
		formatRatingWithType,
		getPlayerRatingByAlgorithm,
		type PlayerInfoDto,
		type RoundStandingRow
	} from '$lib/api';
	import { formatQualityPoints } from '$lib/results/formatResult';
	import { language } from '$lib/stores/language.svelte';
	import { getTranslation } from '$lib/translations';
	import { compareNames } from '$lib/utils/nameOrder';

	interface RoundStandingsTableProps {
		/** Rows for one round, already sorted best-first by the SDK. */
		rows: RoundStandingRow[];
		/** Built from the official standings' embedded player info. */
		playerMap: Map<number, PlayerInfoDto>;
		rankingAlgorithm?: number | null;
		onRowClick?: (row: RoundStandingRow) => void;
		density?: TableDensity;
		/** Phones: 10px unless told otherwise. */
		phoneDensity?: TablePhoneDensity;
		/** Off in a group that isn't Elo-rated, where a rating means nothing. */
		showRating?: boolean;
		/**
		 * Contender id -> rank within the shown subset, rendered "1 (6)". Snapshot
		 * ranks legitimately tie, so the supplied map uses standard competition
		 * ranking.
		 */
		subsetRank?: ReadonlyMap<number, number>;
	}

	let {
		rows,
		playerMap,
		rankingAlgorithm,
		onRowClick,
		density,
		phoneDensity = 'micro',
		showRating = true,
		subsetRank
	}: RoundStandingsTableProps = $props();

	let t = $derived(getTranslation(language.current).pages.tournamentResults);
	let labels = $derived(t.finalResultsTable);

	const playerOf = (row: RoundStandingRow) => playerMap.get(row.contenderId);
	/** The name as it sorts: surname first, so a column of names reads like a register. */
	const surnameFirst = (row: RoundStandingRow) => {
		const player = playerOf(row);
		return player ? `${player.lastName} ${player.firstName}` : '';
	};
	const ratingOf = (row: RoundStandingRow) =>
		getPlayerRatingByAlgorithm(playerOf(row)?.elo, rankingAlgorithm);

	let allColumns = $derived<TableColumn<RoundStandingRow>[]>([
		{
			id: 'pos',
			header: labels.pos,
			accessor: (row) => {
				const rank = subsetRank?.get(row.contenderId);
				return rank == null ? row.rank : `${rank} (${row.rank})`;
			},
			noWrap: true,
			sortValue: (row) => subsetRank?.get(row.contenderId) ?? row.rank
		},
		{
			id: 'name',
			header: labels.name,
			// On a phone, long names wrap (balanced over two lines) to leave room for
			// the club. A rem cap, not ch, so it holds whatever the table's text size.
			cellClass: 'max-w-[6.5rem] sm:max-w-none text-balance',
			accessor: (row) => {
				const player = playerOf(row);
				return player
					? formatPlayerName(player.firstName, player.lastName, player.elo?.title)
					: t.unknownPlayer;
			},
			sortValue: surnameFirst,
			compare: (a, b) => compareNames(surnameFirst(a), surnameFirst(b))
		},
		{
			id: 'club',
			header: labels.club,
			accessor: (row) => playerOf(row)?.club || '-',
			cellClass: 'max-w-[5.5rem] sm:max-w-none truncate sm:whitespace-normal',
			sortValue: (row) => playerOf(row)?.club || '',
			compare: (a, b) => compareNames(playerOf(a)?.club || '', playerOf(b)?.club || '')
		},
		{
			id: 'ranking',
			header: labels.ranking,
			accessor: (row) => {
				const { rating, ratingType } = ratingOf(row);
				return formatRatingWithType(rating, ratingType, language.current);
			},
			noWrap: true,
			sortValue: (row) => ratingOf(row).rating ?? 0
		},
		{
			id: 'gp',
			header: labels.gp,
			accessor: (row) => row.gamesPlayed || '-',
			align: 'center',
			noWrap: true,
			headerClass: 'hidden sm:table-cell',
			cellClass: 'hidden sm:table-cell'
		},
		{ id: 'won', header: labels.won, accessor: (row) => row.wins, align: 'center', noWrap: true },
		{
			id: 'draw',
			header: labels.draw,
			accessor: (row) => row.draws,
			align: 'center',
			noWrap: true
		},
		{
			id: 'lost',
			header: labels.lost,
			accessor: (row) => row.losses,
			align: 'center',
			noWrap: true
		},
		{
			id: 'points',
			header: labels.points,
			accessor: (row) => row.points,
			align: 'center',
			noWrap: true,
			// The Next app set `cellStyle: { fontWeight: 'medium' }` here, which is
			// not a valid CSS font-weight and never applied. Left unstyled so this
			// matches what the live site actually renders.
			sortValue: (row) => row.points
		},
		{
			id: 'qp',
			header: labels.qp,
			accessor: (row) =>
				row.qualityPoints != null ? formatQualityPoints(Number(row.qualityPoints)) : '-',
			align: 'center',
			noWrap: true,
			sortValue: (row) => row.qualityPoints ?? 0
		}
	]);
	let columns = $derived(
		showRating ? allColumns : allColumns.filter((column) => column.id !== 'ranking')
	);
</script>

<Table
	data={rows}
	{columns}
	empty={labels.noResults}
	{onRowClick}
	getRowKey={(row) => row.contenderId ?? `row-${rows.indexOf(row)}`}
	density={density ?? densityForRows(rows.length)}
	{phoneDensity}
/>
