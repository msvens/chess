import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { BatchOptions, PlayerInfoDto } from '$lib/api';
import { playerCache } from './playerCache.svelte';
import { batchOver } from '../../test-utils/batch';

const AUG = new Date(2026, 7, 15).getTime();

const player = (id: number) => ({ id, firstName: 'A', lastName: `P${id}` }) as PlayerInfoDto;

// The store constructs its own PlayerService lazily; intercept the class so the
// tests exercise the caching, not the network.
const getPlayerInfo = vi.fn();
/** What the cache handed the batch, call by call. */
const batchCalls = { record: (requests: unknown) => requests };
/** `next` makes the next batch call reject as a whole; `silent` drops its `onItem` calls. */
const batchFails = { next: false, silent: false };
vi.mock('$lib/api', async (importOriginal) => {
	const actual = await importOriginal<typeof import('$lib/api')>();
	return {
		...actual,
		PlayerService: class {
			getPlayerInfo = (...args: unknown[]) => getPlayerInfo(...args);
			getPlayerInfoBatch = (
				requests: { id: number; date: string }[],
				options?: BatchOptions<PlayerInfoDto>
			) => {
				batchCalls.record(requests);
				if (batchFails.next) {
					batchFails.next = false;
					return Promise.reject(new Error('network'));
				}
				// `silent`: answer without calling `onItem`, like an SDK that has none.
				return batchOver((id, date) => getPlayerInfo(id, date))(
					requests,
					batchFails.silent ? undefined : options
				);
			};
		}
	};
});

