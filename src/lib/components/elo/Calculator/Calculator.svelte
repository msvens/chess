<script lang="ts">
	/**
	 * What one game does to two ratings. Ports the page half of
	 * `app/elo/calculator/page.tsx`.
	 *
	 * Everything below the inputs is `$derived` from the two selections and the
	 * settings. The Next app stored each player's active rating as a string and
	 * re-derived it in a render-time "previous Elo type" comparison; deriving it
	 * makes that hack, and the state it guarded, unnecessary.
	 */
	import { SegmentedControl, TextField, Toggle } from '@msvens/mellow-ui';
	import PlayerInput from './PlayerInput.svelte';
	import {
		RATING_DIFFERENCE_CAP,
		calculateExpectedScore,
		calculatePerformanceRating,
		calculateRatingChange,
		fideService
	} from '$lib/api';
	import { language } from '$lib/stores/language.svelte';
	import { getTranslation } from '$lib/translations';
	import {
		ELO_TYPES,
		EMPTY_SELECTION,
		GAME_RESULTS,
		resolveKFactor,
		scoreOf,
		selectedRating,
		topListLoader,
		type EloType,
		type GameResult,
		type PlayerSelection
	} from './calculator';

	const TOP_PLAYER_COUNT = 10;

	let player1 = $state<PlayerSelection>({ ...EMPTY_SELECTION });
	let player2 = $state<PlayerSelection>({ ...EMPTY_SELECTION });
	let eloType = $state<EloType>('standard');
	let result = $state<GameResult>('win');
	let kFactorMode = $state<'auto' | 'manual'>('auto');
	let manualK1 = $state('20');
	let manualK2 = $state('20');
	let removeCap = $state(false);

	let t = $derived(getTranslation(language.current));
	let calc = $derived(t.pages.elo.calculator);

	const loadTopList = topListLoader((list, type) =>
		fideService.getTop({ list, type, limit: TOP_PLAYER_COUNT })
	);

	let eloTypeLabels = $derived<Record<EloType, string>>({
		standard: calc.standard,
		rapid: calc.rapid,
		blitz: calc.blitz
	});

	let resultLabels = $derived<Record<GameResult, string>>({
		win: calc.player1Wins,
		draw: calc.draw,
		loss: calc.player2Wins
	});

	interface Side {
		name: string;
		rating: number;
		expected: number;
		change: number;
		performance: number;
		k: number;
		kFromProfile: boolean;
	}

	let outcome = $derived.by((): { difference: number; sides: Side[] } | null => {
		const active1 = selectedRating(player1, eloType);
		const active2 = selectedRating(player2, eloType);
		if (!active1 || !active2) return null;

		const capped = !removeCap;
		const score1 = scoreOf(result);
		const score2 = 1 - score1;
		const k1 = resolveKFactor(
			player1,
			active1,
			eloType,
			kFactorMode === 'manual' ? manualK1 : null
		);
		const k2 = resolveKFactor(
			player2,
			active2,
			eloType,
			kFactorMode === 'manual' ? manualK2 : null
		);
		const r1 = active1.rating;
		const r2 = active2.rating;

		return {
			difference: Math.abs(r1 - r2),
			sides: [
				{
					name: player1.lookedUp?.name || calc.player1,
					rating: r1,
					expected: calculateExpectedScore(r1, r2, { capped }),
					change: calculateRatingChange(r1, r2, score1, k1.k, { capped }),
					performance: calculatePerformanceRating([r2], score1),
					k: k1.k,
					kFromProfile: k1.fromProfile
				},
				{
					name: player2.lookedUp?.name || calc.player2,
					rating: r2,
					expected: calculateExpectedScore(r2, r1, { capped }),
					change: calculateRatingChange(r2, r1, score2, k2.k, { capped }),
					performance: calculatePerformanceRating([r1], score2),
					k: k2.k,
					kFromProfile: k2.fromProfile
				}
			]
		};
	});

	const signed = (change: number) => `${change >= 0 ? '+' : ''}${change.toFixed(1)}`;
</script>

<div class="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
	<PlayerInput
		label={calc.player1}
		selection={player1}
		onChange={(selection) => (player1 = selection)}
		{eloType}
		{loadTopList}
	/>
	<PlayerInput
		label={calc.player2}
		selection={player2}
		onChange={(selection) => (player2 = selection)}
		{eloType}
		{loadTopList}
	/>
