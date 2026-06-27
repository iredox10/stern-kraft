import { Link } from '@tanstack/react-router'

export function Footer() {
  return (
    <footer className="site-footer pt-20 pb-10">
      <div className="page-wrap grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="flex items-center gap-3 mb-6">
            <img src="/assets/images/IMG_0641.PNG" alt="KS Stern Kraft Logo" className="h-10 w-auto object-contain" />
            <div className="flex flex-col">
              <span className="font-sans font-bold text-base tracking-tight leading-none text-[var(--sea-ink)]">STERN KRAFT</span>
              <span className="island-kicker !text-[0.55rem] mt-0.5">DEVELOPMENTS</span>
            </div>
          </Link>
          <p className="text-[var(--sea-ink-soft)] max-w-sm">
            Elevating modern living through extraordinary architectural and interior design. Building futures one space at a time.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-[var(--sea-ink)] mb-4">Services</h4>
          <ul className="flex flex-col gap-2">
            <li><a href="#services" className="nav-link text-sm">Architectural Design</a></li>
            <li><a href="#services" className="nav-link text-sm">Interior Design</a></li>
            <li><a href="#services" className="nav-link text-sm">Landscape Design</a></li>
            <li><a href="#services" className="nav-link text-sm">3D Visualization</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-[var(--sea-ink)] mb-4">Contact</h4>
          <ul className="flex flex-col gap-2 text-sm text-[var(--sea-ink-soft)]">
            <li>info@sternkraft.com</li>
            <li>+1 (555) 123-4567</li>
            <li>123 Architecture Blvd,<br/>Design District, NY</li>
          </ul>
        </div>
      </div>
      <div className="page-wrap flex flex-col md:flex-row items-center justify-between pt-8 border-t border-[var(--line)] text-sm text-[var(--sea-ink-soft)]">
        <p>&copy; {new Date().getFullYear()} Stern Kraft Developments. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-[var(--lagoon-deep)] transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-[var(--lagoon-deep)] transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  )
}
