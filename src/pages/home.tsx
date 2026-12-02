import Hero from '../components/hero'
import NavBar from '../components/navbar'
import About from '../components/about'
import ProjectsSection from '../components/projectSections'
import Contact from './contact'
import Footer from '../components/footer'
import Skills from './skills'

function Home() {
  return (
    <div>
        <NavBar/>
        <Hero/>
        <About/>
        <ProjectsSection/>
        <Skills/>
        <Contact/>
        <Footer/>
    </div>
  )
}

export default Home