<script lang="ts">
	/**
	 * The bar above the grid: where you are, how to move, and which view.
	 * Ports `components/calendar/CalendarNav.tsx`.
	 */
	import { Button, IconButton } from '@msvens/mellow-ui';
	import {
		ChevronDoubleLeft,
		ChevronDoubleRight,
		ChevronLeft,
		ChevronRight
	} from 'svelte-hero-icons';
	import CalendarLegend from './CalendarLegend.svelte';
	import SelectableList from '$lib/components/ui/SelectableList.svelte';
	import type { CalendarDayMode, CalendarViewMode } from './calendarPrefs';
	import { language } from '$lib/stores/language.svelte';
	import { getTranslation } from '$lib/translations';

	interface CalendarNavProps {
		/** The period on screen, already formatted. */
		title: string;
		view: CalendarViewMode;
		onViewChange: (view: CalendarViewMode) => void;
		dayMode: CalendarDayMode;
		onDayModeChange: (mode: CalendarDayMode) => void;
		/** Tournament types present in the data, for the colour key. */
		legendTypes: number[];
		canGoPrev: boolean;
		canGoNext: boolean;
		onPrev: () => void;
		onNext: () => void;
		onToday: () => void;
		onEarliest: () => void;
		onLatest: () => void;
	}

	let {
		title,
		view,
		onViewChange,
		dayMode,
		onDayModeChange,
		legendTypes,
		canGoPrev,
		canGoNext,
		onPrev,
		onNext,
		onToday,
		onEarliest,
		onLatest
	}: CalendarNavProps = $props();

	let cal = $derived(getTranslation(language.current).pages.calendar);
	let nav = $derived(cal.nav);
	let viewItems = $derived(
		(['day', 'week', 'month'] as const).map((id) => ({ id, label: cal.views[id] }))
	);
	let dayModeItems = $derived(
		(['played', 'dates'] as const).map((id) => ({ id, label: cal.dayModes[id] }))
	);
</script>

<div class="mb-3 flex flex-wrap items-center justify-between gap-2">
	<div class="flex items-center gap-1">
		<IconButton
			icon={ChevronDoubleLeft}
			title={nav.earliest}
			onclick={onEarliest}
			disabled={!canGoPrev}
			size="small"
		/>
		<IconButton
			icon={ChevronLeft}
			title={nav.prev}
			onclick={onPrev}
			disabled={!canGoPrev}
			size="small"
		/>
		<Button variant="outlined" compact onclick={onToday}>{nav.today}</Button>
		<IconButton
			icon={ChevronRight}
			title={nav.next}
			onclick={onNext}
			disabled={!canGoNext}
			size="small"
		/>
		<IconButton
			icon={ChevronDoubleRight}
			title={nav.latest}
			onclick={onLatest}
			disabled={!canGoNext}
			size="small"
		/>
	</div>

	<h2
		class="order-last w-full truncate text-center text-sm font-semibold text-gray-900 first-letter:uppercase sm:order-none sm:w-auto sm:flex-1 sm:text-base dark:text-gray-100"
	>
		{title}
	</h2>

	<div class="flex flex-wrap items-center gap-1.5">
		<CalendarLegend types={legendTypes} />
		<!-- The same dropdown as the filters above. Each sits in a labelled group:
		     the trigger's own name is the choice on show, not what it chooses. -->
		<div role="group" aria-label={cal.viewLabel} class="w-fit">
			<SelectableList
				items={viewItems}
				selectedId={view}
				onSelect={(id) => onViewChange(id as CalendarViewMode)}
				placeholder={cal.viewLabel}
				variant="dropdown"
				density="compact"
				transparent
			/>
		</div>
		<div role="group" aria-label={cal.dayModeLabel} class="w-fit">
			<SelectableList
				items={dayModeItems}
				selectedId={dayMode}
				onSelect={(id) => onDayModeChange(id as CalendarDayMode)}
				placeholder={cal.dayModeLabel}
				variant="dropdown"
				density="compact"
				transparent
			/>
		</div>
	</div>
</div>
