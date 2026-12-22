<script lang="ts">
	/** Allsvenskan, Schackfyran and the rest. Ports `components/filters/TournamentTypeFilter.tsx`. */
	import { Select } from '@msvens/mellow-ui';
	import { language } from '$lib/stores/language.svelte';
	import { getTranslation } from '$lib/translations';
	import { typeItems } from './filterItems';
	import { toSelectOptions } from '$lib/components/ui/listItems';
	import type { TypeCounts } from '$lib/utils/tournamentFilters';

	interface Props {
		selected: number | null;
		onSelect: (value: number | null) => void;
		counts?: TypeCounts;
		/** Less padding, for rows of filters. */
		compact?: boolean;
		showLabel?: boolean;
	}

	let { selected, onSelect, counts, compact = false, showLabel = true }: Props = $props();

	let t = $derived(getTranslation(language.current));
	let items = $derived(typeItems(t, counts));
</script>

<Select
	options={toSelectOptions(items)}
	value={selected ?? 'all'}
	onchange={(id) => onSelect(id === 'all' ? null : Number(id))}
	label={showLabel ? t.components.tournamentTypeFilter.label : undefined}
	placeholder={t.components.selectableList.selectPlaceholder}
	{compact}
	class="w-auto"
/>
