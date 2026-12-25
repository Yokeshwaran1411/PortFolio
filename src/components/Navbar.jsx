import React, { useState, useEffect, useRef } from 'react';
import { FileText, Sun, Moon, BrainCircuit } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { portfolioData } from '../data/portfolioData';

export default function Navbar() {
  const { theme, toggleTheme, accent, changeAccent, accentThemes } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAccentOpen, setIsAccentOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const accentDropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (accentDropdownRef.current && !accentDropdownRef.current.contains(e.target)) {
        setIsAccentOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleClickOutside);
    return () => document.removeEventListener('pointerdown', handleClickOutside);
  }, []);

  const activeAccentObj = accentThemes.find(t => t.id === accent) || accentThemes[0];
  const activeColor = theme === 'dark' ? activeAccentObj.dark : activeAccentObj.light;
  const activeColor2 = theme === 'dark' ? activeAccentObj.dark2 : activeAccentObj.light2;

  const { personal, navLinks } = portfolioData;

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'journey', 'stack', 'projects', 'certifications', 'contact'];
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
          <div className="mobile-accent-picker" ref={accentDropdownRef}>
            <button
              type="button"
              className="mobile-accent-trigger"
              style={{ '--swatch-color': activeColor, '--swatch-color2': activeColor2 }}
              onClick={() => setIsAccentOpen(prev => !prev)}
              aria-label={`Accent color: ${activeAccentObj.label}. Tap to change`}
              aria-expanded={isAccentOpen}
            />
            {isAccentOpen && (
              <div className="mobile-accent-dropdown" role="menu" aria-label="Choose accent color">
                {accentThemes
                  .filter((item) => item.id !== accent)
                  .map((item) => {
                    const primary = theme === 'dark' ? item.dark : item.light;
                    const secondary = theme === 'dark' ? item.dark2 : item.light2;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="menuitem"
                        className="accent-swatch"
                        style={{ '--swatch-color': primary, '--swatch-color2': secondary }}
                        onClick={(e) => {
                          changeAccent(item.id, e);
                          setIsAccentOpen(false);
                        }}
                        aria-label={`Switch accent theme to ${item.label}`}
                        title={item.label}
                      />
                    );
                  })}
              </div>
            )}
          </div>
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
