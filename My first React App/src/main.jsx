import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Hello from './Components/Hello.jsx'
import Counter from './Components/Counter.jsx'
import StudentCard from './Components/StudentCard.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Hello/>
    <Counter/>
    <StudentCard/>
  </StrictMode>,
)
