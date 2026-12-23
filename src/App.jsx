import { useState } from 'react'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Contact from './pages/Contact'
import Feedback from './pages/Feedback';
import Notes from './pages/Notes';
import Projects from './pages/Projects';

const App = () => {
  const [isDarkMode, setIsDarkMode] = useState(false)

  return (
    <div className={`flex min-h-screen flex-col bg-page text-navy-dark dark:bg-[#05070c] dark:text-slate-100${isDarkMode ? ' dark' : ''}`}>
      <Navbar
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode((current) => !current)}
      />
      <div className="flex flex-1 flex-col">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Feedback" element={<Feedback />} />
          <Route path="/Projects" element={<Projects />} />
          <Route path="/Notes" element={<Notes />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
