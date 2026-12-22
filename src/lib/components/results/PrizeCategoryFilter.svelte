<script lang="ts">
	/**
	 * Dropdown over one prize type's categories, e.g. "Rating prizes: R1 (1575–1718)".
	 * Ports `components/results/PrizeCategoryFilter.tsx`.
	 *
	 * Renders nothing when the group offers no categories of this type — a group
	 * typically has one or two of the five, so most of these are absent.
	 */
	import { Select } from '@msvens/mellow-ui';
	import { prizeCategoryLabel } from '$lib/results/prizeCategories';
	import type { PrizeCategoryDto } from '$lib/api';
	import { toSelectOptions } from '$lib/components/ui/listItems';

	/** SelectableList needs a concrete id, so "no selection" gets a sentinel. */
	const ALL_PRIZES = 'all';

	interface PrizeCategoryFilterProps {
		/** Categories of one prize type, already filtered and sorted. */
		categories: PrizeCategoryDto[];
		/** Selected category id, or null when showing everyone. */
		selectedId: number | null;
		onSelect: (categoryId: number | null) => void;
		title: string;
		/** Label for the clear-selection entry, e.g. "Alla". */
		allLabel: string;
		/** Less padding, for rows of filters. */
		compact?: boolean;
	}

	let {
		categories,
		selectedId,
		onSelect,
		title,
		allLabel,
		compact = false
	}: PrizeCategoryFilterProps = $props();

	let items = $derived([
		{ id: ALL_PRIZES, label: allLabel },
		...categories.map((c) => ({ id: c.id, label: prizeCategoryLabel(c) }))
	]);
</script>

{#if categories.length > 0}
	<!-- `placeholder` never actually shows: the sentinel id means something is
	     always selected. `allLabel` is what an empty selection would mean. -->
	<Select
		options={toSelectOptions(items)}
		value={selectedId ?? ALL_PRIZES}
		onchange={(id) => onSelect(id === ALL_PRIZES ? null : (id as number))}
		{title}
		placeholder={allLabel}
		{compact}
		class="w-auto"
	/>
{/if}
