import React, { useState, useEffect } from 'react';
import { FileText, Sun, Moon, BrainCircuit } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { portfolioData } from '../data/portfolioData';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const { personal, navLinks } = portfolioData;

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'journey', 'stack', 'projects', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header>
      <nav className="nav">
        <a
          className="brand brand-ai"
          href="#home"
          onClick={(e) => scrollToSection(e, 'home')}
          aria-label="Home"
        >
          <span className="brand-ai-orb">
            <span className="brand-ai-ring" />
            <span className="brand-ai-orbit">
              <span className="brand-ai-dot" />
            </span>
            <BrainCircuit size={20} className="brand-ai-core" />
          </span>
        </a>

        <div className={`navlinks ${isMobileMenuOpen ? 'open' : ''}`} id="navlinks">
          {navLinks.map((link) => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.href}
                href={link.href}
                className={isActive ? 'active' : ''}
                onClick={(e) => scrollToSection(e, sectionId)}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="navright">
          <button
            className="theme"
            id="theme"
            onClick={toggleTheme}
            aria-label={`Toggle theme (currently ${theme})`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <Sun key="sun" className="theme-icon theme-icon-sun" size={18} strokeWidth={2.2} />
            ) : (
              <Moon key="moon" className="theme-icon theme-icon-moon" size={18} strokeWidth={2.2} />
            )}
          </button>
          <button
            className="hamb"
            id="hamb"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>
    </header>
  );
}
