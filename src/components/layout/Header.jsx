import Button from '../ui/Button'
import styles from './Header.module.css'

function Header({ title, subtitle, categories, onCatalogClick }) {
  return (
    <header className={styles.header}>
      <div className={styles.topRow}>
        <div>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>
        <Button variant="ghost" onClick={onCatalogClick}>
          Открыть каталог
        </Button>
      </div>

      <div className={styles.categories}>
        {categories.map((category) => (
          <span key={category} className={styles.category}>
            {category}
          </span>
        ))}
      </div>
    </header>
  )
}

export default Header
