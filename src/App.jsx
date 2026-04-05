import MovieCatalogPage from './pages/MovieCatalogPage'
import { genreFilters, movies } from './data/movies'
import { calculateRating } from './utils/movieUtils'

const activeGenreId = 'scifi'
const searchQuery = 'the'
const minRating = 7.5

const activeGenre =
  genreFilters.find((genre) => genre.id === activeGenreId) ?? genreFilters[0]

const genreLabels = Object.fromEntries(
  genreFilters.map((genre) => [genre.id, genre.label]),
)

const normalizedMovies = movies.map((movie) => ({
  ...movie,
  rating: calculateRating(movie.ratings),
  genreLabel: genreLabels[movie.genreId] ?? movie.genreId,
}))

const filteredMovies = normalizedMovies
  .filter((movie) => {
    const matchesGenre =
      activeGenre.id === 'all' ? true : movie.genreId === activeGenre.id
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase())

    return matchesGenre && matchesSearch && movie.rating >= minRating
  })

function App() {
  const handleGenreSelect = (genreId) => {
    console.group('[debug] Выбор жанра')
    console.log(`[stub] Выбран жанр: ${genreId}`)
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
    console.group('[debug] Поиск')
    console.log(`[stub] Поисковый запрос: ${value}`)
    console.table([
      {
        query: value,
        length: value.length,
      },
    ])
    console.groupEnd()
  }

  const handleOpenDetails = (movie) => {
    console.log(`[stub] Открыть детали фильма: ${movie.title}`)
  }

  const handleAddToWatchlist = (movie) => {
    console.log(`[stub] Добавить в "Посмотреть позже": ${movie.title}`)
  }

  return (
    <MovieCatalogPage
      title="MovieCatalog"
      subtitle="Каталог фильмов на React-компонентах"
      categories={genreFilters.filter((genre) => genre.id !== 'all').map((genre) => genre.label)}
      movies={filteredMovies}
      genreFilters={genreFilters}
      activeGenreId={activeGenre.id}
      searchQuery={searchQuery}
      minRating={minRating}
      onGenreSelect={handleGenreSelect}
      onSearchChange={handleSearchChange}
      onOpenDetails={handleOpenDetails}
      onAddToWatchlist={handleAddToWatchlist}
    />
  )
}

export default App
