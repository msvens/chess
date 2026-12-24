<script lang="ts">
	/**
	 * The strip of round tabs above a round's results, each with its date under
	 * it. mellow-ui's Tabs scrolls it sideways on a phone, keeping the active
	 * round in view.
	 */
	import { Tabs } from '@msvens/mellow-ui';
	import { language } from '$lib/stores/language.svelte';
	import { getTranslation } from '$lib/translations';

	interface RoundTabsProps {
		rounds: number[];
		activeRound: number | null;
		/** The date shown under a round; empty for none. */
		dateOf: (round: number) => string;
		onSelect: (round: number) => void;
	}

	let { rounds, activeRound, dateOf, onSelect }: RoundTabsProps = $props();

	let tr = $derived(getTranslation(language.current).pages.tournamentResults.roundByRound);
</script>

<Tabs
	items={rounds.map((round) => ({
		value: round,
		label: `${tr.round} ${round}`,
		sublabel: dateOf(round) || undefined
	}))}
	value={activeRound ?? undefined}
	onchange={onSelect}
	label={tr.rounds}
	compact
/>
