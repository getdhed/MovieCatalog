import { fireEvent, render, screen } from '@testing-library/react'
import MovieCard from './MovieCard'
import { describe, expect, jest, test } from '@jest/globals'

const movie = {
  id: 101,
  title: 'Interstellar',
  description: 'A team of explorers travels through a wormhole.',
  genreLabel: 'Sci-Fi',
  year: 2014,
  rating: 8.7,
  durationMinutes: 169,
  poster: '\u{1F680}',
}

describe('MovieCard', () => {
  test('renders the main movie information', () => {
    render(
      <MovieCard
        movie={movie}
        onOpenDetails={jest.fn()}
        onAddToWatchlist={jest.fn()}
      />,
    )

    expect(screen.getByRole('heading', { name: 'Interstellar' })).toBeInTheDocument()
    expect(screen.getByText(/2014 \/ Sci-Fi \/ 2 h 49 min/)).toBeInTheDocument()
    expect(
      screen.getByText('A team of explorers travels through a wormhole.'),
    ).toBeInTheDocument()
    expect(screen.getByText('8.7/10')).toBeInTheDocument()
  })

  test('calls handlers when action buttons are clicked', () => {
    const onOpenDetails = jest.fn()
    const onAddToWatchlist = jest.fn()

    render(
      <MovieCard
        movie={movie}
        onOpenDetails={onOpenDetails}
        onAddToWatchlist={onAddToWatchlist}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Details' }))
    fireEvent.click(screen.getByRole('button', { name: 'Watchlist' }))

    expect(onOpenDetails).toHaveBeenCalledWith(movie)
    expect(onAddToWatchlist).toHaveBeenCalledWith(movie)
  })
})
