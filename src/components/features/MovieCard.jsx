import Button from '../ui/Button'
import Card from '../ui/Card'
import RatingStars from '../ui/RatingStars'
import styles from './MovieCard.module.css'
import { formatDuration } from '../../utils/movieUtils'

function MovieCard({ movie, onOpenDetails, onAddToWatchlist }) {
  return (
    <Card className={styles.movieCard}>
      <div className={styles.poster} aria-hidden="true">
        {movie.poster}
      </div>
      <p className={styles.meta}>
        {movie.year} • {movie.genreLabel} • {formatDuration(movie.durationMinutes)}
      </p>
      <h3 className={styles.title}>{movie.title}</h3>
      <p className={styles.description}>{movie.description}</p>
      <RatingStars rating={movie.rating} />
      <div className={styles.actions}>
        <Button size="sm" variant="secondary" onClick={() => onOpenDetails(movie)}>
          Подробнее
        </Button>
        <Button size="sm" onClick={() => onAddToWatchlist(movie)}>
          В список
        </Button>
      </div>
    </Card>
  )
}

export default MovieCard
