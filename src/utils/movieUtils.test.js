import { calculateRating, formatDuration } from './movieUtils'
import { describe, expect, test } from '@jest/globals'

describe('movieUtils', () => {
  describe('formatDuration', () => {
    test('formats minutes into hours and minutes', () => {
      expect(formatDuration(95)).toBe('1 h 35 min')
    })

    test('formats full hours without minutes', () => {
      expect(formatDuration(120)).toBe('2 h')
    })

    test('formats short duration without hours', () => {
      expect(formatDuration(45)).toBe('45 min')
    })

    test('returns 0 min for invalid input', () => {
      expect(formatDuration(-10)).toBe('0 min')
      expect(formatDuration('abc')).toBe('0 min')
    })
  })

  describe('calculateRating', () => {
    test('calculates average rating and rounds to one decimal place', () => {
      expect(calculateRating([8.2, 7.8, 8.0])).toBe(8)
      expect(calculateRating([8.4, 8.6])).toBe(8.5)
    })

    test('returns 0 for empty or invalid list', () => {
      expect(calculateRating([])).toBe(0)
      expect(calculateRating(null)).toBe(0)
    })
  })
})
