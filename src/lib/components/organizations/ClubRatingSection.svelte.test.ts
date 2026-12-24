import { render, screen } from '@testing-library/svelte';
import { describe, expect, it, vi } from 'vitest';
import type { PlayerInfoDto } from '$lib/api';
import ClubRatingSection from './ClubRatingSection.svelte';

vi.mock('$app/navigation', () => ({ goto: vi.fn() }));

const player = (id: number, lastName: string) =>
	({ id, firstName: 'A', lastName, elo: { rating: 2000 } }) as PlayerInfoDto;

describe('ClubRatingSection', () => {
	it('shows that a new list is loading, not the old one, when the district changes', async () => {
		const first = vi.fn().mockResolvedValue({ status: 200, data: [player(1, 'Carlsen')] });
		const { rerender } = render(ClubRatingSection, { props: { fetchRatings: first } });
		expect(await screen.findByText('Carlsen')).toBeInTheDocument();

		await rerender({ fetchRatings: () => new Promise(() => {}) });

		expect(screen.getByText('Laddar rating, ha tålamod...')).toBeInTheDocument();
		expect(screen.queryByText('Carlsen')).toBeNull();
	});
});
