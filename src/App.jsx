import './App.css'
import About from './Components/About/About'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'
import NavBar from './Components/NavBar/NavBar'
import Note from './Components/Note/Note'
import Services from './Components/Services/Services'
import Skills from './Components/Skills/Skills'
function App() {

  return (
    <>
    <NavBar></NavBar>
    <About></About>
    <Note paraghraph={"Here You Can Know Me"} text={"Skills And Experiance"}/>
    <Skills></Skills>
    <Note paraghraph={"Check Out All"} text={"My Services"}/>
    <Services></Services>
    <Contact></Contact>
    <Footer></Footer>

    </>
  )
}

export default App  
