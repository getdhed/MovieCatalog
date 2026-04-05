import styles from './Button.module.css'

function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
}) {
  const classes = `${styles.button} ${styles[variant]} ${styles[size]}`

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  )
}

export default Button
