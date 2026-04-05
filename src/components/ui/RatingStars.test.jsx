import { render, screen } from '@testing-library/react'
import RatingStars from './RatingStars'
import { describe, expect, test } from '@jest/globals'

describe('RatingStars', () => {
  test('показывает звезды и числовой рейтинг', () => {
    render(<RatingStars rating={8.4} />)

    expect(screen.getByText('★★★★☆')).toBeInTheDocument()
    expect(screen.getByText('8.4/10')).toBeInTheDocument()
  })

  test('корректно округляет количество звезд', () => {
    render(<RatingStars rating={5.9} />)

    expect(screen.getByText('★★★☆☆')).toBeInTheDocument()
  })
})
