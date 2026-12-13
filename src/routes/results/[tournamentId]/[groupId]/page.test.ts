import { render, screen } from '@testing-library/svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
	NO_PLACE,
	type TournamentClassGroupDto,
	type TournamentDto,
	type TournamentEndResultDto
} from '$lib/api';
import { GROUP_RESULTS_KEY, GroupResultsState } from '$lib/stores/groupResults.svelte';
import Page from './+page.svelte';

vi.mock('$app/state', () => ({
	page: { params: { tournamentId: '7552', groupId: '19828' } }
}));
vi.mock('$app/navigation', () => ({ goto: vi.fn() }));

/** Data is set by hand; nothing is fetched. */
class TestGroupResults extends GroupResultsState {
	override async load() {}
	override async refresh() {}
}

/**
 * Shaped on 7552/19828 as SSF had it on 2026-12-13: the group's end date was
 * entered before its start, the rounds run 29 Dec – 16 Jan, and only the
 * registrations exist.
 */
const group = {
	id: 19828,
	name: 'Svensk Amatör Schacktävling 2026',
	start: '2026-12-29',
	end: '2026-12-04',
	tournamentRounds: [1, 2, 3, 4, 5, 6, 7].map((roundNumber, i) => ({
		roundNumber,
		roundDate: new Date(2026, 11, 29 + 3 * i).toLocaleDateString('sv-SE')
	}))
} as unknown as TournamentClassGroupDto;

const tournament = {
	id: 7552,
	name: 'Svensk Amatör Schacktävling 2026',
	start: '2026-12-29',
	end: '2026-12-29',
	rootClasses: [{ classID: 8491, className: 'Svensk Amatör Schacktävling 2026', groups: [group] }]
} as unknown as TournamentDto;

const registered = (id: number, firstName: string, lastName: string) =>
	({
		contenderId: id,
		place: NO_PLACE,
		points: 0,
		playerInfo: { id, firstName, lastName }
	}) as unknown as TournamentEndResultDto;

function renderPage() {
	const results = new TestGroupResults();
	results.tournament = tournament;
	results.group = group;
	results.individualResults = [registered(1, 'Edward', 'Bratt'), registered(2, 'Naomi', 'Rupar')];
	results.loading = false;
	return render(Page, { context: new Map([[GROUP_RESULTS_KEY, results]]) });
}

describe('a group whose end date precedes its start', () => {
	beforeEach(() => vi.useFakeTimers({ toFake: ['Date'] }));
	afterEach(() => vi.useRealTimers());

	it('lists the registered players before it starts', () => {
		vi.setSystemTime(new Date(2026, 11, 13, 12));
		renderPage();

		expect(screen.getByText('Anmälda spelare')).toBeInTheDocument();
		expect(screen.getByText(/Rupar/)).toBeInTheDocument();
		expect(screen.queryByText('Inga resultat tillgängliga')).not.toBeInTheDocument();
	});

	it('still lists them once under way, before any results are in', () => {
		vi.setSystemTime(new Date(2026, 11, 30, 12));
		renderPage();

		expect(screen.getByText('Anmälda spelare')).toBeInTheDocument();
		expect(screen.getByText(/Rupar/)).toBeInTheDocument();
		expect(screen.queryByText('Inga resultat tillgängliga')).not.toBeInTheDocument();
	});

	it('says it may have been cancelled once past its last round with nothing in', () => {
		vi.setSystemTime(new Date(2027, 0, 20, 12));
		renderPage();

		expect(screen.getByText('Inga resultat tillgängliga')).toBeInTheDocument();
		expect(screen.getByText('Denna grupp kan ha ställts in')).toBeInTheDocument();
	});
});
