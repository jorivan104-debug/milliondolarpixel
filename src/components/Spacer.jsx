import './Spacer.css'

function Spacer({ size = 'md', className = '' }) {
  const sizeClass = `spacer--${size}`
  const classes = `spacer ${sizeClass} ${className}`.trim()

  return <div className={classes} aria-hidden="true" />
}

export default Spacer
