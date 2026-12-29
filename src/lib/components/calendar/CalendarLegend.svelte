<script lang="ts">
	/**
	 * The colour key, on demand.
	 * Ports `components/calendar/CalendarLegend.tsx`.
	 *
	 * Lists the types it is given: every type, on the calendar and /today, so
	 * a colour can be looked up whatever is on screen; none hides the button.
	 * mellow-ui's Popover closes it on Escape and a click outside.
	 *
	 * The panel opens rightwards from the button's left edge: on a phone the
	 * controls wrap to the left of the screen, where a panel opening leftwards
	 * ran off it.
	 */
	import { Popover } from '@msvens/mellow-ui';
	import { swatchClasses } from './calendarColors';
	import { typeLabel } from './eventLabels';
	import { language } from '$lib/stores/language.svelte';
	import { getTranslation } from '$lib/translations';

	interface CalendarLegendProps {
		/** The types to list, in canonical order. */
		types: number[];
		/** Which edge of the button the panel lines up with: `end` for a button at the right of the screen. */
		align?: 'start' | 'end';
	}

	let { types, align = 'start' }: CalendarLegendProps = $props();

	let t = $derived(getTranslation(language.current));
	let cal = $derived(t.pages.calendar);
	let typeLabels = $derived(t.components.tournamentTypeFilter);
</script>

{#if types.length > 0}
	<Popover label={cal.colors} {align} class="w-48 p-2">
		{#snippet trigger(props)}
			<button
				type="button"
				{...props}
				aria-label={cal.colors}
				class="flex h-8 shrink-0 items-center gap-1.5 rounded-button border-(length:--ui-border-width) border-line px-2 text-xs font-medium text-fg-muted transition-colors hover:bg-surface-hover md:text-sm"
			>
				<!-- Tournament-type colours: data, the same in every theme. -->
				<span aria-hidden="true" class="flex gap-0.5">
					<span class="h-2 w-2 rounded-full bg-rose-500"></span>
					<span class="h-2 w-2 rounded-full bg-emerald-500"></span>
					<span class="h-2 w-2 rounded-full bg-blue-500"></span>
				</span>
				<span class="hidden sm:inline">{cal.colors}</span>
			</button>
		{/snippet}
		<ul class="flex flex-col gap-1.5">
			{#each types as type (type)}
				<li class="flex items-center gap-2 text-xs text-fg md:text-sm">
					<span aria-hidden="true" class="h-2.5 w-2.5 shrink-0 rounded-full {swatchClasses(type)}"
					></span>
					<span class="truncate">{typeLabel(type, typeLabels)}</span>
				</li>
			{/each}
		</ul>
	</Popover>
{/if}
