<script lang="ts">
	/**
	 * Rating date / rating type / member type, as three dropdowns.
	 * Ports `components/organizations/RatingFilters.tsx`.
	 */
	import { Select } from '@msvens/mellow-ui';
	import { toSelectOptions } from '$lib/components/ui/listItems';
	import { language } from '$lib/stores/language.svelte';
	import { getTranslation } from '$lib/translations';
	import { PlayerCategory, RatingType } from '$lib/api';
	import {
		dateItems,
		formatDateLocal,
		memberTypeItems,
		parseDateLocal,
		ratingTypeItems,
		type RatingFiltersValue
	} from './ratingFilters';

	interface RatingFiltersProps {
		value: RatingFiltersValue;
		onChange: (value: RatingFiltersValue) => void;
		/** How many months of rating lists to offer. */
		monthsToShow?: number;
	}

	let { value, onChange, monthsToShow = 12 }: RatingFiltersProps = $props();

	let t = $derived(getTranslation(language.current));
	let labels = $derived(t.pages.organizations.ratingList);
	let dates = $derived(dateItems(monthsToShow));
	let types = $derived(ratingTypeItems(t));
	let members = $derived(memberTypeItems(t));
</script>

<div class="grid grid-cols-3 gap-2 sm:gap-4">
	<Select
		options={toSelectOptions(dates)}
		value={formatDateLocal(value.ratingDate)}
		onchange={(id) => onChange({ ...value, ratingDate: parseDateLocal(String(id)) })}
		label={labels.dateLabel}
		placeholder={t.components.selectableList.selectPlaceholder}
		compact
		class="w-auto"
	/>
	<Select
		options={toSelectOptions(types)}
		value={value.ratingType}
		onchange={(id) => onChange({ ...value, ratingType: id as RatingType })}
		label={labels.ratingTypeLabel}
		placeholder={t.components.selectableList.selectPlaceholder}
		compact
		class="w-auto"
	/>
	<Select
		options={toSelectOptions(members)}
		value={value.memberType}
		onchange={(id) => onChange({ ...value, memberType: id as PlayerCategory })}
		label={labels.memberTypeLabel}
		placeholder={t.components.selectableList.selectPlaceholder}
		compact
		class="w-auto"
	/>
</div>
