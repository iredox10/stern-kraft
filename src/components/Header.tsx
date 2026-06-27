import { Link } from '@tanstack/react-router'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 dark:bg-[#0a1418]/80 border-b border-[var(--line)]">
      <div className="page-wrap flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-3">
          <img src="/assets/images/IMG_0641.PNG" alt="KS Stern Kraft Logo" className="h-12 w-auto object-contain" />
          <div className="flex flex-col">
            <span className="font-sans font-bold text-lg tracking-tight leading-none text-[var(--sea-ink)]">STERN KRAFT</span>
            <span className="island-kicker !text-[0.6rem] mt-0.5">DEVELOPMENTS</span>
          </div>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="nav-link text-sm font-semibold [&.active]:is-active">Home</Link>
          <a href="#services" className="nav-link text-sm font-semibold">Services</a>
          <a href="#portfolio" className="nav-link text-sm font-semibold">Portfolio</a>
          <a href="#contact" className="demo-button text-sm">Contact Us</a>
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2 text-[var(--sea-ink)]" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      
      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white/95 dark:bg-[#0a1418]/95 backdrop-blur-lg border-b border-[var(--line)] p-4 flex flex-col gap-4 shadow-lg rise-in">
          <Link to="/" className="text-lg font-bold p-2 text-[var(--sea-ink)]" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <a href="#services" className="text-lg font-bold p-2 text-[var(--sea-ink)]" onClick={() => setIsMobileMenuOpen(false)}>Services</a>
          <a href="#portfolio" className="text-lg font-bold p-2 text-[var(--sea-ink)]" onClick={() => setIsMobileMenuOpen(false)}>Portfolio</a>
          <a href="#contact" className="demo-button text-center mt-2" onClick={() => setIsMobileMenuOpen(false)}>Contact Us</a>
        </div>
      )}
    </header>
  )
}
