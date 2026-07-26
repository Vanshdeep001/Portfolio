import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import SiteFooter from './sections/SiteFooter'

const App = () => {
  return (
    <div style={{ fontFamily: '"Space Mono", monospace' }} className="bg-black">
      <Hero />
      <About />
      <Projects />
      <SiteFooter />
    </div>
  )
}

export default App
