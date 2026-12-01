/**
 * localStorage-backed preferences for the JGP page: the division last looked at,
 * and whether the table shows Elo or birth year.
 * Ports `components/junior/juniorPrefs.ts`.
 *
 * The React version wrote its own `typeof window` and try/catch guards; those
 * live in `$lib/storage` now, so what is left is the key and validation.
 */
import { safeGetItem, safeSetItem } from '$lib/storage';
import type { JgpDivision } from '$lib/api/sthlm';

const DIVISION_KEY = 'junior-jgp-division';
const INFO_COLUMN_KEY = 'junior-jgp-info-column';

/** The column between name and club: rapid Elo, or birth year as the official table has. */
export type JgpInfoColumn = 'elo' | 'born';

export const JGP_DIVISIONS: readonly JgpDivision[] = ['open', 'girls'];

export function isDivision(value: string | null | undefined): value is JgpDivision {
	return !!value && (JGP_DIVISIONS as readonly string[]).includes(value);
}

/** The division to open with: the last one used, else the open series. */
export function initialDivision(): JgpDivision {
	const saved = safeGetItem(DIVISION_KEY);
	return isDivision(saved) ? saved : 'open';
}

export function saveDivision(division: JgpDivision): void {
	safeSetItem(DIVISION_KEY, division);
}

/** Elo unless birth year was picked last time. */
export function initialInfoColumn(): JgpInfoColumn {
	return safeGetItem(INFO_COLUMN_KEY) === 'born' ? 'born' : 'elo';
}

export function saveInfoColumn(column: JgpInfoColumn): void {
	safeSetItem(INFO_COLUMN_KEY, column);
}
