<script lang="ts">
	/**
	 * Pick a district, optionally showing how many items each holds.
	 * Ports `components/DistrictFilter.tsx`.
	 */
	import { Select } from '@msvens/mellow-ui';
	import { getOrganizationsState } from '$lib/stores/organizations.svelte';
	import { language } from '$lib/stores/language.svelte';
	import { getTranslation } from '$lib/translations';
	import { districtItems, toDistrictId, toDistrictListId, type DistrictCount } from './filterItems';
	import { toSelectOptions } from '$lib/components/ui/listItems';

	interface DistrictFilterProps {
		/** null is "all"; -1 is the Övriga bucket. */
		selectedDistrictId: number | null;
		onSelect: (districtId: number | null) => void;
		/** Less padding, for rows of filters. */
		compact?: boolean;
		showLabel?: boolean;
		/** Supply to show counts and hide districts with nothing in them. */
		districtCounts?: DistrictCount[];
		totalCount?: number;
	}

	let {
		selectedDistrictId,
		onSelect,
		compact = false,
		showLabel = true,
		districtCounts,
		totalCount
	}: DistrictFilterProps = $props();

	const organizations = getOrganizationsState();

	let t = $derived(getTranslation(language.current));
	let items = $derived(districtItems(t, organizations.districts, districtCounts, totalCount));
</script>

{#if organizations.loading}
	<div class="text-sm text-gray-600 dark:text-gray-400">{t.components.districtFilter.loading}</div>
{:else}
	<Select
		options={toSelectOptions(items)}
		value={toDistrictListId(selectedDistrictId)}
		onchange={(id) => onSelect(toDistrictId(id))}
		label={showLabel ? t.components.districtFilter.district : undefined}
		placeholder={t.components.selectableList.selectPlaceholder}
		{compact}
		class="w-auto"
	/>
{/if}
