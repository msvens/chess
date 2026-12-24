<script lang="ts">
	/**
	 * The key to the numbered standings columns: which tournament each number is,
	 * with its date, linking to the results.
	 * Ports `components/junior/JgpTournamentLegend.tsx`.
	 */
	import { Link } from '@msvens/mellow-ui';
	import type { JgpTournament } from '$lib/stores/jgpStandings.svelte';
	import { language } from '$lib/stores/language.svelte';
	import { getTranslation } from '$lib/translations';

	let { tournaments }: { tournaments: JgpTournament[] } = $props();

	let t = $derived(getTranslation(language.current).pages.junior);
</script>

<div class="mb-2">
	<h2 class="mb-2 text-sm font-medium text-fg">
		{t.tournamentsHeading}
	</h2>
	<ol class="space-y-1 text-sm text-fg-muted">
		{#each tournaments as tournament, index (tournament.id)}
			<li class="flex gap-2">
				<span class="w-5 shrink-0 text-right text-fg-muted tabular-nums">
					{index + 1}.
				</span>
				<Link href="/results/{tournament.id}">{tournament.name}</Link>
				<span class="text-fg-muted tabular-nums">{tournament.date}</span>
			</li>
		{/each}
	</ol>
</div>
