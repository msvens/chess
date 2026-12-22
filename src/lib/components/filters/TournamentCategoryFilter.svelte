<script lang="ts">
	/** Team / individual / all. Ports `components/filters/TournamentCategoryFilter.tsx`. */
	import { Select } from '@msvens/mellow-ui';
	import { language } from '$lib/stores/language.svelte';
	import { getTranslation } from '$lib/translations';
	import { categoryItems } from './filterItems';
	import { toSelectOptions } from '$lib/components/ui/listItems';
	import type { CategoryCounts, TournamentCategory } from '$lib/utils/tournamentFilters';

	interface Props {
		selected: TournamentCategory;
		onSelect: (value: TournamentCategory) => void;
		counts?: CategoryCounts;
		/** Less padding, for rows of filters. */
		compact?: boolean;
		showLabel?: boolean;
	}

	let { selected, onSelect, counts, compact = false, showLabel = true }: Props = $props();

	let t = $derived(getTranslation(language.current));
	let items = $derived(categoryItems(t, counts));
</script>

<Select
	options={toSelectOptions(items)}
	value={selected}
	onchange={(id) => onSelect(id as TournamentCategory)}
	label={showLabel ? t.components.tournamentCategoryFilter.label : undefined}
	placeholder={t.components.selectableList.selectPlaceholder}
	{compact}
	class="w-auto"
/>
