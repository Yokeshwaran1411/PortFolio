import React from 'react';
import { ArrowUpRight, Send, FileText } from 'lucide-react';
import Terminal from './Terminal';
import { portfolioData } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

export default function Hero() {
  const { personal } = portfolioData;
  const { theme, accent, changeAccent, accentThemes } = useTheme();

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

      <div className="hero-side-rail">
        <div className="accent-swatches-vertical" role="group" aria-label="Accent color theme">
          {accentThemes.map((item) => {
            const primary = theme === 'dark' ? item.dark : item.light;
            const secondary = theme === 'dark' ? item.dark2 : item.light2;
            const isActive = accent === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`accent-swatch${isActive ? ' active' : ''}`}
                style={{
                  '--swatch-color': primary,
                  '--swatch-color2': secondary,
                }}
                onClick={(e) => changeAccent(item.id, e)}
                aria-label={`Switch accent theme to ${item.label}`}
                aria-pressed={isActive}
                title={item.label}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
