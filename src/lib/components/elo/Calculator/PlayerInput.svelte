<script lang="ts">
	/**
	 * One side of the board: a rating typed by hand, or a player looked up six
	 * ways. Ports the `PlayerInput` half of `app/elo/calculator/page.tsx`.
	 *
	 * The parent owns the selection (rating text, or the looked-up player) and
	 * the Elo type; this owns the input mode and the lookup plumbing. The rating
	 * shown for the chosen Elo type is derived here and in the parent from the
	 * same `selectedRating`, so switching type never has to refetch or re-sync.
	 */
	import { Button, Notice, SegmentedControl, Select, TextField } from '@msvens/mellow-ui';
	import PlayerSearchInput from '$lib/components/player/PlayerSearchInput.svelte';
	import FidePlayerSearchInput from '$lib/components/player/FidePlayerSearchInput.svelte';
	import { PlayerService, fideService, type MfideTopEntry } from '$lib/api';
	import { formatFidePlayerName } from '$lib/fideNames';
	import { language } from '$lib/stores/language.svelte';
	import { getTranslation } from '$lib/translations';
	import {
		INPUT_MODES,
		TOP_LISTS,
		fromFidePlayer,
		fromSsfPlayer,
		selectedRating,
		type EloType,
		type InputMode,
		type LookedUpPlayer,
		type PlayerSelection,
		type TopList
	} from './calculator';

	interface PlayerInputProps {
		label: string;
		eloType: EloType;
		selection: PlayerSelection;
		onChange: (selection: PlayerSelection) => void;
		/** A FIDE top list for one rating type; the parent shares and caches them. */
		loadTopList: (list: TopList, type: EloType) => Promise<MfideTopEntry[]>;
	}

	let { label, eloType, selection, onChange, loadTopList }: PlayerInputProps = $props();

	const players = new PlayerService();

	let inputMode = $state<InputMode>('manual');
	let memberIdInput = $state('');
	let fideIdInput = $state('');
	let topPlayerId = $state('');
	let topList = $state<TopList>('open');
	let topPlayers = $state<MfideTopEntry[]>([]);
	let topPlayersLoading = $state(false);
	let searching = $state(false);
	let lookupError = $state('');

	// Bumped by every lookup and every mode switch, so a response that arrives
	// after the user has moved on is dropped rather than applied. The Next app
	// applied it — its enrich step closed over stale state and overwrote whatever
	// had happened since.
	let generation = 0;
	// The same for the top list: only the latest list/type request may land.
	let topRequest = 0;

	let t = $derived(getTranslation(language.current));
	let calc = $derived(t.pages.elo.calculator);
	let active = $derived(selectedRating(selection, eloType));

	let modeLabels = $derived<Record<InputMode, string>>({
		manual: calc.manualInput,
		ssfId: calc.ssfId,
		ssfSearch: calc.ssfSearch,
		fideId: calc.fideId,
		fideSearch: calc.fideSearch,
		topPlayer: calc.topPlayers
	});

	let topListLabels = $derived<Record<TopList, string>>({
		open: calc.topListOpen,
		women: calc.topListWomen,
		juniors: calc.topListJuniors,
		girls: calc.topListGirls
	});

	// The top list follows the Elo type, so it is refetched when the list, the
	// type or the mode changes. A player already chosen keeps all three ratings.
	$effect(() => {
		if (inputMode !== 'topPlayer') return;
		const list = topList;
		const type = eloType;
		const mine = ++topRequest;
		topPlayersLoading = true;
		topPlayerId = '';
		loadTopList(list, type).then((players) => {
			if (mine !== topRequest) return;
			topPlayers = players;
			topPlayersLoading = false;
		});
	});

	/**
	 * Carry the rating on show into the manual field, but drop everything else
	 * the lookup brought: the profile K and, above all, a FIDE birth year, which
	 * in the Next app survived into manual input and gave a typed rating K=40.
	 */
	function switchMode(mode: InputMode) {
		generation++;
		inputMode = mode;
		lookupError = '';
		searching = false;
		topPlayerId = '';
		onChange({
			manualRating: active ? String(active.rating) : selection.manualRating,
			lookedUp: null
		});
	}

	function setLookedUp(player: LookedUpPlayer) {
		onChange({ ...selection, lookedUp: player });
	}

	async function lookup(raw: string, fetch: () => Promise<LookedUpPlayer | null>) {
		if (Number.isNaN(parseInt(raw.trim(), 10))) return;
		const mine = ++generation;
		searching = true;
		lookupError = '';
		const player = await fetch();
		if (mine !== generation) return;
		searching = false;
		if (player) setLookedUp(player);
		else lookupError = calc.playerNotFound;
	}

	const lookupSsfId = () =>
		lookup(memberIdInput, async () => {
			const response = await players.getPlayerInfo(parseInt(memberIdInput.trim(), 10));
			return response.status === 200 && response.data ? fromSsfPlayer(response.data) : null;
		});

	const lookupFideId = () =>
		lookup(fideIdInput, async () => {
			const response = await fideService.getPlayer(parseInt(fideIdInput.trim(), 10));
			return response.status === 200 && response.data ? fromFidePlayer(response.data) : null;
		});

	function chooseTopPlayer() {
		const player = topPlayers.find((p) => String(p.fideId) === topPlayerId);
		if (player) setLookedUp(fromFidePlayer(player));
	}
