import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Skills from './components/Skills.jsx'
import Education from './components/Education.jsx'
import Extras from './components/Extras.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <>
      <Hero />
      <main>
        <About />
        <Experience />
        <Skills />
        <Education />
        <Extras />
      </main>
      <Footer />
    </>
  )
}

export default App
