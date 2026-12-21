import { render, screen, within } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import SelectableList from './SelectableList.svelte';
import type { SelectableListItem } from './listItems';

const items: SelectableListItem[] = [
	{ id: 'a', label: 'Standard' },
	{ id: 'b', label: 'Rapid' },
	{ id: 'c', label: 'Blixt', subtitle: 'Blitz' }
];

function renderList(props: Partial<Record<string, unknown>> = {}) {
	const onSelect = vi.fn();
	render(SelectableList, { props: { items, selectedId: 'b', onSelect, ...props } });
	return { onSelect };
}

describe('SelectableList', () => {
	it('renders every option inline, and marks the selected one', () => {
		renderList();
		expect(screen.getAllByRole('option')).toHaveLength(3);
		expect(screen.getByRole('option', { name: 'Rapid' })).toHaveAttribute('aria-selected', 'true');
		expect(screen.getByRole('option', { name: 'Standard' })).toHaveAttribute(
			'aria-selected',
			'false'
		);
	});

	it('selects on click', async () => {
		const { onSelect } = renderList();
		await userEvent.setup().click(screen.getByRole('option', { name: 'Standard' }));
		expect(onSelect).toHaveBeenCalledWith('a');
	});

	it('shows a subtitle and a title when given', () => {
		renderList({ title: 'Speltempo' });
		expect(screen.getByRole('heading', { name: 'Speltempo' })).toBeInTheDocument();
		expect(screen.getByText('Blitz')).toBeInTheDocument();
	});
});

describe('SelectableList — grouped items', () => {
	const grouped: SelectableListItem[] = [
		{ id: 'formats', label: 'Formats' },
		{ id: 'basics', label: 'Basics', group: 'Elo' },
		{ id: 'formula', label: 'Formula', group: 'Elo' }
	];

	it('puts grouped items in a named group under a heading', () => {
		renderList({ items: grouped, selectedId: 'formats' });

		const group = screen.getByRole('group', { name: 'Elo' });
		expect(
			within(group)
				.getAllByRole('option')
				.map((o) => o.textContent?.trim())
		).toEqual(['Basics', 'Formula']);
		// The heading is text, not something to pick.
		expect(screen.queryByRole('option', { name: 'Elo' })).toBeNull();
	});

	it('selects a grouped item', async () => {
		const { onSelect } = renderList({ items: grouped, selectedId: 'formats' });
		await userEvent.setup().click(screen.getByRole('option', { name: 'Formula' }));
		expect(onSelect).toHaveBeenCalledWith('formula');
	});

	it('adds no group to a list without groups', () => {
		renderList();
		expect(screen.queryByRole('group')).toBeNull();
	});
});
