import { fireEvent, render, screen } from '@testing-library/react'
import GenreFilter from './GenreFilter'
import { describe, expect, jest, test } from '@jest/globals'

const filters = [
  { id: 'all', label: 'All genres' },
  { id: 'scifi', label: 'Sci-Fi' },
  { id: 'drama', label: 'Drama' },
]

describe('GenreFilter', () => {
  test('renders genre buttons and current minimum rating', () => {
    render(
      <GenreFilter
        filters={filters}
        activeGenreId="scifi"
        minRating={7.5}
        onGenreSelect={jest.fn()}
      />,
    )

    expect(screen.getByRole('heading', { name: 'Filter by genre' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'All genres' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sci-Fi' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Drama' })).toBeInTheDocument()
    expect(screen.getByText('Minimum rating: 7.5 and above.')).toBeInTheDocument()
  })

  test('calls callback with the selected genre id', () => {
    const onGenreSelect = jest.fn()

    render(
      <GenreFilter
        filters={filters}
        activeGenreId="all"
        minRating={8}
        onGenreSelect={onGenreSelect}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Drama' }))
    expect(onGenreSelect).toHaveBeenCalledWith('drama')
  })

  test('marks the active genre as primary button', () => {
    render(
      <GenreFilter
        filters={filters}
        activeGenreId="scifi"
        minRating={8}
        onGenreSelect={jest.fn()}
      />,
    )

    expect(screen.getByRole('button', { name: 'Sci-Fi' }).className).toMatch(/primary/)
  })
})
