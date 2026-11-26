import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { personal, footer } = portfolioData;

  return (
    <footer className="footer-container">
      <div className="wrap footer-wrap">

        {/* Left — copyright & tagline */}
        <div className="footer-left">
          <span className="footer-copy">
            © {footer.year} {personal.name.toUpperCase()} · PORTFOLIO.RUNTIME
          </span>
          <span className="footer-tagline">
            {footer.tagline} <span className="green">●</span> {footer.statusText}
          </span>
        </div>

        {/* Right — build info */}
        <div className="footer-right">
          <span className="footer-build mono">
            v{personal.buildVersion} · BUILD STABLE
          </span>
        </div>

      </div>
    </footer>
  );
}
