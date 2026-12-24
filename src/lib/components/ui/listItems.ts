import type { SelectOption } from '@msvens/mellow-ui';

/**
 * Items for chess's `SelectableList`, and their mapping to mellow-ui's `Select`.
 */
export interface SelectableListItem {
	id: string | number;
	label: string;
	subtitle?: string;
	/** Native tooltip on the row. */
	tooltip?: string;
	/**
	 * A heading this item sits under, indented. Consecutive items sharing it
	 * form one group; the heading itself cannot be selected.
	 */
	group?: string;
}

/** A run of consecutive items: under one heading, or ungrouped. */
export interface ListRun<T extends SelectableListItem> {
	group?: string;
	items: T[];
}

/**
 * Split a list into runs of consecutive items with the same `group`, so each
 * group renders once under its heading. A list without groups is one run.
 */
export function groupRuns<T extends SelectableListItem>(items: readonly T[]): ListRun<T>[] {
	const runs: ListRun<T>[] = [];
	for (const item of items) {
		const last = runs.at(-1);
		if (last && last.group === item.group) last.items.push(item);
		else runs.push({ group: item.group, items: [item] });
	}
	return runs;
}

/** The same items as options for mellow-ui's `Select`; `tooltip` becomes the option's `title`. */
export function toSelectOptions(
	items: readonly SelectableListItem[]
): SelectOption<string | number>[] {
	return items.map(({ id, label, subtitle, group, tooltip }) => ({
		value: id,
		label,
		subtitle,
		group,
		title: tooltip
	}));
}
