import styles from './Card.module.css'

function Card({ children, className = '' }) {
  return <article className={`${styles.card} ${className}`.trim()}>{children}</article>
}

export default Card
