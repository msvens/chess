<script lang="ts">
	/**
	 * The on-screen controls for the print page, hidden in the printed output.
	 * Ports `components/print/PrintToolbar.tsx`.
	 *
	 * Two rows: what to print (back, class, group, round, all groups), then how
	 * to print it and the action itself.
	 */
	import { goto } from '$app/navigation';
	import { Button, Link, SegmentedControl, Select, Toggle } from '@msvens/mellow-ui';
	import { toSelectOptions } from '$lib/components/ui/listItems';
	import type { FontMode } from '$lib/print/printStyle';
	import { language } from '$lib/stores/language.svelte';
	import { getTranslation } from '$lib/translations';

	interface PrintToolbarProps {
		rounds: number[];
		selectedRound: number;
		onRoundChange: (round: number) => void;
		fontMode: FontMode;
		onFontModeChange: (mode: FontMode) => void;
		auto: boolean;
		onAutoChange: (value: boolean) => void;
		allGroups: boolean;
		onAllGroupsChange: (value: boolean) => void;
		qrSheet: boolean;
		onQrSheetChange: (value: boolean) => void;
		classOptions: { id: number; label: string; firstGroupId: number }[];
		currentClassId: number | null;
		groupOptions: { id: number; label: string }[];
		groupId: number;
		tournamentId: number;
	}

	let {
		rounds,
		selectedRound,
		onRoundChange,
		fontMode,
		onFontModeChange,
		auto,
		onAutoChange,
		allGroups,
		onAllGroupsChange,
		qrSheet,
		onQrSheetChange,
		classOptions,
		currentClassId,
		groupOptions,
		groupId,
		tournamentId
	}: PrintToolbarProps = $props();

	/** Shown as increasing letter A's — compact, and needs no label of its own. */
	const FONT_SIZES: { mode: FontMode; px: string }[] = [
		{ mode: 'small', px: '11px' },
		{ mode: 'medium', px: '14px' },
		{ mode: 'large', px: '17px' }
	];
	const FONT_PX = Object.fromEntries(FONT_SIZES.map((size) => [size.mode, size.px])) as Record<
		FontMode,
		string
	>;

	let t = $derived(getTranslation(language.current));
	let print = $derived(t.pages.tournamentResults.print);
	let rb = $derived(t.pages.tournamentResults.roundByRound);

	/** More than one group anywhere makes "all groups" meaningful. */
	let multipleGroups = $derived(classOptions.length > 1 || groupOptions.length > 1);
	let roundItems = $derived(rounds.map((r) => ({ id: r, label: `${rb.round} ${r}` })));

	function selectClass(id: string | number) {
		const chosen = classOptions.find((c) => c.id === Number(id));
		if (chosen) goto(`/print/${tournamentId}/${chosen.firstGroupId}`);
	}
</script>

<div class="mb-6 space-y-2.5 rounded-lg border border-line bg-surface-hover/40 p-3 print:hidden">
	<div class="flex flex-wrap items-center gap-x-3 gap-y-2">
		<Link href="/results/{tournamentId}/{groupId}" color="muted" class="text-sm">
			{print.back}
		</Link>
		<span class="text-line">|</span>

		{#if !allGroups && classOptions.length > 1}
			<div class="w-fit max-w-[16rem] min-w-[9rem]">
				<Select
					options={toSelectOptions(classOptions.map((c) => ({ id: c.id, label: c.label })))}
					value={currentClassId}
					onchange={selectClass}
					placeholder={print.printThisGroup}
					compact
					class="w-auto"
				/>
			</div>
		{/if}

		{#if !allGroups && groupOptions.length > 1}
			<div class="w-fit max-w-[16rem] min-w-[9rem]">
				<Select
					options={toSelectOptions(groupOptions)}
					value={groupId}
					onchange={(id) => goto(`/print/${tournamentId}/${id}`)}
					placeholder={print.printThisGroup}
					compact
					class="w-auto"
				/>
			</div>
		{/if}

		{#if rounds.length > 1}
			<div class="w-28">
				<Select
					options={toSelectOptions(roundItems)}
					value={selectedRound}
					onchange={(id) => onRoundChange(Number(id))}
					placeholder={rb.round}
					compact
					class="w-auto"
				/>
			</div>
		{/if}

		{#if multipleGroups}
			<Toggle
				checked={allGroups}
				onchange={(event) => onAllGroupsChange(event.currentTarget.checked)}
				label={print.allGroups}
			/>
		{/if}
	</div>

	<div class="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line pt-2.5">
		<span class="hidden text-sm text-fg-muted sm:inline">{print.fontSize}:</span>
		<SegmentedControl
			label={print.fontSize}
			options={FONT_SIZES.map((size) => ({
				value: size.mode,
				label: print[size.mode],
				title: print[size.mode]
			}))}
			value={fontMode}
			onchange={onFontModeChange}
		>
			{#snippet option(size)}
				<span class="leading-none" style:font-size={FONT_PX[size.value]}>A</span>
			{/snippet}
		</SegmentedControl>
		<Toggle
			checked={auto}
			onchange={(event) => onAutoChange(event.currentTarget.checked)}
			label={print.autoFit}
		/>
		<Toggle
			checked={qrSheet}
			onchange={(event) => onQrSheetChange(event.currentTarget.checked)}
			label={print.qrSheet}
		/>

		<Button
			variant="contained"
			color="primary"
			compact
			class="ml-auto"
			onclick={() => window.print()}
			title={print.printSaveAsPdf}
		>
			{print.printAction}
		</Button>
	</div>
</div>
