export function formatDuration(totalMinutes) {
  if (!Number.isFinite(totalMinutes) || totalMinutes < 0) {
    return '0 min'
  }

  const roundedMinutes = Math.floor(totalMinutes)
  const hours = Math.floor(roundedMinutes / 60)
  const minutes = roundedMinutes % 60

  if (hours === 0) {
    return `${minutes} min`
  }

  if (minutes === 0) {
    return `${hours} h`
  }

  return `${hours} h ${minutes} min`
}

export function calculateRating(scoreList) {
  if (!Array.isArray(scoreList) || scoreList.length === 0) {
    return 0
  }

  const total = scoreList.reduce((sum, score) => sum + score, 0)
  const average = total / scoreList.length

  return Number(average.toFixed(1))
}
