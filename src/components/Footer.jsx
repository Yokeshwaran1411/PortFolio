import React from 'react';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
};

export default function Footer() {
  const { personal, footer } = portfolioData;

  return (
    <footer className="footer-container">
      <div className="wrap">
        <div className="footer-grid">
          {/* Brand & Status */}
          <div className="footer-col footer-brand">
            <div className="footer-logo mono">
              {personal.name.toUpperCase()}
              <span className="green">.RUNTIME</span>
            </div>
            <p className="footer-bio">
              {personal.subtitle || 'Full-Stack Developer crafting resilient systems and clean interfaces.'}
            </p>
            <div className="footer-meta-row">
              {footer.availability && (
                <span className="footer-status-pill mono">
                  <span className="footer-dot" />
                  {footer.availability}
                </span>
              )}
              {footer.location && (
                <span className="footer-location mono">
                  <MapPin size={12} />
                  {footer.location}
                </span>
              )}
            </div>
          </div>

          {/* Configurable Navigation */}
          {footer.navLinks?.length > 0 && (
            <div className="footer-col">
              <div className="footer-heading mono">// NAVIGATION</div>
              <ul className="footer-links">
                {footer.navLinks.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="footer-link mono">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Configurable Social / Endpoints */}
          <div className="footer-col">
            <div className="footer-heading mono">// ENDPOINTS</div>
            {footer.socialLinks?.length > 0 && (
              <ul className="footer-social-row">
                {footer.socialLinks.map((item) => {
                  const Icon = SOCIAL_ICONS[item.icon];
                  const isExternal = item.href.startsWith('http');
                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className={`footer-social-chip footer-social--${item.icon} mono`}
                        aria-label={item.label}
                        {...(isExternal ? { target: '_blank', rel: 'noreferrer' } : {})}
                      >
                        {Icon && <Icon size={15} />}
                        <span className="footer-social-label">{item.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-wrap">
          <div className="footer-left">
            <span className="footer-copy">
              © {footer.year} {personal.name.toUpperCase()} · PORTFOLIO.RUNTIME
            </span>
            <span className="footer-tagline">
              {footer.tagline} <span className="green">●</span> {footer.statusText}
            </span>
          </div>

          <div className="footer-right">
            <span className="footer-build mono">
              v{personal.buildVersion} · {footer.stackLabel || 'BUILD STABLE'}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
