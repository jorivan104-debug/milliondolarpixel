import './Typography.css'

function Typography({ 
  as: Component = 'p', 
  variant = 'body', 
  weight = 'regular',
  className = '',
  children,
  ...props 
}) {
  const baseClass = 'typography'
  const variantClass = `typography--${variant}`
  const weightClass = `typography--${weight}`
  const classes = `${baseClass} ${variantClass} ${weightClass} ${className}`.trim()

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  )
}

export default Typography
