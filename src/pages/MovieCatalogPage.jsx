import GenreFilter from '../components/features/GenreFilter'
import MovieGrid from '../components/features/MovieGrid'
import SearchBox from '../components/features/SearchBox'
import TrailerSlider from '../components/features/TrailerSlider'
import Header from '../components/layout/Header'
import styles from './MovieCatalogPage.module.css'

function MovieCatalogPage({
  title,
  subtitle,
  categories,
  movies,
  genreFilters,
  activeGenreId,
  searchQuery,
  minRating,
  trailerMovies,
  onGenreSelect,
  onSearchChange,
  onOpenDetails,
  onAddToWatchlist,
}) {
  const moviesCount = movies.length

  return (
    <div className={styles.page}>
      <Header
        title={title}
        subtitle={subtitle}
        categories={categories}
        onCatalogClick={() => onGenreSelect(activeGenreId)}
      />

      <main className={styles.content}>
        <section className={styles.filters}>
          <SearchBox query={searchQuery} onSearchChange={onSearchChange} />
          <GenreFilter
            filters={genreFilters}
            activeGenreId={activeGenreId}
            minRating={minRating}
            onGenreSelect={onGenreSelect}
          />
        </section>

        <section className={styles.catalog}>
          <p className={styles.counter}>Movies found: {moviesCount}</p>
          <MovieGrid
            movies={movies}
            onOpenDetails={onOpenDetails}
            onAddToWatchlist={onAddToWatchlist}
          />
          <TrailerSlider movies={trailerMovies} />
        </section>
      </main>
    </div>
  )
}

export default MovieCatalogPage