describe('playerCache', () => {
	beforeEach(() => {
		playerCache._reset();
		getPlayerInfo.mockReset();
	});

	it('reports unfetched before anything is asked for', () => {
		expect(playerCache.status(1, AUG)).toBe('unfetched');
		expect(playerCache.getByDate(1, AUG)).toBeUndefined();
	});

	it('fetches once and serves the rest from cache', async () => {
		getPlayerInfo.mockResolvedValue({ status: 200, data: player(1) });
		await playerCache.fetchByDate(1, AUG);
		await playerCache.fetchByDate(1, AUG);
		expect(getPlayerInfo).toHaveBeenCalledTimes(1);
		expect(playerCache.getByDate(1, AUG)?.lastName).toBe('P1');
		expect(playerCache.status(1, AUG)).toBe('found');
	});

	// The behaviour that stops the app hammering the API. A player with no rating
	// at a date answers 204/404; recording that as a MISS rather than leaving the
	// key absent is what prevents an endless retry loop.
	it('negative-caches a miss and does not ask again', async () => {
		getPlayerInfo.mockResolvedValue({ status: 404, data: undefined });
		await playerCache.fetchByDate(2, AUG);
		expect(playerCache.status(2, AUG)).toBe('missing');

		await playerCache.fetchByDate(2, AUG);
		expect(getPlayerInfo).toHaveBeenCalledTimes(1);
	});

	it('negative-caches a rejected request too', async () => {
		getPlayerInfo.mockRejectedValue(new Error('network'));
		await playerCache.fetchManyByDate([{ playerId: 3, date: AUG }]);
		expect(playerCache.status(3, AUG)).toBe('missing');

		await playerCache.fetchManyByDate([{ playerId: 3, date: AUG }]);
		expect(getPlayerInfo).toHaveBeenCalledTimes(1);
	});

	it('batches only the players it does not already hold', async () => {
		getPlayerInfo.mockImplementation((id: number) =>
			Promise.resolve({ status: 200, data: player(id) })
		);
		await playerCache.fetchByDate(1, AUG);
		getPlayerInfo.mockClear();

		await playerCache.fetchManyByDate([
			{ playerId: 1, date: AUG },
			{ playerId: 2, date: AUG },
			{ playerId: 3, date: AUG }
		]);
		expect(getPlayerInfo).toHaveBeenCalledTimes(2);
	});

	it('asks for all the missing pairs in one batch, each pair once', async () => {
		getPlayerInfo.mockImplementation((id: number) =>
			Promise.resolve({ status: 200, data: player(id) })
		);
		const batch = vi.spyOn(batchCalls, 'record');

		await playerCache.fetchManyByDate([
			{ playerId: 1, date: AUG },
			{ playerId: 2, date: AUG },
			{ playerId: 1, date: new Date(2026, 7, 28).getTime() }
		]);

		expect(batch).toHaveBeenCalledTimes(1);
		expect(batch.mock.calls[0][0]).toEqual([
			{ id: 1, date: '2026-08-01' },
			{ id: 2, date: '2026-08-01' }
		]);
		expect(playerCache.status(2, AUG)).toBe('found');
	});

	// A second call while the first is still fetching used to ask for every
	// player again; with hundreds of them that doubles the load on SSF.
	it('waits for pairs another call is already fetching, instead of asking twice', async () => {
		let answer!: () => void;
		getPlayerInfo.mockImplementation(
			(id: number) =>
				new Promise((resolve) => {
					answer = () => resolve({ status: 200, data: player(id) });
				})
		);

		const first = playerCache.fetchManyByDate([{ playerId: 1, date: AUG }]);
		let secondDone = false;
		const second = playerCache
			.fetchManyByDate([{ playerId: 1, date: AUG }])
			.then(() => (secondDone = true));
		await Promise.resolve();
		expect(secondDone).toBe(false);

		answer();
		await Promise.all([first, second]);
		expect(getPlayerInfo).toHaveBeenCalledTimes(1);
		expect(playerCache.status(1, AUG)).toBe('found');
	});

	it('stores each player as it arrives, before the whole batch is done', async () => {
		// Player 2 answers at once, player 1 only when released.
		let release: () => void = () => {};
		getPlayerInfo.mockImplementation((id: number) =>
			id === 1
				? new Promise((resolve) => (release = () => resolve({ status: 200, data: player(1) })))
				: Promise.resolve({ status: 200, data: player(2) })
		);
		const progress: [number, number][] = [];
		const fetching = playerCache.fetchManyByDate(
			[
				{ playerId: 1, date: AUG },
				{ playerId: 2, date: AUG }
			],
			(done, total) => progress.push([done, total])
		);

		await vi.waitFor(() => expect(playerCache.status(2, AUG)).toBe('found'));
		expect(playerCache.status(1, AUG)).toBe('unfetched');
		expect(progress).toEqual([
			[0, 2],
			[1, 2]
		]);

		release();
		await fetching;
		expect(playerCache.status(1, AUG)).toBe('found');
		expect(progress.at(-1)).toEqual([2, 2]);
	});

	it('stores the returned results even if no onItem call delivers them', async () => {
		// A stale bundle of an older SDK ignored the callback and left the cache empty.
		batchFails.silent = true;
		getPlayerInfo.mockImplementation((id: number) =>
			Promise.resolve({ status: 200, data: player(id) })
		);
		await playerCache.fetchManyByDate([
			{ playerId: 1, date: AUG },
			{ playerId: 2, date: AUG }
		]);
		batchFails.silent = false;
		expect(playerCache.status(1, AUG)).toBe('found');
		expect(playerCache.status(2, AUG)).toBe('found');
	});

	it('negative-caches every pair when the batch itself fails', async () => {
		batchFails.next = true;
		await playerCache.fetchManyByDate([
			{ playerId: 1, date: AUG },
			{ playerId: 2, date: AUG }
		]);
		expect(playerCache.status(1, AUG)).toBe('missing');
		expect(playerCache.status(2, AUG)).toBe('missing');
	});

	it('negative-caches a pair the batch reports as missing or failed', async () => {
		getPlayerInfo.mockImplementation((id: number) =>
			id === 1 ? Promise.resolve({ status: 204 }) : Promise.reject(new Error('timeout'))
		);
		await playerCache.fetchManyByDate([
			{ playerId: 1, date: AUG },
			{ playerId: 2, date: AUG }
		]);
		expect(playerCache.status(1, AUG)).toBe('missing');
		expect(playerCache.status(2, AUG)).toBe('missing');
	});

	it('does nothing at all when every request is already cached', async () => {
		getPlayerInfo.mockResolvedValue({ status: 200, data: player(1) });
		await playerCache.fetchByDate(1, AUG);
		getPlayerInfo.mockClear();

		await playerCache.fetchManyByDate([{ playerId: 1, date: AUG }]);
		expect(getPlayerInfo).not.toHaveBeenCalled();
	});

	// Ratings are published monthly, so two dates in the same month are one entry.
	it('normalises dates to the month, so mid-month lookups share a cache entry', async () => {
		getPlayerInfo.mockResolvedValue({ status: 200, data: player(1) });
		await playerCache.fetchByDate(1, new Date(2026, 7, 3).getTime());
		await playerCache.fetchByDate(1, new Date(2026, 7, 28).getTime());
		expect(getPlayerInfo).toHaveBeenCalledTimes(1);
	});

	it('keeps different months apart', async () => {
		getPlayerInfo.mockResolvedValue({ status: 200, data: player(1) });
		await playerCache.fetchByDate(1, new Date(2026, 6, 15).getTime());
		await playerCache.fetchByDate(1, new Date(2026, 7, 15).getTime());
		expect(getPlayerInfo).toHaveBeenCalledTimes(2);
	});
});
