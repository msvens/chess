import { describe, expect, it } from 'vitest';
import { densityForRows } from './tableDensity';

describe('densityForRows', () => {
	it('gives short tables room and keeps long ones compact', () => {
		expect([0, 10, 11, 20, 21, 300].map(densityForRows)).toEqual([
			'comfortable',
			'comfortable',
			'normal',
			'normal',
			'compact',
			'compact'
		]);
	});
});
