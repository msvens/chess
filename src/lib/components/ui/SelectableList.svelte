<script lang="ts">
	/**
	 * An always-open list of options, for a sidebar: the guide's and junior
	 * section's pages, a tournament's classes and groups.
	 *
	 * Dropdowns are mellow-ui's `Select`; this is the one list it does not have.
	 */
	import { groupRuns, type SelectableListItem } from './listItems';

	interface SelectableListProps {
		items: SelectableListItem[];
		selectedId: string | number | null;
		onSelect: (id: string | number) => void;
		title?: string;
		class?: string;
	}

	let { items, selectedId, onSelect, title, class: cls = '' }: SelectableListProps = $props();

	/** Items under a shared `group` render together beneath its heading. */
	let runs = $derived(groupRuns(items));
</script>

<!-- A sidebar is shown on wide screens only, so it has room for text-sm. Group
     headings stay small, as labels. -->
{#snippet option(item: SelectableListItem, padding: string)}
	{@const selected = item.id === selectedId}
	<button
		role="option"
		aria-selected={selected}
		onclick={() => onSelect(item.id)}
		title={item.tooltip}
		class="w-full rounded text-left text-sm transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 {padding} {selected
			? 'bg-gray-100 font-medium text-gray-900 dark:bg-gray-800 dark:text-gray-200'
			: 'text-gray-600 dark:text-gray-400'}"
	>
		<div class="font-medium">{item.label}</div>
		{#if item.subtitle}
			<div class="mt-1 text-xs opacity-70">{item.subtitle}</div>
		{/if}
	</button>
{/snippet}

<div class="p-2 {cls}">
	{#if title}
		<h2 class="mb-2 text-sm font-semibold text-gray-900 dark:text-gray-200">{title}</h2>
	{/if}

	<div class="flex flex-col gap-1" role="listbox">
		{#each runs as run, r (r)}
			{#if run.group}
				<div role="group" aria-label={run.group} class="flex flex-col gap-1">
					<div
						aria-hidden="true"
						class="px-3 pt-2 text-xs font-semibold tracking-wide text-gray-500 uppercase dark:text-gray-400"
					>
						{run.group}
					</div>
					{#each run.items as item (item.id)}
						{@render option(item, 'pl-6 pr-3 py-2')}
					{/each}
				</div>
			{:else}
				{#each run.items as item (item.id)}
					{@render option(item, 'px-3 py-2')}
				{/each}
			{/if}
		{/each}
	</div>
</div>
