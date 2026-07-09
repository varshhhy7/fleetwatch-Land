import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    { name: 'Platform', id: 'platform' },
    { name: 'How It Works', id: 'how-it-works' },
    { name: 'Use Cases', id: 'use-cases' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        {/* Logo */}
        <a href="#" className="logo" onClick={(e) => { e.preventDefault(); window.scrollTo(0, 0); }}>
          <img src="/eazemycargo_logo_transparent.svg" alt="EazyMYcargo" className="logo-img" />
        </a>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={`#${link.id}`}
                  className="nav-link"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.id);
                  }}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Navix Style Buttons */}
        <div className="navbar-actions">
          <div className="nav-buttons-desktop">
            <a href="#" className="nav-link sign-in-link" onClick={e => e.preventDefault()}>Sign in</a>
            <button className="navix-btn" onClick={e => e.preventDefault()}>
              Book a demo
              <span className="navix-btn-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-list">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={`#${link.id}`}
                className="mobile-nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.id);
                }}
              >
                {link.name}
              </a>
            </li>
          ))}
          <li>
            <button 
              className="btn btn-primary mobile-cta"
              onClick={() => scrollTo('demo')}
            >
              Book a Demo
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
