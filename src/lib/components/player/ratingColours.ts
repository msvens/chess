/**
 * One colour per rating, shared by the rating chart's lines and the monthly
 * estimate's dots, so a time control reads the same in both. Data colours:
 * fixed in every theme.
 */
export const RATING_COLOURS = {
	lask: '#d97706',
	standard: '#0284c7',
	rapid: '#be123c',
	blitz: '#059669'
} as const;
