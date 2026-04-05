import MovieCard from './MovieCard'
import styles from './MovieGrid.module.css'

function MovieGrid({ movies, onOpenDetails, onAddToWatchlist }) {
  if (movies.length === 0) {
    return <p className={styles.empty}>Фильмы по текущим фильтрам не найдены.</p>
  }

  return (
    <section className={styles.grid}>
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onOpenDetails={onOpenDetails}
          onAddToWatchlist={onAddToWatchlist}
        />
      ))}
    </section>
  )
}

export default MovieGrid
