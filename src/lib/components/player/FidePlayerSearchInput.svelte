<script lang="ts">
	/**
	 * Search FIDE's rating list by name, and pick one of the hits.
	 * Ports `components/FidePlayerSearchInput.tsx`.
	 *
	 * The twin of `PlayerSearchInput`: mellow-ui's SearchPicker with a different
	 * upstream (mfide takes one free-text query rather than SSF's first/last name
	 * pair) and a different detail (country and rating, not the club).
	 */
	import { SearchPicker } from '@msvens/mellow-ui';
	import { fideService, type MfidePlayer } from '$lib/api';
	import { formatFideTitledName } from '$lib/fideNames';

	interface FidePlayerSearchInputProps {
		onSelect: (player: MfidePlayer) => void;
		placeholder: string;
		searchLabel: string;
		/** Shown when the search returns nobody, and when it fails. */
		noResultsMessage: string;
		label?: string;
		/** Standing hint under the field. */
		helperText?: string;
		compact?: boolean;
		fullWidth?: boolean;
	}

	let {
		onSelect,
		placeholder,
		searchLabel,
		noResultsMessage,
		label,
		helperText,
		compact = false,
		fullWidth = false
	}: FidePlayerSearchInputProps = $props();

	/** The SDK resolves with a status rather than throwing, so a failure finds nobody. */
	async function search(text: string): Promise<MfidePlayer[]> {
		const response = await fideService.searchPlayers(text.trim());
		return response.status === 200 ? (response.data ?? []) : [];
	}
</script>

<SearchPicker
	{search}
	getKey={(player) => player.fideId}
	optionLabel={formatFideTitledName}
	optionDetail={(player) =>
		`${player.country}${player.standard ? ` • ${player.standard.rating}` : ''}`}
	onselect={onSelect}
	{label}
	{placeholder}
	hint={helperText}
	labels={{ search: searchLabel, noResults: noResultsMessage, error: noResultsMessage }}
	{compact}
	class={fullWidth ? undefined : 'w-auto'}
/>
