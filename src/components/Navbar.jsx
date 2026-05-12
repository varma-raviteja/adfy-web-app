import { useState, useEffect } from 'react'

export default function Navbar({ onCreateSong }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const navLinks = [
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Occasions', href: '#occasions' },
    { label: 'Samples', href: '#samples' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Orders', href: '#orders' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-lg shadow-pink-100/50' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <img
            src="/logo.svg"
            alt="Adhyafy"
            className="w-11 h-11 rounded-full shadow-lg object-cover"
          />
          <span className="text-2xl font-bold gradient-text">Adhyafy</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="text-gray-600 hover:text-pink-600 font-medium transition-colors duration-200 text-sm"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={onCreateSong}
            className="btn-gradient rounded-full px-6 py-2.5 text-sm font-semibold shadow-lg shadow-pink-200/50"
          >
            <span>Create My Song</span>
          </button>
        </div>

        {/* Mobile burger */}
        <button
          className="md:hidden text-gray-700 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-pink-100 px-6 py-4 flex flex-col gap-4 shadow-xl">
          {navLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-gray-700 font-medium py-2 border-b border-gray-100"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => { setMenuOpen(false); onCreateSong() }}
            className="btn-gradient rounded-full px-6 py-3 text-sm font-semibold mt-2"
          >
            <span>Create My Song</span>
          </button>
        </div>
      )}
    </nav>
  )
}
