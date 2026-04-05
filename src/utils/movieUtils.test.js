import { calculateRating, formatDuration } from './movieUtils'
import { describe, expect, test } from '@jest/globals'

describe('movieUtils', () => {
  describe('formatDuration', () => {
    test('форматирует минуты в часы и минуты', () => {
      expect(formatDuration(95)).toBe('1 ч 35 мин')
    })

    test('форматирует целые часы без минут', () => {
      expect(formatDuration(120)).toBe('2 ч')
    })

    test('форматирует короткую длительность без часов', () => {
      expect(formatDuration(45)).toBe('45 мин')
    })

    test('возвращает 0 мин для некорректного значения', () => {
      expect(formatDuration(-10)).toBe('0 мин')
      expect(formatDuration('abc')).toBe('0 мин')
    })
  })

  describe('calculateRating', () => {
    test('считает средний рейтинг и округляет до 1 знака', () => {
      expect(calculateRating([8.2, 7.8, 8.0])).toBe(8)
      expect(calculateRating([8.4, 8.6])).toBe(8.5)
    })

    test('возвращает 0 для пустого или некорректного списка', () => {
      expect(calculateRating([])).toBe(0)
      expect(calculateRating(null)).toBe(0)
    })
  })
})
