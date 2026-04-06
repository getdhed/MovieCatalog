import Button from '../ui/Button'
import styles from './GenreFilter.module.css'

function GenreFilter({ filters, activeGenreId, minRating, onGenreSelect }) {
  return (
    <section className={styles.wrapper}>
      <h2 className={styles.title}>Filter by genre</h2>
      <div className={styles.actions}>
        {filters.map((genre) => (
          <Button
            key={genre.id}
            size="sm"
            variant={genre.id === activeGenreId ? 'primary' : 'secondary'}
            onClick={() => onGenreSelect(genre.id)}
          >
            {genre.label}
          </Button>
        ))}
      </div>
      <p className={styles.note}>Minimum rating: {minRating} and above.</p>
    </section>
  )
}

export default GenreFilter
