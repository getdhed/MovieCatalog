import styles from './RatingStars.module.css'

function RatingStars({ rating }) {
  const starsCount = Math.round(rating / 2)
  const stars = Array.from({ length: 5 }, (_, index) =>
    index < starsCount ? '\u2605' : '\u2606',
  ).join('')

  return (
    <p className={styles.rating}>
      <span className={styles.stars}>{stars}</span>
      <span>{rating.toFixed(1)}/10</span>
    </p>
  )
}

export default RatingStars
