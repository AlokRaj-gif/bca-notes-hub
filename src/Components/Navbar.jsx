import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'

const Navbar = ({ isDarkMode, onToggleDarkMode }) => {
  return (
    <header className="flex min-h-[70px] w-full flex-wrap items-center justify-between gap-3 bg-navy-dark px-4 py-3 text-white dark:bg-[#111a2e] sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <img src={logo} alt="" className="h-10 w-10 shrink-0 object-contain" />
        <span className="max-w-[260px] text-sm font-bold leading-tight sm:text-base">
          Ganga Institute Of Technology
          <br />
          And Management
        </span>
      </div>
      <nav className="flex flex-wrap items-center justify-end gap-0 text-sm sm:gap-1">
        <Link to="/" className="rounded-full bg-navy px-3 py-2 font-semibold">
          Home
        </Link>
        <Link to="/Contact" className="rounded-full px-2 py-2 transition-colors hover:bg-navy">
          Contact
        </Link>
        <Link to="/Feedback" className="rounded-full px-2 py-2 transition-colors hover:bg-navy">
          Feedback
        </Link>
        <Link to="/Notes" className="rounded-full px-2 py-2 transition-colors hover:bg-navy">
          Notes
        </Link>
        <Link to="/Projects" className="rounded-full px-2 py-2 transition-colors hover:bg-navy">
          Projects
        </Link>
        <button
          type="button"
          onClick={onToggleDarkMode}
          aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-pressed={isDarkMode}
          className="ml-1 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-navy text-blue-light transition-colors hover:bg-navy-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-light dark:bg-[#18233c] dark:hover:bg-[#26344d]"
        >
          {isDarkMode ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.7 8.7 0 1 0 20.2 15.1Z" />
            </svg>
          )}
        </button>
      </nav>
    </header>
  )
}

export default Navbar

