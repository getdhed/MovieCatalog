import { render, screen } from '@testing-library/react'
import RatingStars from './RatingStars'
import { describe, expect, test } from '@jest/globals'

describe('RatingStars', () => {
  test('shows stars and the numeric rating', () => {
    render(<RatingStars rating={8.4} />)

    expect(screen.getByText('★★★★☆')).toBeInTheDocument()
    expect(screen.getByText('8.4/10')).toBeInTheDocument()
  })

  test('rounds the number of stars correctly', () => {
    render(<RatingStars rating={5.9} />)

    expect(screen.getByText('★★★☆☆')).toBeInTheDocument()
  })
})
