import { fireEvent, render, screen } from '@testing-library/react'
import GenreFilter from './GenreFilter'
import { describe, expect, jest, test } from '@jest/globals'

const filters = [
  { id: 'all', label: 'Все жанры' },
  { id: 'scifi', label: 'Sci-Fi' },
  { id: 'drama', label: 'Драма' },
]

describe('GenreFilter', () => {
  test('рендерит список кнопок жанров и текущий порог рейтинга', () => {
    render(
      <GenreFilter
        filters={filters}
        activeGenreId="scifi"
        minRating={7.5}
        onGenreSelect={jest.fn()}
      />,
    )

    expect(screen.getByRole('heading', { name: 'Фильтр по жанру' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Все жанры' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sci-Fi' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Драма' })).toBeInTheDocument()
    expect(screen.getByText('Минимальный рейтинг: 7.5 и выше.')).toBeInTheDocument()
  })

  test('вызывает callback с id выбранного жанра', () => {
    const onGenreSelect = jest.fn()

    render(
      <GenreFilter
        filters={filters}
        activeGenreId="all"
        minRating={8}
        onGenreSelect={onGenreSelect}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Драма' }))
    expect(onGenreSelect).toHaveBeenCalledWith('drama')
  })

  test('помечает активный жанр как primary-кнопку', () => {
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
