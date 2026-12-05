import Header from './components/Header'
import About from './components/About'
import Services from './components/Services'
import Projects from './components/Projects'
import Chatbot from './components/Chatbot'
import Pricing from './components/Pricing'
import Skills from './components/Skills'
import Contact from './components/Contact'

function App() {
  return (
    <>
      <Header />
      <main id="top">
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <h1>Abdul | AI Solutions</h1>
              <p className="tagline">
                Building Intelligent AI Solutions for Real-World Problems.
              </p>
              <div className="cta">
                <a className="btn main" href="#projects">View Projects</a>
                <a className="btn" href="#services">Explore Services</a>
                <a className="btn" href="#contact">Contact Me</a>
                <a
                  className="btn"
                  href={`${import.meta.env.BASE_URL}Abdul_Razaq_Khan_CV.pdf`}
                  download
                >
                  Download CV
                </a>
              </div>
            </div>
            <div className="photo">
              <img
                src={`${import.meta.env.BASE_URL}photo.jpeg`}
                alt="Abdul Razaq Khan"
              />
            </div>
          </div>
        </section>

        <About />
        <Services />
        <Projects />
        <Chatbot />
        <Pricing />
        <Skills />
        <Contact />
      </main>

      <footer>
        <div className="wrap">© 2026 Abdul Razaq Khan</div>
      </footer>
    </>
  )
}

export default App