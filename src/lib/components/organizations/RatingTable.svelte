<script lang="ts">
	import { Table } from '@msvens/mellow-ui';
	/**
	 * A rating list: players ranked by the selected rating type.
	 * Ports `components/RatingTable.tsx`.
	 *
	 * Used by the federation, district and club rating pages, which differ only in
	 * which service call fills `players`.
	 */
	import { goto } from '$app/navigation';
	import type { TableColumn, TablePageLabels } from '@msvens/mellow-ui';
	import { RatingType, type PlayerInfoDto } from '$lib/api';
	import { language } from '$lib/stores/language.svelte';
	import { getTranslation } from '$lib/translations';

	interface RatingTableProps {
		players: PlayerInfoDto[];
		ratingType: RatingType;
		loading: boolean;
		/** Shown instead of the table when the list could not be fetched. */
		error?: string;
	}

	let { players, ratingType, loading, error }: RatingTableProps = $props();

	let t = $derived(getTranslation(language.current));
	let labels = $derived(t.pages.organizations.ratingList);
	let pageLabels = $derived.by((): TablePageLabels => {
		const { showing, of, players, pages, previous, next } = t.pages.organizations.pagination;
		return {
			pages,
			previous,
			next,
			// Reads as before: "Visar 1-50 av 3334 spelare".
			range: (first, last, total) => `${showing} ${first}-${last} ${of} ${total} ${players}`
		};
	});

	interface RankedPlayer extends PlayerInfoDto {
		rank: number;
	}

	function ratingOf(player: PlayerInfoDto): number {
		switch (ratingType) {
			case RatingType.STANDARD:
				return player.elo?.rating || 0;
			case RatingType.RAPID:
				return player.elo?.rapidRating || 0;
			case RatingType.BLITZ:
				return player.elo?.blitzRating || 0;
			default:
				return 0;
		}
	}

	// The API returns the list unordered for our purposes, so rank is assigned here
	// rather than trusted from upstream.
	let ranked = $derived<RankedPlayer[]>(
		[...players]
			.sort((a, b) => ratingOf(b) - ratingOf(a))
			.map((player, i) => ({ ...player, rank: i + 1 }))
	);

	let columns = $derived<TableColumn<RankedPlayer>[]>([
		{ id: 'rank', header: labels.tableHeaders.rank, accessor: 'rank', noWrap: true },
		{
			id: 'title',
			header: labels.tableHeaders.title,
			accessor: (p) => p.elo?.title || '',
			noWrap: true
		},
		{ id: 'firstName', header: labels.tableHeaders.firstName, accessor: 'firstName' },
		{ id: 'lastName', header: labels.tableHeaders.lastName, accessor: 'lastName' },
		{
			id: 'rating',
			header: labels.tableHeaders.rating,
			// 0 means unrated at this date, which reads better as a dash.
			accessor: (p) => ratingOf(p) || '-',
			noWrap: true
		}
	]);
</script>

{#if loading}
	<p class="p-6 text-center text-gray-600 dark:text-gray-400">{labels.loading}</p>
{:else if error}
	<p class="p-6 text-center text-red-600 dark:text-red-400">{error}</p>
{:else}
	<Table
		data={ranked}
		{columns}
		empty={labels.noPlayers}
		onRowClick={(player) => player.id && goto(`/players/${player.id}`)}
		getRowKey={(player) => player.id ?? `row-${ranked.indexOf(player)}`}
		pageSize={50}
		{pageLabels}
		density="compact"
		phoneDensity="micro"
	/>
{/if}