</script>

{#snippet ratingLine()}
	{#if active}
		<p class="text-xs text-gray-500 dark:text-gray-400">
			{calc.rating}: {active.rating}{active.profileKFactor != null
				? ` (K=${active.profileKFactor})`
				: ''}
		</p>
	{/if}
{/snippet}

<div class="space-y-3 rounded-lg border border-gray-200 p-4 dark:border-gray-700">
	<h3 class="font-semibold text-gray-900 dark:text-gray-200">{label}</h3>

	{#if selection.lookedUp}
		<p class="text-sm font-medium text-blue-600 dark:text-blue-400">{selection.lookedUp.name}</p>
	{/if}

	<SegmentedControl
		options={INPUT_MODES.map((mode) => ({ value: mode, label: modeLabels[mode] }))}
		value={inputMode}
		onchange={switchMode}
		label={calc.inputMode}
		variant="chips"
	/>

	{#if inputMode === 'manual'}
		<TextField
			label={calc.rating}
			value={selection.manualRating}
			oninput={(event) => onChange({ manualRating: event.currentTarget.value, lookedUp: null })}
			type="number"
			placeholder={calc.enterRating}
			compact
		/>
	{:else if inputMode === 'ssfSearch'}
		<div class="space-y-2">
			<PlayerSearchInput
				onSelect={(player) => setLookedUp(fromSsfPlayer(player))}
				placeholder={t.pages.players.search.namePlaceholder}
				noResultsMessage={t.pages.players.search.nameSearchHint}
				helperText={t.pages.players.search.nameSearchHelper}
				searchLabel={calc.search}
				compact
			/>
			{@render ratingLine()}
		</div>
	{:else if inputMode === 'ssfId'}
		<div class="space-y-2">
			<TextField
				label={calc.ssfId}
				value={memberIdInput}
				oninput={(event) => (memberIdInput = event.currentTarget.value)}
				onkeydown={(event) => event.key === 'Enter' && lookupSsfId()}
				placeholder={calc.enterSsfId}
				type="number"
				compact
			>
				{#snippet action()}
					<Button
						variant="outlined"
						compact
						onclick={lookupSsfId}
						disabled={searching || !memberIdInput.trim()}
					>
						{searching ? calc.lookingUp : calc.search}
					</Button>
				{/snippet}
			</TextField>
			{@render ratingLine()}
		</div>
	{:else if inputMode === 'fideId'}
		<div class="space-y-2">
			<TextField
				label={calc.fideId}
				value={fideIdInput}
				oninput={(event) => (fideIdInput = event.currentTarget.value)}
				onkeydown={(event) => event.key === 'Enter' && lookupFideId()}
				placeholder={calc.enterFideId}
				type="number"
				compact
			>
				{#snippet action()}
					<Button
						variant="outlined"
						compact
						onclick={lookupFideId}
						disabled={searching || !fideIdInput.trim()}
					>
						{searching ? calc.lookingUp : calc.search}
					</Button>
				{/snippet}
			</TextField>
			{@render ratingLine()}
		</div>
	{:else if inputMode === 'fideSearch'}
		<div class="space-y-2">
			<FidePlayerSearchInput
				onSelect={(player) => setLookedUp(fromFidePlayer(player))}
				placeholder={t.pages.players.search.namePlaceholder}
				noResultsMessage={t.pages.players.search.nameSearchHint}
				searchLabel={calc.search}
				compact
			/>
			{@render ratingLine()}
		</div>
	{:else if inputMode === 'topPlayer'}
		<div class="space-y-2">
			<SegmentedControl
				options={TOP_LISTS.map((list) => ({ value: list, label: topListLabels[list] }))}
				value={topList}
				onchange={(list) => (topList = list)}
				label={calc.topList}
				variant="chips"
			/>
			{#if topPlayersLoading}
				<p class="text-sm text-gray-500 dark:text-gray-400">{calc.loadingTopPlayers}</p>
			{:else}
				<Select
					options={topPlayers.map((player) => ({
						value: String(player.fideId),
						label: `${formatFidePlayerName(player)} — ${player[eloType]?.rating}`
					}))}
					value={topPlayerId || undefined}
					onchange={(id) => {
						topPlayerId = id;
						chooseTopPlayer();
					}}
					aria-label={calc.topPlayers}
					placeholder={calc.selectTopPlayer}
					compact
					class="w-auto"
				/>
			{/if}
			{@render ratingLine()}
		</div>
	{/if}

	{#if active?.usingDefault}
		<p class="text-xs text-amber-600 dark:text-amber-400">{calc.noOfficialRating}</p>
	{/if}

	{#if lookupError}
		<Notice variant="line" tone="error" align="start" live class="py-0 text-xs">
			{lookupError}
		</Notice>
	{/if}
</div>
