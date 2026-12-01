import { beforeEach, describe, expect, it } from 'vitest';
import {
	initialDivision,
	initialInfoColumn,
	isDivision,
	saveDivision,
	saveInfoColumn
} from './juniorPrefs';

describe('juniorPrefs', () => {
	beforeEach(() => localStorage.clear());

	it('opens on the open series until told otherwise', () => {
		expect(initialDivision()).toBe('open');
		saveDivision('girls');
		expect(initialDivision()).toBe('girls');
	});

	it('ignores a stored division that is not one', () => {
		localStorage.setItem('junior-jgp-division', 'boys');
		expect(initialDivision()).toBe('open');
		expect(isDivision('boys')).toBe(false);
	});

	it('shows Elo until birth year is picked, and ignores anything else stored', () => {
		expect(initialInfoColumn()).toBe('elo');
		saveInfoColumn('born');
		expect(initialInfoColumn()).toBe('born');
		localStorage.setItem('junior-jgp-info-column', 'rating');
		expect(initialInfoColumn()).toBe('elo');
	});
});
