import Header from './components/Header'
import Hero from './components/Hero'
import Comparativa from './components/Comparativa'
import Features from './components/Features'
import Process from './components/Process'
import About from './components/About'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import TechStackSlider from './components/TechStackSlider'
import BackToTop from './components/BackToTop'
import Fireflies from './components/Fireflies'

function App() {
  return (
    <div className="app">
      <Fireflies />
      <div className="app__content">
        <Header />
        <main>
<Hero />
        <Comparativa />
        <Features />
<Process />
        <About />
        <TechStackSlider />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      </div>
    </div>
  )
}

export default App
