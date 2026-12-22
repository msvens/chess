<script lang="ts">
	import { Table } from '@msvens/mellow-ui';
	import { densityForRows } from '$lib/components/ui/tableDensity';
	/**
	 * Final standings for a team tournament.
	 * Ports `components/results/TeamFinalResultsTable.tsx`.
	 *
	 * Match points are the primary key and board points the secondary, which is
	 * the reverse of the individual table — hence the column order ending
	 * "…, pp, mp" rather than "…, points, qp".
	 */
	import type { TableColumn, TableDensity } from '@msvens/mellow-ui';
	import { isUnplaced, type TeamTournamentEndResultDto } from '$lib/api';
	import { teamNameOrId } from '$lib/results/teamNames';
	import { language } from '$lib/stores/language.svelte';
	import { getTranslation } from '$lib/translations';
	import { compareNames } from '$lib/utils/nameOrder';

	interface TeamFinalResultsTableProps {
		results: TeamTournamentEndResultDto[];
		loading?: boolean;
		error?: string;
		onRowClick?: (result: TeamTournamentEndResultDto) => void;
		density?: TableDensity;
	}

	let {
		results,
		loading = false,
		error,
		onRowClick,
		density
	}: TeamFinalResultsTableProps = $props();

	let labels = $derived(
		getTranslation(language.current).pages.tournamentResults.teamFinalResultsTable
	);

	// Built from the standings so a club fielding several teams gets Roman
	// numerals that match everywhere else in the group, and a school team gets
	// the name carried on its own row.
	let formatTeamName = $derived(teamNameOrId(results));

	let columns = $derived<TableColumn<TeamTournamentEndResultDto>[]>([
		{
			id: 'pos',
			header: labels.pos,
			// `place` is the NO_PLACE sentinel until the group produces standings.
			// Team rows carry no rating, so there is nothing to seed them by — a
			// dash is honest where a row number would imply a ranking.
			accessor: (row) => (isUnplaced(row) ? '-' : row.place),
			noWrap: true,
			sortValue: (row) => row.place
		},
		{
			id: 'team',
			header: labels.team,
			accessor: (row) => formatTeamName(row.contenderId, row.teamNumber),
			sortValue: (row) => formatTeamName(row.contenderId, row.teamNumber),
			compare: (a, b) =>
				compareNames(
					formatTeamName(a.contenderId, a.teamNumber),
					formatTeamName(b.contenderId, b.teamNumber)
				)
		},
		{
			id: 'sp',
			header: labels.sp,
			accessor: (row) => (row.wonGames || 0) + (row.drawGames || 0) + (row.lostGames || 0) || '-',
			align: 'center',
			noWrap: true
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
			id: 'pp',
			header: labels.pp,
			// Board points arrive with float noise and are only ever meaningful to
			// the half point.
			accessor: (row) =>
				row.secPoints !== undefined ? (Math.round(Number(row.secPoints) * 2) / 2).toFixed(1) : '-',
			align: 'center',
			noWrap: true,
			sortValue: (row) => Number(row.secPoints) || 0
		},
		{
			id: 'mp',
			header: labels.mp,
			accessor: (row) => (row.points !== undefined ? row.points.toFixed(2) : '-'),
			align: 'center',
			noWrap: true,
			// The Next app set `cellStyle: { fontWeight: 'medium' }` here, which is
			// not a valid CSS font-weight and never applied. Left unstyled so this
			// matches what the live site actually renders.
			sortValue: (row) => row.points ?? 0
		}
	]);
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
		getRowKey={(row) => `${row.contenderId}-${row.teamNumber}`}
		density={density ?? densityForRows(results.length)}
		phoneDensity="micro"
	/>
{/if}
