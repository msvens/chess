<script lang="ts">
	/**
	 * Jump to another district. Ports `components/organizations/DistrictSelector.tsx`.
	 */
	import { goto } from '$app/navigation';
	import { Select } from '@msvens/mellow-ui';
	import { getOrganizationsState } from '$lib/stores/organizations.svelte';
	import { language } from '$lib/stores/language.svelte';
	import { getTranslation } from '$lib/translations';
	import { type SelectableListItem, toSelectOptions } from '$lib/components/ui/listItems';

	let { selectedDistrictId }: { selectedDistrictId: number | null } = $props();

	const organizations = getOrganizationsState();

	let t = $derived(getTranslation(language.current));
	let items = $derived<SelectableListItem[]>(
		organizations.districts.map((d) => ({ id: d.id, label: d.name }))
	);
</script>

<Select
	options={toSelectOptions(items)}
	value={selectedDistrictId ?? undefined}
	onchange={(id) => goto(`/organizations/districts/${id}`)}
	label={t.pages.organizations.districts.selectDistrict}
	placeholder={t.components.selectableList.selectPlaceholder}
	compact
	class="w-auto"
/>
