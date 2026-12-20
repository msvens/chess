import { describe, it, expect } from 'vitest';
import { normalizeEloLookupDate, type TournamentRoundResultDto } from '$lib/api';
import {
	currentRound,
	formatMatchDate,
	formatRoundDate,
	groupByRound,
	parseDateToTimestamp,
	playerDateLookups,
	resolveActiveRound,
	roundNumbers
} from '../roundGrouping';

const game = (
	roundNr: number | undefined,
	homeId = 1,
	awayId = 2,
	date = '2025-01-15'
): TournamentRoundResultDto => ({ roundNr, homeId, awayId, date }) as TournamentRoundResultDto;

describe('parseDateToTimestamp', () => {
	it('reads an ISO date', () => {
		expect(parseDateToTimestamp('2025-01-15')).toBe(Date.parse('2025-01-15'));
	});

	it('reads an epoch that arrived as a string', () => {
		expect(parseDateToTimestamp('1736899200000')).toBe(1736899200000);
	});

	it('prefers the numeric reading, which Date would misparse as a year', () => {
		// `new Date('1737')` is the year 1737, not a failure — so a numeric string
		// falling through to Date would land three centuries off rather than
		// being rejected.
		expect(parseDateToTimestamp('1737')).toBe(1737);
	});

	it('is NaN for what it cannot read', () => {
		expect(parseDateToTimestamp('not a date')).toBeNaN();
		expect(parseDateToTimestamp(undefined)).toBeNaN();
		expect(parseDateToTimestamp('')).toBeNaN();
	});

	it('rejects a numeric string that is not a usable timestamp', () => {
		// The React version fell through to `new Date('0')`, which is the year
		// 2000 — so a zeroed date field printed as a real round date.
		expect(parseDateToTimestamp('0')).toBeNaN();
		expect(parseDateToTimestamp('-1')).toBeNaN();
	});
});

describe('formatRoundDate', () => {
	it('is compact and locale-aware', () => {
		expect(formatRoundDate('2025-01-15', 'sv-SE')).toBe('25-01-15');
		expect(formatRoundDate('2025-01-15', 'en-US')).toBe('1/15/25');
	});

	it('renders nothing rather than "Invalid Date" for an unusable value', () => {
		expect(formatRoundDate(undefined, 'sv-SE')).toBe('');
		expect(formatRoundDate('not a date', 'sv-SE')).toBe('');
		expect(formatRoundDate('0', 'sv-SE')).toBe('');
	});
});

describe('formatMatchDate', () => {
	it('spells the month out — a team match has a line to itself', () => {
		expect(formatMatchDate('2026-01-15', 'sv-SE')).toMatch(/januari/);
		expect(formatMatchDate('2026-01-15', 'en-US')).toMatch(/January/);
	});

	it('is the long form where formatRoundDate is the compact one', () => {
		// The round tabs are a cramped horizontal strip; a team's own page is not.
		expect(formatRoundDate('2026-01-15', 'sv-SE')).toBe('26-01-15');
		expect(formatMatchDate('2026-01-15', 'sv-SE')).not.toBe('26-01-15');
	});

	it('renders nothing rather than "Invalid Date" for an unusable value', () => {
		expect(formatMatchDate(undefined, 'sv-SE')).toBe('');
		expect(formatMatchDate('not a date', 'sv-SE')).toBe('');
		expect(formatMatchDate('0', 'sv-SE')).toBe('');
	});
});

describe('groupByRound', () => {
	it('indexes games by their round', () => {
		const byRound = groupByRound([game(1), game(2), game(1)]);
		expect(byRound.get(1)).toHaveLength(2);
		expect(byRound.get(2)).toHaveLength(1);
	});

	it('keeps a row with no round number as round 1 rather than dropping it', () => {
		// Older events omit `roundNr`; dropping those rows would leave the page
		// claiming the tournament has no results at all.
		const byRound = groupByRound([game(undefined), game(undefined)]);
		expect(byRound.get(1)).toHaveLength(2);
	});

	it('preserves the order games arrived in within a round', () => {
		const byRound = groupByRound([game(1, 10), game(2, 30), game(1, 20)]);
		expect(byRound.get(1)?.map((g) => g.homeId)).toEqual([10, 20]);
	});

	it('is empty for no games', () => {
		expect(groupByRound([]).size).toBe(0);
	});
});

