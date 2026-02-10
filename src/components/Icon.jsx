import './Icon.css'
import { useState } from 'react'

function Icon({ src, alt, fallback, className = '' }) {
  const [imageError, setImageError] = useState(false)

  return (
    <div className={`icon ${className}`}>
      {src && !imageError ? (
        <img 
          src={src} 
          alt={alt}
          className="icon__image"
          onError={() => setImageError(true)}
        />
      ) : (
        <span className="icon__fallback">{fallback || '•'}</span>
      )}
    </div>
  )
}

export default Icon
