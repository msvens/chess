import { render, screen, within } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import RoundTabs from './RoundTabs.svelte';

// Keeping the active round in view is mellow-ui's Tabs' job, and tested there.

function setup(activeRound: number | null, dateOf: (round: number) => string = () => '') {
	const onSelect = vi.fn();
	render(RoundTabs, { props: { rounds: [1, 2, 3], activeRound, dateOf, onSelect } });
	return { onSelect };
}

describe('the round tabs', () => {
	it('names each round, in a strip named for screen readers', () => {
		setup(2);
		const strip = screen.getByRole('tablist', { name: 'Ronder' });
		expect(
			within(strip)
				.getAllByRole('tab')
				.map((tab) => tab.textContent?.trim())
		).toEqual(['Rond 1', 'Rond 2', 'Rond 3']);
	});

	it('marks only the active round', () => {
		setup(2);
		expect(screen.getByRole('tab', { selected: true })).toHaveTextContent('Rond 2');
		expect(screen.getAllByRole('tab', { selected: false })).toHaveLength(2);
	});

	it('marks none before a round is chosen', () => {
		setup(null);
		expect(screen.queryByRole('tab', { selected: true })).toBeNull();
	});

	it('reports the round that was chosen', async () => {
		const { onSelect } = setup(1);
		await userEvent.setup().click(screen.getByRole('tab', { name: 'Rond 3' }));
		expect(onSelect).toHaveBeenCalledWith(3);
	});

	it('shows a date only where there is one', () => {
		setup(1, (round) => (round === 2 ? '12 jan' : ''));
		expect(screen.getByRole('tab', { name: /Rond 2/ })).toHaveTextContent('12 jan');
		expect(screen.getByRole('tab', { name: 'Rond 1' }).textContent?.trim()).toBe('Rond 1');
	});
});