describe('roundNumbers', () => {
	it('is ascending and deduplicated', () => {
		expect(roundNumbers([game(3), game(1), game(3), game(2)])).toEqual([1, 2, 3]);
	});

	it('sorts numerically, not as text', () => {
		// The default sort would give [1, 10, 2, 9], which reorders the tabs of
		// any event past round nine.
		const rounds = [1, 2, 9, 10, 11].map((r) => game(r));
		expect(roundNumbers(rounds)).toEqual([1, 2, 9, 10, 11]);
	});

	it('is empty for no games', () => {
		expect(roundNumbers([])).toEqual([]);
	});
});

describe('playerDateLookups', () => {
	const monthOf = (iso: string) => normalizeEloLookupDate(Date.parse(iso));

	it('asks for both players of a real pairing', () => {
		expect(playerDateLookups([game(1, 10, 20)])).toEqual([
			{ playerId: 10, date: monthOf('2025-01-15') },
			{ playerId: 20, date: monthOf('2025-01-15') }
		]);
	});

	it('skips a bye slot', () => {
		// -100 is a bye. schack.se answers negative ids with a 502, so asking is
		// not merely wasteful.
		expect(playerDateLookups([game(1, 10, -100)])).toEqual([
			{ playerId: 10, date: monthOf('2025-01-15') }
		]);
	});

	it('skips a walkover slot', () => {
		expect(playerDateLookups([game(1, -1, 20)])).toEqual([
			{ playerId: 20, date: monthOf('2025-01-15') }
		]);
	});

	it('skips a game whose date it cannot read', () => {
		expect(playerDateLookups([game(1, 10, 20, 'not a date')])).toEqual([]);
	});

	it('normalises to the rating list month', () => {
		const [lookup] = playerDateLookups([game(1, 10, 20, '2025-01-15')]);
		expect(lookup.date).toBe(normalizeEloLookupDate(Date.parse('2025-01-15')));
		expect(lookup.date).not.toBe(Date.parse('2025-01-15'));
	});

	it('has nothing to ask for without games', () => {
		expect(playerDateLookups(undefined)).toEqual([]);
		expect(playerDateLookups([])).toEqual([]);
	});
});

/** A round's games on one date, `done` of them finalized and the rest pending. */
const round = (
	roundNr: number,
	date: string,
	games: number,
	done: number
): TournamentRoundResultDto[] =>
	Array.from(
		{ length: games },
		(_, i) =>
			({ roundNr, homeId: 1, awayId: 2, date, finalized: i < done }) as TournamentRoundResultDto
	);

/** Noon local time on a day, as `currentRound` is handed it. */
const on = (date: string) => new Date(`${date}T12:00:00`).getTime();

/**
 * Allsvenskan 2026/27 division 2 group 1 (6896/18664), as paired: a round robin
 * over seven months, where one round-1 match is postponed to December and one
 * round-4 match is brought forward to the day before round 2.
 */
const allsvenskan = (playedEarly = false, round2Done = false) => [
	...round(1, '2026-10-18', 3, 3),
	...round(1, '2026-12-05', 1, 0),
	...round(2, '2026-11-15', 4, round2Done ? 4 : 0),
	...round(3, '2026-12-06', 3, 0),
	...round(3, '2027-02-06', 1, 0),
	...round(4, '2026-11-14', 1, playedEarly ? 1 : 0),
	...round(4, '2027-01-10', 3, 0),
	...round(5, '2027-01-24', 4, 0)
];

