import React from 'react';
import { ArrowUpRight, Send, FileText } from 'lucide-react';
import Terminal from './Terminal';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { personal } = portfolioData;

  return (
    <section className="hero" id="home">
      <div className="wrap hero-inner">
        <div className="systemline">
          <span className="ok">[ OK ]</span>
          <span>PORTFOLIO.RUNTIME</span>
          <span>—</span>
          <span>INITIALIZING DEVELOPER PROFILE...</span>
        </div>

        <h1>
          Building ideas
          <br />
          into <span className="stroke">real-world</span>
          <br />
          software<span className="green">.</span>
        </h1>

        <p className="hero-desc">{personal.bio}</p>

        <div className="hero-bottom">
          <a className="button" href="#projects">
            <span>Explore Projects</span>
            <ArrowUpRight size={16} className="btn-icon" />
          </a>
          <a className="button ghost" href="#contact">
            <span>Establish Connection</span>
            <Send size={14} className="btn-icon" />
          </a>
          <a className="button ghost" href={personal.resumeUrl} target="_blank" rel="noreferrer">
            <span>View Resume</span>
            <FileText size={14} className="btn-icon" />
          </a>
          <span className="hero-index">
            BUILD: <strong>{personal.buildVersion}</strong> &nbsp; / &nbsp; STATUS:{' '}
            <strong>{personal.statusText}</strong>
          </span>
        </div>

        <div className="hero-terminal-wrapper">
          <Terminal />

          <div className="hero-terminal-side" aria-label="Terminal interaction guidance">
            <div className="side-indicator">
              <span className="live-dot"></span>
              <span>INTERACTIVE RUNTIME</span>
            </div>

            <div className="stroke-heading">
              TRY<br />TERMINAL<span className="green">.</span>
            </div>

            <p className="side-caption">
              Fast shell navigation. Run <code className="green">cd</code> commands or click quick chips to jump across sections.
            </p>

            <div className="side-hint">
              <span className="hint-arrow">←</span>
              <span>type a command or click a chip</span>
            </div>
          </div>
        </div>
      </div>

      <div className="floatmark" aria-hidden="true">
        SCROLL TO EXPLORE ↓ &nbsp; 001—006
      </div>
    </section>
  );
}
