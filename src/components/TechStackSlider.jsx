import './TechStackSlider.css'

function TechStackSlider() {
  const techs = [
    { name: 'React' },
    { name: 'Node.js' },
    { name: 'TypeScript' },
    { name: 'Python' },
    { name: 'PostgreSQL' },
    { name: 'Vue' },
  ]

  const items = [...techs, ...techs]

  return (
    <section id="tech" className="tech-slider">
      <div className="tech-slider__track">
        {items.map((tech, i) => (
          <div key={i} className="tech-slider__item">
            <span className="tech-slider__name">{tech.name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default TechStackSlider
