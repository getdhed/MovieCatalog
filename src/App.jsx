import { useState } from 'react'
import MovieCatalogPage from './pages/MovieCatalogPage'
import { genreFilters, movies } from './data/movies'
import { calculateRating } from './utils/movieUtils'

const minRating = 7.5

const genreLabels = Object.fromEntries(
  genreFilters.map((genre) => [genre.id, genre.label]),
)

function App() {
  const [activeGenreId, setActiveGenreId] = useState('scifi')
  const [searchQuery, setSearchQuery] = useState('the')

  const activeGenre =
    genreFilters.find((genre) => genre.id === activeGenreId) ?? genreFilters[0]

  const normalizedMovies = movies.map((movie) => ({
    ...movie,
    rating: calculateRating(movie.ratings),
    genreLabel: genreLabels[movie.genreId] ?? movie.genreId,
  }))

  const filteredMovies = normalizedMovies.filter((movie) => {
    const matchesGenre =
      activeGenre.id === 'all' ? true : movie.genreId === activeGenre.id
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase())

    return matchesGenre && matchesSearch && movie.rating >= minRating
  })

  const trailerMovies = normalizedMovies.filter((movie) => movie.trailerUrl)

  const handleGenreSelect = (genreId) => {
    setActiveGenreId(genreId)

    console.group('[debug] Genre selection')
    console.log(`[stub] Selected genre: ${genreId}`)
    console.table(
      genreFilters.map((genre) => ({
        id: genre.id,
        label: genre.label,
        selected: genre.id === genreId,
      })),
    )
    console.groupEnd()
  }

  const handleSearchChange = (value) => {
    setSearchQuery(value)

    console.group('[debug] Search')
    console.log(`[stub] Search query: ${value}`)
    console.table([
      {
        query: value,
        length: value.length,
      },
    ])
    console.groupEnd()
  }

  const handleOpenDetails = (movie) => {
    console.log(`[stub] Open movie details: ${movie.title}`)
  }

  const handleAddToWatchlist = (movie) => {
    console.log(`[stub] Add to watchlist: ${movie.title}`)
  }

  return (
    <MovieCatalogPage
      title="MovieCatalog"
      subtitle="Movie catalog built with React components"
      categories={genreFilters.filter((genre) => genre.id !== 'all').map((genre) => genre.label)}
      movies={filteredMovies}
      genreFilters={genreFilters}
      activeGenreId={activeGenre.id}
      searchQuery={searchQuery}
      minRating={minRating}
      trailerMovies={trailerMovies}
      onGenreSelect={handleGenreSelect}
      onSearchChange={handleSearchChange}
      onOpenDetails={handleOpenDetails}
      onAddToWatchlist={handleAddToWatchlist}
    />
  )
}

export default App