describe('currentRound', () => {
	it('keeps a round with a postponed match while it is the nearest', () => {
		expect(currentRound(allsvenskan(), { now: on('2026-10-30') })).toBe(1);
	});

	it('is not dragged ahead by a match played early', () => {
		expect(currentRound(allsvenskan(true), { now: on('2026-11-14') })).toBe(2);
	});

	it('moves on to the next round by date once one is done', () => {
		expect(currentRound(allsvenskan(true, true), { now: on('2026-11-16') })).toBe(3);
	});

	it('dates a round by most of its matches, not by a postponed one', () => {
		// The round-1 match postponed to Dec 5 does not make round 1 the nearer one.
		expect(currentRound(allsvenskan(true, true), { now: on('2026-12-05') })).toBe(3);
	});

	it('keeps a played round up while its results are still coming in', () => {
		// 7126/19194: a team round robin paired in full; round 2 played, not yet reported.
		const rows = [
			...round(1, '2026-09-28', 3, 3),
			...round(2, '2026-10-26', 3, 1),
			...round(3, '2026-11-23', 3, 0)
		];
		expect(currentRound(rows, { now: on('2026-10-28') })).toBe(2);
		expect(currentRound(rows, { now: on('2026-11-20') })).toBe(3);
	});

	it('takes the lower round when several are played on one day', () => {
		const rows = [
			...round(1, '2026-10-24', 4, 4),
			...round(2, '2026-10-24', 4, 1),
			...round(3, '2026-10-24', 4, 0)
		];
		expect(currentRound(rows, { now: on('2026-10-24') })).toBe(2);
	});

	it('shows the next round of a Swiss once it is paired', () => {
		const rows = [...round(1, '2026-10-24', 4, 4), ...round(2, '2026-10-25', 4, 0)];
		expect(currentRound(rows, { now: on('2026-10-24') })).toBe(2);
	});

	it('stays on the last round of a finished event', () => {
		const rows = [...round(1, '2026-10-24', 4, 4), ...round(2, '2026-10-25', 4, 4)];
		expect(currentRound(rows, { now: on('2026-12-01') })).toBe(2);
	});

	it('takes the first pending round when there are no dates to go by', () => {
		const rows = [...round(1, '', 4, 4), ...round(2, '', 4, 1), ...round(3, '', 4, 0)];
		expect(currentRound(rows, { now: on('2026-10-24') })).toBe(2);
	});

	it('ignores round dates outside the group’s own days', () => {
		// 7535/19801: a nine-round all-play-all on Dec 20, its rounds left dated Dec 5–13.
		const days = ['05', '06', '07', '08', '09', '10', '11', '12', '13'];
		const rows = days.flatMap((day, i) => round(i + 1, `2026-12-${day}`, 5, 0));
		const window = { groupStart: '2026-12-20', groupEnd: '2026-12-20' };

		expect(currentRound(rows, { now: on('2026-12-20') })).toBe(9);
		expect(currentRound(rows, { now: on('2026-12-20'), ...window })).toBe(1);

		const roundOneDone = [...round(1, '2026-12-05', 5, 5), ...rows.slice(5)];
		expect(currentRound(roundOneDone, { now: on('2026-12-20'), ...window })).toBe(2);
	});

	it('still goes by date when the dates fall within the group’s days', () => {
		const window = { groupStart: '2026-10-01', groupEnd: '2027-04-30' };
		expect(currentRound(allsvenskan(true, true), { now: on('2026-11-16'), ...window })).toBe(3);
	});

	it('does not bound by an end date that precedes the start', () => {
		// 7552/19828: starts Dec 29, its end entered as Dec 4.
		const rows = [
			...round(1, '2026-12-29', 5, 5),
			...round(2, '2027-01-01', 5, 0),
			...round(3, '2027-01-04', 5, 0)
		];
		const window = { groupStart: '2026-12-29', groupEnd: '2026-12-04' };
		expect(currentRound(rows, { now: on('2027-01-04'), ...window })).toBe(3);
	});

	it('is null with no rounds at all', () => {
		expect(currentRound([])).toBeNull();
	});
});

describe('resolveActiveRound', () => {
	it('honours an explicit choice that is still on offer', () => {
		expect(resolveActiveRound(2, [1, 2, 3], 3)).toBe(2);
	});

	it('shows the current round until the visitor picks one', () => {
		expect(resolveActiveRound(null, [1, 2, 3], 2)).toBe(2);
	});

	it('falls back when the chosen round is not in this group', () => {
		// The page stays mounted across group changes, so round 7 of a long event
		// arrives in a three-round group. The React version kept it and rendered an
		// empty table.
		expect(resolveActiveRound(7, [1, 2, 3], 2)).toBe(2);
	});

	it('falls back when a live refresh drops the round being viewed', () => {
		expect(resolveActiveRound(3, [1, 2], 2)).toBe(2);
	});

	it('takes the latest round when there is no current one to go by', () => {
		expect(resolveActiveRound(null, [1, 2, 3], null)).toBe(3);
	});

	it('is null when there are no rounds at all', () => {
		expect(resolveActiveRound(null, [], null)).toBeNull();
		expect(resolveActiveRound(2, [], null)).toBeNull();
	});
});
