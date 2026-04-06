import styles from './SearchBox.module.css'

function SearchBox({ query, onSearchChange }) {
  return (
    <section className={styles.wrapper}>
      <label className={styles.label} htmlFor="movie-search">
        Search by title
      </label>
      <input
        id="movie-search"
        type="text"
        className={styles.input}
        value={query}
        placeholder="Enter a movie title"
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </section>
  )
}

export default SearchBox
