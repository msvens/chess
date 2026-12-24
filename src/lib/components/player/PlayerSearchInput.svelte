<script lang="ts">
	/**
	 * Search for a player by name, and pick one from the results.
	 * Ports `components/PlayerSearchInput.tsx`.
	 *
	 * mellow-ui's SearchPicker, fed by SSF's name search. Not type-ahead: the
	 * search runs on Enter or the button. Every string is a prop.
	 */
	import { SearchPicker } from '@msvens/mellow-ui';
	import { PlayerService, formatPlayerName, type PlayerInfoDto } from '$lib/api';

	interface PlayerSearchInputProps {
		onSelect: (player: PlayerInfoDto) => void;
		placeholder: string;
		searchLabel: string;
		/** Shown when the search returns nobody, and when it fails. */
		noResultsMessage: string;
		label?: string;
		/** Standing hint under the field, e.g. how to type a name. */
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
	}: PlayerSearchInputProps = $props();

	const players = new PlayerService();

	/**
	 * A typed query as the API wants it.
	 *
	 * Split on the *first* space: what precedes it is the first name, everything
	 * after is the surname — so "Anna Maria Svensson" searches for a first name
	 * of "Anna". With no space at all the whole string is the surname, which is
	 * the common case: people search by surname.
	 */
	function nameParts(raw: string): { firstName: string; lastName: string } {
		const trimmed = raw.trim();
		const space = trimmed.indexOf(' ');
		if (space === -1) return { firstName: '', lastName: trimmed };
		return { firstName: trimmed.slice(0, space), lastName: trimmed.slice(space + 1) };
	}

	/** The SDK resolves with a status rather than throwing, so a failure finds nobody. */
	async function search(text: string): Promise<PlayerInfoDto[]> {
		const { firstName, lastName } = nameParts(text);
		const response = await players.searchPlayer(firstName, lastName);
		return response.status === 200 ? (response.data ?? []) : [];
	}

	const nameOf = (player: PlayerInfoDto) =>
		formatPlayerName(player.firstName, player.lastName, player.elo?.title);
</script>

<SearchPicker
	{search}
	getKey={(player) => player.id}
	optionLabel={nameOf}
	optionDetail={(player) => player.club || undefined}
	onselect={onSelect}
	{label}
	{placeholder}
	hint={helperText}
	labels={{ search: searchLabel, noResults: noResultsMessage, error: noResultsMessage }}
	{compact}
	class={fullWidth ? undefined : 'w-auto'}
/>
