// @vitest-environment node
/**
 * Live contract tests against the SSF API, the FIDE path (mfide behind nginx) and
 * Stockholms Schackförbund's standings API.
 *
 * Scope is deliberately narrow: only the upstream behaviours that exist as
 * assumptions in OUR proxy configuration (`vite.config.ts` in dev, nginx in prod).
 * If an upstream changes one of these, the config is silently wrong — usually in
 * the "everything 404s" direction — and a scheduled run tells us before a user does.
 *
 * Endpoint coverage and DTO shapes are NOT tested here. @msvens/schack-se-sdk owns
 * that and does it thoroughly (mfide.integration.test.ts plus eight SSF suites);
 * duplicating it would just mean maintaining the same assertions twice.
 *
 * What remains is what the SDK has no reason to check: that a trailing slash still
 * changes the outcome (it only matters because we rewrite paths), and that SSF still
 * grants no CORS access (a browser concern; the SDK is node-only).
 *
 * Excluded from `pnpm test` and run by `pnpm test:integration` (see
 * .github/workflows/integration.yml), so a flaky upstream cannot block a merge.
 */
import { describe, expect, it } from 'vitest';
import {
	FIDE_BASE,
	SSF_BASE,
	STHLM_BASE,
	fideUnreachable,
	ssfUnreachable,
	sthlmUnreachable
} from './helpers/liveProbe';

describe.skipIf(await ssfUnreachable())('SSF upstream contract', () => {
	// The rule the entire proxy design rests on. Both proxies use prefix
	// substitution precisely so these paths pass through untouched; if SSF ever
	// starts accepting (or redirecting) the trailing-slash form, the comments
	// warning against normalisation become stale and this test should be revisited.
	const trailingSlashSensitive = [
		'/organisation/districts',
		'/tournament/tournament/id/5685',
		'/tournamentresults/table/id/16642',
		'/player/408550/date/2026-01-01'
	];

	it.each(trailingSlashSensitive)('GET %s succeeds WITHOUT a trailing slash', async (path) => {
		const res = await fetch(`${SSF_BASE}${path}`);
		expect(res.status).toBe(200);
	});

	it.each(trailingSlashSensitive)('GET %s 404s WITH a trailing slash', async (path) => {
		const res = await fetch(`${SSF_BASE}${path}/`);
		expect(res.status).toBe(404);
	});

	// Why the proxy exists at all: the SDK forces a CORS preflight by sending
	// Content-Type on every request, and SSF's answer grants no access. The status
	// doesn't matter (403 until 2026-12-29, 200 since): a browser blocks the request
	// whenever Access-Control-Allow-Origin is missing. If SSF ever sends it, a
	// direct-from-browser build becomes possible — worth knowing.
	it('still grants no CORS access, so a proxy stays mandatory', async () => {
		const res = await fetch(`${SSF_BASE}/organisation/districts`, {
			method: 'OPTIONS',
			headers: {
				Origin: 'https://chess.msvens.com',
				'Access-Control-Request-Method': 'GET',
				'Access-Control-Request-Headers': 'content-type'
			}
		});
		expect(res.headers.get('access-control-allow-origin')).toBeNull();
	});
});

describe.skipIf(await fideUnreachable())('FIDE (mfide via chess.msvens.com) contract', () => {
	// nginx adds the API key, so the endpoints the app calls answer without one.
	it.each(['/v1/players/1503014', '/v1/players/search?q=carlsen', '/v1/top?limit=1'])(
		'GET %s answers without a key',
		async (path) => {
			const res = await fetch(`${FIDE_BASE}${path}`);
			expect(res.status).toBe(200);
		}
	);

	// Only the endpoints the app uses pass; the rest of mfide stays behind a key.
	it('does not expose the rest of mfide', async () => {
		const res = await fetch(`${FIDE_BASE}/v1/key`);
		expect(res.status).toBe(404);
	});
});

describe.skipIf(await sthlmUnreachable())('Stockholms Schackförbund upstream contract', () => {
	// Same rule as SSF, and the same reason the proxy must not normalise slashes.
	const standings = ['/standings/jgp', '/standings/flickornas'];

	it.each(standings)('GET %s succeeds WITHOUT a trailing slash', async (path) => {
		const res = await fetch(`${STHLM_BASE}${path}`);
		expect(res.status).toBe(200);
	});

	it.each(standings)('GET %s 404s WITH a trailing slash', async (path) => {
		const res = await fetch(`${STHLM_BASE}${path}/`);
		expect(res.status).toBe(404);
	});
});
