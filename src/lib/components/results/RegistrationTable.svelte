<script lang="ts">
	import { Table } from '@msvens/mellow-ui';
	import { densityForRows } from '$lib/components/ui/tableDensity';
	/**
	 * The entry list, for a tournament that has not started.
	 * Ports `components/results/RegistrationTable.tsx`.
	 *
	 * No scores yet, so the columns are who has entered and their rating; the
	 * position column is the seed number, not a standing.
	 *
	 * The API hands the rows over in arbitrary order, so they are seeded here —
	 * by the same rating the Rating column shows, which is the order the official
	 * start list is in. See `$lib/results/seeding`.
	 */
	import type { TableColumn, TableDensity, TablePhoneDensity } from '@msvens/mellow-ui';
	import {
		formatPlayerName,
		formatRatingWithType,
		getPlayerRatingByAlgorithm,
		type TournamentEndResultDto
	} from '$lib/api';
	import { seedOrder } from '$lib/results/seeding';
	import { language } from '$lib/stores/language.svelte';
	import { getTranslation } from '$lib/translations';

	interface RegistrationTableProps {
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
	}

	let {
		results,
		rankingAlgorithm,
		loading = false,
		error,
		onRowClick,
		density,
		phoneDensity = 'micro',
		showRating = true
	}: RegistrationTableProps = $props();

	let t = $derived(getTranslation(language.current).pages.tournamentResults);
	let labels = $derived(t.registrationTable);

	const idOf = (row: TournamentEndResultDto) => row.playerInfo?.id ?? row.contenderId;

	let seeded = $derived(seedOrder(results, rankingAlgorithm));

	// The seed number is the row's position in the seeded order — there is no
	// field for it — so it is read from the index rather than added to the row,
	// which also keeps `onRowClick` handing back the untouched DTO.
	let order = $derived(new Map(seeded.map((row, i) => [idOf(row), i + 1])));

	let allColumns = $derived<TableColumn<TournamentEndResultDto>[]>([
		{
			id: 'pos',
			header: labels.pos,
			accessor: (row) => order.get(idOf(row)) ?? '-',
			noWrap: true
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
					: t.unknownPlayer
		},
		{
			id: 'club',
			header: labels.club,
			accessor: (row) => row.playerInfo?.club || '-',
			cellClass: 'max-w-[5.5rem] sm:max-w-none truncate sm:whitespace-normal'
		},
		{
			id: 'rating',
			header: labels.rating,
			accessor: (row) => {
				const { rating, ratingType } = getPlayerRatingByAlgorithm(
					row.playerInfo?.elo,
					rankingAlgorithm
				);
				return formatRatingWithType(rating, ratingType, language.current);
			},
			noWrap: true
		}
	]);
	let columns = $derived(
		showRating ? allColumns : allColumns.filter((column) => column.id !== 'rating')
	);
</script>

{#if loading}
	<p class="p-6 text-center text-gray-600 dark:text-gray-400">{labels.loadingRegistrations}</p>
{:else if error}
	<p class="p-6 text-center text-red-600 dark:text-red-400">{error}</p>
{:else}
	<Table
		data={seeded}
		{columns}
		empty={labels.noRegistrations}
		{onRowClick}
		getRowKey={(row) => idOf(row) ?? `row-${seeded.indexOf(row)}`}
		density={density ?? densityForRows(seeded.length)}
		{phoneDensity}
	/>
{/if}
