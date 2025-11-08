import './App.css'

import Home from './Compnent/Home'
import Navbar from './Compnent/Navbar'
import AboutMe from './Compnent/AboutMe'
import SkillsSection from './Compnent/SkillsSection'
import EducationExperience from './Compnent/EducationExperience'
import ServicesCards from './Compnent/ServicesCards'
import Contact from './Compnent/Contact'
import Footer from './Compnent/Footer'
import ProjectsSection from './Compnent/ProjectsSection'

function App() {


  return (
    <div>
      <Navbar />
      <Home />
      <AboutMe/>
      <SkillsSection/>
      <EducationExperience/>
      <ServicesCards/>
      <ProjectsSection/>
      <Contact/>
      <Footer/>


    </div>
  )
}

export default App
