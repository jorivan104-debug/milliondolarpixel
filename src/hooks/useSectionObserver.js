import { useState, useEffect } from 'react'

const sections = ['hero', 'comparativa', 'features', 'process', 'about', 'faq', 'contact']

export function useSectionObserver() {
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const observers = sections.map((id) => {
      const el = document.getElementById(id)
      if (!el) return null
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id)
        },
        { threshold: 0.3, rootMargin: '-80px 0px 0px 0px' }
      )
      observer.observe(el)
      return () => observer.disconnect()
    })
    return () => observers.forEach((fn) => fn && fn())
  }, [])

  return activeSection
}
