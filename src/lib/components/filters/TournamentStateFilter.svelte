<script lang="ts">
	/** Registration / in progress / finished. Ports `components/filters/TournamentStateFilter.tsx`. */
	import { Select } from '@msvens/mellow-ui';
	import { language } from '$lib/stores/language.svelte';
	import { getTranslation } from '$lib/translations';
	import { stateItems } from './filterItems';
	import { toSelectOptions } from '$lib/components/ui/listItems';
	import type { StateCounts } from '$lib/utils/tournamentFilters';

	interface Props {
		selected: number | null;
		onSelect: (value: number | null) => void;
		counts?: StateCounts;
		/** Less padding, for rows of filters. */
		compact?: boolean;
		showLabel?: boolean;
	}

	let { selected, onSelect, counts, compact = false, showLabel = true }: Props = $props();

	let t = $derived(getTranslation(language.current));
	let items = $derived(stateItems(t, counts));
</script>

<Select
	options={toSelectOptions(items)}
	value={selected ?? 'all'}
	onchange={(id) => onSelect(id === 'all' ? null : Number(id))}
	label={showLabel ? t.components.tournamentStateFilter.label : undefined}
	placeholder={t.components.selectableList.selectPlaceholder}
	{compact}
	class="w-auto"
/>
