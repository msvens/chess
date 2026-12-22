import type { TableDensity } from '@msvens/mellow-ui';

/**
 * Desktop row height from the number of rows, as chess's tables have always sized themselves:
 * a short table gets room, a long one stays compact so more of it fits on screen.
 * mellow-ui's Table takes a fixed density, so chess picks it here.
 */
export function densityForRows(count: number): TableDensity {
	if (count <= 10) return 'comfortable';
	if (count <= 20) return 'normal';
	return 'compact';
}
