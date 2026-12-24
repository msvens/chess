<script lang="ts">
	/**
	 * A day's events in full, at the cell that opened it: mellow-ui's Popover,
	 * which places it below the cell (above when there is more room there) and
	 * closes it on Escape or a click outside.
	 *
	 * Each tournament lists the groups playing that day, as links to their
	 * results — the same groups `/today` shows.
	 */
	import { Link, Popover } from '@msvens/mellow-ui';
	import type { PlayedEntry } from '$lib/utils/playedDays';
	import { groupLabel } from '$lib/components/tournaments/groupLabel';
	import { swatchClasses } from './calendarColors';
	import { formatEventRange, hasReversedDates, typeLabel } from './eventLabels';
	import { getOrganizationsState } from '$lib/stores/organizations.svelte';
	import { language } from '$lib/stores/language.svelte';
	import { localeOf } from '$lib/i18n';
	import { getTranslation } from '$lib/translations';

	interface DayEventsPopoverProps {
		date: Date;
		events: PlayedEntry[];
		onClose: () => void;
		/** What was clicked, to open at. Without it, the element it is rendered in. */
		anchor?: HTMLElement;
	}

	let { date, events, onClose, anchor }: DayEventsPopoverProps = $props();

	const organizations = getOrganizationsState();

	let t = $derived(getTranslation(language.current));
	let cal = $derived(t.pages.calendar);
	let details = $derived(cal.dayDetails);
	let typeLabels = $derived(t.components.tournamentTypeFilter);
	let locale = $derived(localeOf(language.current));

	let headerFormat = $derived(
		new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long' })
	);

	/** Marks the spot, so the popover can find the element it is rendered in. */
	let marker = $state<HTMLSpanElement>();
	/**
	 * The last anchor given. Closing clears the caller's state before Popover
	 * moves focus back to its anchor on Escape, so without it that focus would
	 * have nowhere to go.
	 */
	let held: HTMLElement | undefined;
	let at = $derived.by(() => {
		if (anchor) held = anchor;
		return anchor ?? held ?? marker?.parentElement ?? undefined;
	});
</script>

<span bind:this={marker} hidden></span>

<!-- The cell beneath opens popovers on a click, so clicks and keys in this one
     stop here. -->
<div
	role="presentation"
	class="contents"
	onclick={(event) => event.stopPropagation()}
	onkeydown={(event) => event.stopPropagation()}
>
	{#if at}
		<Popover label={headerFormat.format(date)} anchor={at} open onclose={onClose}>
			<div class="mb-2 text-sm font-semibold text-fg capitalize">
				{headerFormat.format(date)}
			</div>

			<ul class="flex max-h-80 flex-col gap-3 overflow-y-auto">
				{#each events as { tournament, groups, starts, ends } (tournament.id)}
					<li class="flex gap-2">
						<span
							aria-hidden="true"
							class="mt-1 h-2.5 w-2.5 shrink-0 rounded-full {swatchClasses(tournament.type)}"
						></span>
						<div class="min-w-0 flex-1">
							<Link href="/results/{tournament.id}" class="block truncate text-sm font-medium">
								{tournament.name}
							</Link>
							{#if starts}
								<p class="text-xs text-fg-muted">• {details.startsToday}</p>
							{:else if ends}
								<p class="text-xs text-fg-muted">◦ {details.endsToday}</p>
							{/if}
							<dl class="mt-1 space-y-0.5 text-xs text-fg-muted">
								<div class="flex gap-1">
									<dt class="shrink-0 font-medium">{details.organizer}:</dt>
									<dd class="truncate">
										{organizations.getOrganizerName(tournament.orgType, tournament.orgNumber)}
									</dd>
								</div>
								{#if tournament.city}
									<div class="flex gap-1">
										<dt class="shrink-0 font-medium">{details.city}:</dt>
										<dd class="truncate">{tournament.city}</dd>
									</div>
								{/if}
								{#if typeLabel(tournament.type, typeLabels)}
									<div class="flex gap-1">
										<dt class="shrink-0 font-medium">{details.type}:</dt>
										<dd class="truncate">{typeLabel(tournament.type, typeLabels)}</dd>
									</div>
								{/if}
								<div class="flex gap-1">
									<dt class="shrink-0 font-medium">{details.dateRange}:</dt>
									<dd>
										{formatEventRange(tournament, locale)}
										{#if hasReversedDates(tournament)}
											<!-- Shown as entered, and marked: the app cannot know which of
									     the two dates is the wrong one. -->
											<span
												class="text-warning-text"
												title={cal.reversedDates}
												aria-label={cal.reversedDates}>⚠</span
											>
										{/if}
									</dd>
								</div>
							</dl>
							{#if groups.length > 0}
								<ul class="mt-1 space-y-0.5 text-xs">
									{#each groups as group (group.id)}
										<li>
											<Link href="/results/{tournament.id}/{group.id}" class="block truncate">
												{groupLabel(tournament, group)}
											</Link>
										</li>
									{/each}
								</ul>
							{/if}
						</div>
					</li>
				{/each}
			</ul>
		</Popover>
	{/if}
</div>
