// Each line below imports a component from its file
// The name after "import" must exactly match what's written after "export default" in that file
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Work from './components/Work'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'

// App is the "root" component — it assembles all sections in order
// <> </> is called a Fragment acts as  single parent wrapping around everything bu disappears from the HTML output
function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Work />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App