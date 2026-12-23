import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Hello from './Components/Hello.jsx'
import Counter from './Components/Counter.jsx'
import StudentCard from './Components/StudentCard.jsx'
import Home from './Components/Home.jsx'
import About from './Components/About.jsx'
import Contact from './Components/Contact.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Hello/>
    <Counter/>
    <StudentCard/>
    <Home/>
    <About/>
    <Contact/>
  </StrictMode>,
)
