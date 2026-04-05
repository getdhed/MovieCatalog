import { fireEvent, render, screen } from '@testing-library/react'
import MovieCard from './MovieCard'
import { describe, expect, jest, test } from '@jest/globals'

const movie = {
  id: 101,
  title: 'Interstellar',
  description: 'Команда исследователей отправляется через червоточину.',
  genreLabel: 'Sci-Fi',
  year: 2014,
  rating: 8.7,
  durationMinutes: 169,
  poster: '🚀',
}

describe('MovieCard', () => {
  test('рендерит основную информацию о фильме', () => {
    render(
      <MovieCard
        movie={movie}
        onOpenDetails={jest.fn()}
        onAddToWatchlist={jest.fn()}
      />,
    )

    expect(screen.getByRole('heading', { name: 'Interstellar' })).toBeInTheDocument()
    expect(screen.getByText(/2014 • Sci-Fi • 2 ч 49 мин/)).toBeInTheDocument()
    expect(
      screen.getByText('Команда исследователей отправляется через червоточину.'),
    ).toBeInTheDocument()
    expect(screen.getByText('8.7/10')).toBeInTheDocument()
  })

  test('вызывает обработчики по клику на кнопки действий', () => {
    const onOpenDetails = jest.fn()
    const onAddToWatchlist = jest.fn()

    render(
      <MovieCard
        movie={movie}
        onOpenDetails={onOpenDetails}
        onAddToWatchlist={onAddToWatchlist}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Подробнее' }))
    fireEvent.click(screen.getByRole('button', { name: 'В список' }))

    expect(onOpenDetails).toHaveBeenCalledWith(movie)
    expect(onAddToWatchlist).toHaveBeenCalledWith(movie)
  })
})
