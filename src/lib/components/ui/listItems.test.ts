import { describe, expect, it } from 'vitest';
import { groupRuns, toSelectOptions, type SelectableListItem } from './listItems';

const items: SelectableListItem[] = [
	{ id: 1, label: 'Stockholms Schacksällskap', subtitle: 'Stockholm', tooltip: 'SS' },
	{ id: 'all', label: 'Alla' },
	{ id: 3, label: 'Wasa SK', group: 'Stockholm' }
];

describe('groupRuns', () => {
	it('keeps consecutive items with the same group together', () => {
		const runs = groupRuns([
			{ id: 1, label: 'A', group: 'X' },
			{ id: 2, label: 'B', group: 'X' },
			{ id: 3, label: 'C' },
			{ id: 4, label: 'D', group: 'X' }
		]);
		expect(runs.map((run) => [run.group, run.items.map((i) => i.id)])).toEqual([
			['X', [1, 2]],
			[undefined, [3]],
			['X', [4]]
		]);
	});
});

describe('toSelectOptions', () => {
	it('carries id, label, subtitle and group over, and the tooltip as title', () => {
		expect(toSelectOptions(items)).toEqual([
			{
				value: 1,
				label: 'Stockholms Schacksällskap',
				subtitle: 'Stockholm',
				group: undefined,
				title: 'SS'
			},
			{ value: 'all', label: 'Alla', subtitle: undefined, group: undefined, title: undefined },
			{ value: 3, label: 'Wasa SK', subtitle: undefined, group: 'Stockholm', title: undefined }
		]);
	});
});
