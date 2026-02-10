import './Card.css'

function Card({ children, className = '', variant = 'default', ...props }) {
  const baseClass = 'card'
  const variantClass = variant !== 'default' ? `card--${variant}` : ''
  const classes = `${baseClass} ${variantClass} ${className}`.trim()

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}

export default Card
