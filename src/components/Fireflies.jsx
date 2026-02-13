import { useMemo } from 'react'
import './Fireflies.css'

function Fireflies() {
  const fireflies = useMemo(() => {
    return Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 2 + Math.random() * 4,
      size: 2 + Math.random() * 4,
    }))
  }, [])

  return (
    <div className="fireflies" aria-hidden="true">
      {fireflies.map((f) => (
        <div
          key={f.id}
          className="firefly"
          style={{
            left: `${f.left}%`,
            top: `${f.top}%`,
            animationDelay: `${f.delay}s`,
            animationDuration: `${f.duration}s`,
            width: `${f.size}px`,
            height: `${f.size}px`,
          }}
        />
      ))}
    </div>
  )
}

export default Fireflies
