import './Button.css'

function Button({ children, variant = 'primary', size = 'md', className = '', ...props }) {
  const baseClass = 'btn'
  const variantClass = `btn--${variant}`
  const sizeClass = `btn--${size}`
  const classes = `${baseClass} ${variantClass} ${sizeClass} ${className}`.trim()

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}

export default Button
