import { describe, expect, it } from 'vitest';

/**
 * chess takes its theme colours from mellow-ui's tokens (`text-fg`, `bg-surface`, `border-line`,
 * `text-link`, `bg-accent`, `text-danger-text`, ...), so that a mellow-ui theme recolours the whole
 * app. A hard-coded gray, white, blue or status colour would stay as it is under every theme.
 */
const RAW_THEME_COLOUR =
	/(?<![\w-])(?:[a-z-]+:)*(?:text|bg|border|divide|ring|stroke|fill|outline)(?:-[trblxy])?-(?:(?:gray|slate|zinc|neutral)-\d+|dark-bg|blue-\d+|white|(?:red|amber|green)-\d+)(?:\/\d+)?(?![\w-])/g;

/** Colours that are chess's own on purpose, and stay the same whatever the theme. */
const ALLOWED: Record<string, string> = {
	'src/lib/components/ui/Badge.svelte': 'badge colours name a status, not a theme part',
	'src/lib/components/calendar/calendarColors.ts': 'one colour per tournament type',
	'src/lib/components/calendar/CalendarLegend.svelte':
		'the button shows three tournament-type dots',
	'src/lib/geo/clubIcon.ts': 'map pins sit on the map, not the page',
	'src/lib/geo/tournamentIcon.ts': 'map pins sit on the map, not the page',
	'src/lib/components/ui/QrCode.svelte': 'a QR code needs a white background to scan',
	'src/lib/components/print/PrintSheet.svelte': 'print sheets are paper: black on white',
	'src/lib/components/print/PrintableTournament.svelte': 'print sheets are paper: black on white',
	'src/lib/components/print/StandingsSheet.svelte': 'print sheets are paper: black on white',
	'src/lib/components/print/PairingSheet.svelte': 'print sheets are paper: black on white',
	'src/lib/components/print/TeamStandingsSheet.svelte': 'print sheets are paper: black on white',
	'src/lib/components/print/TeamPairingSheet.svelte': 'print sheets are paper: black on white'
};

const sources = import.meta.glob<string>('/src/**/*.{svelte,ts,css}', {
	query: '?raw',
	import: 'default',
	eager: true
});

describe('theme colours', () => {
	it('come from mellow-ui tokens everywhere but the files allowed their own', () => {
		const found = Object.entries(sources)
			.filter(([path]) => !path.endsWith('.test.ts'))
			.map(([path, text]) => [path.slice(1), text.match(RAW_THEME_COLOUR) ?? []] as const)
			.filter(([path, hits]) => hits.length > 0 && !(path in ALLOWED))
			.map(([path, hits]) => `${path}: ${[...new Set(hits)].join(' ')}`);
		expect(found).toEqual([]);
	});

	it('allows only files that still need it', () => {
		const stale = Object.keys(ALLOWED).filter(
			(path) => !(sources[`/${path}`] ?? '').match(RAW_THEME_COLOUR)
		);
		expect(stale).toEqual([]);
	});
});
