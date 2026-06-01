import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { GiPipes } from 'react-icons/gi'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
]

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="bg-[#0f2e1a] border-b-2 border-[#1a6b3a] sticky top-0 z-50 w-full">
      <div className="max-w-6xl mx-auto px-6 h-17.5 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 no-underline shrink-0">
          <GiPipes className="text-green-400 text-2xl" />
          <span className="text-white text-xl font-bold tracking-tight">
            Pipe<span className="text-green-400">Dreams</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-8 list-none m-0 p-0">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                to={link.href}
                className="text-green-100 no-underline text-sm font-medium hover:text-green-400 transition-colors duration-200"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <Link
          to="/contact"
          className="hidden lg:inline-block bg-[#1a6b3a] hover:bg-white text-white hover:text-[#1a6b3a] border-2 border-green-400 px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 no-underline shrink-0"
        >
          Get a Free Quote
        </Link>

        {/* Hamburger Button */}
        <button
          className="lg:hidden flex flex-col justify-center gap-1.25 bg-transparent border-none cursor-pointer p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="block w-6 h-0.75 bg-white rounded-sm transition-all duration-300"
            style={{ transform: menuOpen ? 'rotate(45deg) translate(4px, 8px)' : 'none' }} />
          <span className="block w-6 h-0.75 bg-white rounded-sm transition-all duration-300"
            style={{ opacity: menuOpen ? 0 : 1 }} />
          <span className="block w-6 h-0.75 bg-white rounded-sm transition-all duration-300"
            style={{ transform: menuOpen ? 'rotate(-45deg) translate(4px, -8px)' : 'none' }} />
        </button>
      </div>

      {/* Mobile Dropdown */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${menuOpen ? 'max-h-100 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="bg-[#0f2e1a] border-t border-[#1a6b3a] px-6 pb-5 pt-3">
          <ul className="list-none m-0 p-0 flex flex-col">
            {navLinks.map((link) => (
              <li key={link.label} className="border-b border-[#1a3d22]">
                <Link
                  to={link.href}
                  className="block text-green-100 no-underline text-base font-medium py-3 hover:text-green-400 transition-colors duration-200"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            className="mt-4 block text-center bg-[#1a6b3a] hover:bg-green-400 text-white hover:text-[#0f2e1a] border-2 border-green-400 px-5 py-3 rounded-lg text-base font-semibold transition-all duration-200 no-underline"
            onClick={() => setMenuOpen(false)}
          >
            Get a Free Quote
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
