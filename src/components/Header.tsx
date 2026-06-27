import { Link } from '@tanstack/react-router'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { useState, useEffect } from 'react'

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    
    setTheme(currentTheme)
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
    document.documentElement.classList.remove('light', 'dark')
    document.documentElement.classList.add(newTheme)
    localStorage.setItem('theme', newTheme)
  }

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-2xl bg-[var(--bg-base)]/80 border-b border-[var(--sea-ink)]/10 transition-colors duration-500">
      <div className="page-wrap flex items-center justify-between h-24">
        {/* Logo Section */}
        <Link to="/" className="flex items-center gap-4 group">
          <img 
            src="/assets/images/IMG_0641.PNG" 
            alt="KS Stern Kraft Logo" 
            className={`h-12 md:h-14 w-auto object-contain transition-transform duration-500 ${theme === 'dark' ? 'invert mix-blend-screen' : 'mix-blend-multiply'}`} 
          />
          <div className="flex flex-col">
            <span className="font-sans font-bold text-xl tracking-[0.2em] leading-none text-[var(--sea-ink)]">STERN KRAFT</span>
            <span className="font-sans text-[0.65rem] tracking-[0.3em] mt-1 text-[var(--sea-ink-soft)] uppercase">Developments</span>
          </div>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          <Link to="/" className="text-[var(--sea-ink-soft)] hover:text-[var(--sea-ink)] text-sm tracking-wide font-medium transition-colors">Home</Link>
          <a href="#services" className="text-[var(--sea-ink-soft)] hover:text-[var(--sea-ink)] text-sm tracking-wide font-medium transition-colors">Services</a>
          <a href="#portfolio" className="text-[var(--sea-ink-soft)] hover:text-[var(--sea-ink)] text-sm tracking-wide font-medium transition-colors">Portfolio</a>
          
          <div className="w-px h-5 bg-[var(--sea-ink)]/20"></div>

          <button 
            onClick={toggleTheme} 
            className="p-2 text-[var(--sea-ink-soft)] hover:text-[var(--sea-ink)] transition-colors"
            aria-label="Toggle Dark Mode"
          >
            {theme === 'dark' ? <Sun size={18} strokeWidth={1.5} /> : <Moon size={18} strokeWidth={1.5} />}
          </button>
          
          <a href="#contact" className="px-6 py-3 bg-[var(--sea-ink)] text-[var(--bg-base)] text-sm tracking-widest uppercase font-semibold hover:bg-[var(--sea-ink-soft)] transition-colors rounded-none">
            Contact Us
          </a>
        </nav>

        {/* Mobile Toggle & Theme */}
        <div className="flex items-center gap-5 md:hidden">
          <button 
            onClick={toggleTheme} 
            className="text-[var(--sea-ink-soft)] hover:text-[var(--sea-ink)] transition-colors"
          >
            {theme === 'dark' ? <Sun size={20} strokeWidth={1.5} /> : <Moon size={20} strokeWidth={1.5} />}
          </button>
          <button className="text-[var(--sea-ink)]" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
          </button>
        </div>
      </div>
      
      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-24 left-0 w-full bg-[var(--bg-base)]/95 backdrop-blur-2xl border-b border-[var(--sea-ink)]/10 p-8 flex flex-col gap-6 shadow-xl">
          <Link to="/" className="text-xl font-medium tracking-wide text-[var(--sea-ink)]" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <a href="#services" className="text-xl font-medium tracking-wide text-[var(--sea-ink)]" onClick={() => setIsMobileMenuOpen(false)}>Services</a>
          <a href="#portfolio" className="text-xl font-medium tracking-wide text-[var(--sea-ink)]" onClick={() => setIsMobileMenuOpen(false)}>Portfolio</a>
          <a href="#contact" className="mt-4 px-6 py-4 bg-[var(--sea-ink)] text-[var(--bg-base)] text-center text-sm tracking-widest uppercase font-semibold transition-colors rounded-none" onClick={() => setIsMobileMenuOpen(false)}>Contact Us</a>
        </div>
      )}
    </header>
  )
}
