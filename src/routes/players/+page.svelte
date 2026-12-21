<script lang="ts">
	/**
	 * Find a player. Ports `app/players/page.tsx`.
	 *
	 * Three ways in, because SSF exposes three: a name search that returns a list
	 * to pick from, and two id lookups that go straight to a profile. The id
	 * lookups fetch the player only to check the id exists — the profile then
	 * fetches it again. That is what produces the inline "not found" message
	 * here, so it stays until the profile route can validate for itself.
	 */
	import { goto } from '$app/navigation';
	import { Button, Link, TextField } from '@msvens/mellow-ui';
	import PageLayout from '$lib/components/layout/PageLayout.svelte';
	import PageTitle from '$lib/components/layout/PageTitle.svelte';
	import PlayerSearchInput from '$lib/components/player/PlayerSearchInput.svelte';
	import { getRecentPlayers } from '$lib/recentPlayers';
	import { PlayerService } from '$lib/api';
	import { language } from '$lib/stores/language.svelte';
	import { getTranslation } from '$lib/translations';
	import PageHead from '$lib/components/layout/PageHead.svelte';

	const players = new PlayerService();

	// Read once at mount: the SPA re-runs this every time the route is entered,
	// which is exactly when the list can have changed.
	const recentPlayers = getRecentPlayers();

	let memberId = $state('');
	let memberIdError = $state('');
	let memberIdLoading = $state(false);

	let fideId = $state('');
	let fideIdError = $state('');
	let fideIdLoading = $state(false);

	let t = $derived(getTranslation(language.current));

	/** Go to a player's profile if the id resolves; say so inline if it does not. */
	async function lookup(
		raw: string,
		fetchPlayer: (id: number) => Promise<{ status: number; data?: { id: number } }>,
		setError: (message: string) => void,
		setLoading: (loading: boolean) => void
	) {
		const id = parseInt(raw.trim(), 10);
		if (Number.isNaN(id)) return;

		setError('');
		setLoading(true);
		const response = await fetchPlayer(id);
		setLoading(false);

		if (response.status === 200 && response.data) {
			goto(`/players/${response.data.id}`);
		} else {
			setError(t.pages.players.search.playerNotFound);
		}
	}

	const searchMemberId = () =>
		lookup(
			memberId,
			(id) => players.getPlayerInfo(id),
			(message) => (memberIdError = message),
			(loading) => (memberIdLoading = loading)
		);

	const searchFideId = () =>
		lookup(
			fideId,
			(id) => players.getPlayerByFIDEId(id),
			(message) => (fideIdError = message),
			(loading) => (fideIdLoading = loading)
		);
</script>

<PageLayout fullScreen maxWidth="3xl">
	<PageHead title={t.pages.players.title} description={t.pages.players.subtitle} />
	<PageTitle title={t.pages.players.title} subtitle={t.pages.players.subtitle} />

	<div class="mb-12 space-y-4">
		<PlayerSearchInput
			onSelect={(player) => goto(`/players/${player.id}`)}
			placeholder={t.pages.players.search.namePlaceholder}
			label={t.pages.players.search.byName}
			noResultsMessage={t.pages.players.search.nameSearchHint}
			helperText={t.pages.players.search.nameSearchHelper}
			searchLabel={t.common.actions.search}
			fullWidth
		/>

		<TextField
			label={t.pages.players.search.byMemberId}
			value={memberId}
			oninput={(event) => {
				memberId = event.currentTarget.value;
				memberIdError = '';
			}}
			onkeydown={(event) => event.key === 'Enter' && searchMemberId()}
			placeholder={t.pages.players.search.memberIdPlaceholder}
			type="number"
			error={memberIdError || undefined}
		>
			{#snippet action()}
				<Button
					variant="outlined"
					compact
					onclick={searchMemberId}
					disabled={memberIdLoading || !memberId.trim()}
				>
					{memberIdLoading ? '...' : t.common.actions.search}
				</Button>
			{/snippet}
		</TextField>

		<TextField
			label={t.pages.players.search.byFideId}
			value={fideId}
			oninput={(event) => {
				fideId = event.currentTarget.value;
				fideIdError = '';
			}}
			onkeydown={(event) => event.key === 'Enter' && searchFideId()}
			placeholder={t.pages.players.search.fideIdPlaceholder}
			type="number"
			error={fideIdError || undefined}
		>
			{#snippet action()}
				<Button
					variant="outlined"
					compact
					onclick={searchFideId}
					disabled={fideIdLoading || !fideId.trim()}
				>
					{fideIdLoading ? '...' : t.common.actions.search}
				</Button>
			{/snippet}
		</TextField>
	</div>

	{#if recentPlayers.length > 0}
		<div>
			<h3 class="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-200">
				{t.pages.players.recentPlayers}
			</h3>
			<div class="space-y-1">
				{#each recentPlayers as player (player.id)}
					<div>
						<Link href="/players/{player.id}" class="text-sm">
							{player.name}{player.club ? `, ${player.club}` : ''}
						</Link>
					</div>
				{/each}
			</div>
		</div>
	{/if}
</PageLayout>