</div>

<div class="mb-6 space-y-2">
	<div class="flex items-center gap-2">
		<span class="w-16 flex-shrink-0 text-xs text-gray-500 dark:text-gray-400">{calc.eloType}:</span>
		<SegmentedControl
			options={ELO_TYPES.map((type) => ({ value: type, label: eloTypeLabels[type] }))}
			value={eloType}
			onchange={(type) => (eloType = type)}
			label={calc.eloType}
			variant="chips"
		/>
	</div>

	<div class="flex items-center gap-2">
		<span class="w-16 flex-shrink-0 text-xs text-gray-500 dark:text-gray-400">{calc.result}:</span>
		<SegmentedControl
			options={GAME_RESULTS.map((outcome) => ({ value: outcome, label: resultLabels[outcome] }))}
			value={result}
			onchange={(outcome) => (result = outcome)}
			label={calc.result}
			variant="chips"
		/>
	</div>

	<div class="flex items-center gap-2">
		<span class="w-16 flex-shrink-0 text-xs text-gray-500 dark:text-gray-400">{calc.kFactor}:</span>
		<div class="flex items-center gap-1">
			<SegmentedControl
				options={[
					{ value: 'auto', label: calc.auto },
					{ value: 'manual', label: calc.manual }
				]}
				value={kFactorMode}
				onchange={(mode) => (kFactorMode = mode)}
				label={calc.kFactor}
				variant="chips"
			/>
			{#if kFactorMode === 'manual'}
				<div class="ml-2 flex gap-2">
					<TextField
						id="manual-k1"
						label="K1"
						value={manualK1}
						oninput={(event) => (manualK1 = event.currentTarget.value)}
						type="number"
						compact
						class="w-auto"
					/>
					<TextField
						id="manual-k2"
						label="K2"
						value={manualK2}
						oninput={(event) => (manualK2 = event.currentTarget.value)}
						type="number"
						compact
						class="w-auto"
					/>
				</div>
			{/if}
		</div>
	</div>

	{#if kFactorMode === 'auto'}
		<div class="flex items-center gap-2">
			<span class="w-16 flex-shrink-0"></span>
			<p class="text-xs text-gray-500 dark:text-gray-400">{calc.autoHint}</p>
		</div>
	{/if}

	<div class="flex items-center gap-2">
		<span class="w-16 flex-shrink-0 text-xs text-gray-500 dark:text-gray-400">&nbsp;</span>
		<Toggle
			checked={removeCap}
			onchange={(event) => (removeCap = event.currentTarget.checked)}
			label={calc.removeCap}
		/>
	</div>
</div>

{#if outcome}
	<div class="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
		{#if removeCap && outcome.difference > RATING_DIFFERENCE_CAP}
			<p class="mb-3 text-xs text-amber-600 dark:text-amber-400">
				{calc.uncappedNote.replace('{difference}', String(outcome.difference))}
			</p>
		{/if}
		<div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
			{#each outcome.sides as side, index (index)}
				<div class="space-y-2">
					<h4 class="font-semibold text-gray-900 dark:text-gray-200">
						{side.name}
						<span class="ml-2 text-sm font-normal text-gray-500 dark:text-gray-400">
							({side.rating})
						</span>
					</h4>
					<div class="space-y-1 text-sm text-gray-700 dark:text-gray-300">
						<p>
							<span class="text-gray-500 dark:text-gray-400">{calc.expectedScore}:</span>
							{Math.round(side.expected * 100)}%
						</p>
						<p>
							<span class="text-gray-500 dark:text-gray-400">{calc.ratingChange}:</span>
							<span
								class={side.change >= 0
									? 'text-green-600 dark:text-green-400'
									: 'text-red-600 dark:text-red-400'}
							>
								{signed(side.change)}
							</span>
						</p>
						<p>
							<span class="text-gray-500 dark:text-gray-400">{calc.newRating}:</span>
							{Math.round(side.rating + side.change)}
						</p>
						<p>
							<span class="text-gray-500 dark:text-gray-400">{calc.performanceRating}:</span>
							{Math.round(side.performance)}
						</p>
						<p class="text-xs text-gray-400 dark:text-gray-500">
							K = {side.k}{side.kFromProfile ? ` (${calc.fromProfile})` : ''}
						</p>
					</div>
				</div>
			{/each}
		</div>
	</div>
{/if}
