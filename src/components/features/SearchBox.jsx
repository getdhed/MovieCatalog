import styles from './SearchBox.module.css'

function SearchBox({ query, onSearchChange }) {
  return (
    <section className={styles.wrapper}>
      <label className={styles.label} htmlFor="movie-search">
        Поиск по названию
      </label>
      <input
        id="movie-search"
        type="text"
        className={styles.input}
        defaultValue={query}
        placeholder="Введите название фильма"
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </section>
  )
}

export default SearchBox
