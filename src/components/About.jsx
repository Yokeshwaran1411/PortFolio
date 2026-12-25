import React, { useState, useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';

const TYPING_STEPS = [
  { type: 'type', target: 1, text: "Hey, I'm Yokesh. I enjoy building across the stcak" },
  { type: 'pause', ms: 320 },
  { type: 'delete', target: 1, count: 5 },
  { type: 'pause', ms: 160 },
  { type: 'type', target: 1, text: 'stack — from clean, responsive interfaces to backend services, APIs and data-driven features. I care about the whole prodcut' },
  { type: 'pause', ms: 320 },
  { type: 'delete', target: 1, count: 7 },
  { type: 'pause', ms: 160 },
  { type: 'type', target: 1, text: 'product: how it feels, how it performs and how easy it is to maintain.' },
  { type: 'pause', ms: 350 },
  { type: 'type', target: 2, text: 'I like taking an idea, understanding the problem beneath it and turning it into something usefull' },
  { type: 'pause', ms: 320 },
  { type: 'delete', target: 2, count: 7 },
  { type: 'pause', ms: 160 },
  { type: 'type', target: 2, text: 'useful. I believe good engineering is a mix of curiosity, clarity, consistency and attention to detail — whether crafting interactive UIs, designing scalable REST APIs, or integrating AI workflows that solve real problems.' },
  { type: 'pause', ms: 320 },
  { type: 'type', target: 3, text: "When I'm not shipping features, I'm exploring new architectures, automating repetitive workflows, and refining performance — always aiming to leave every codebase cleaner than I found it." },
];

const CONFIG_ICONS = {
  ROLE: 'fa-solid fa-user',
  FOCUS: 'fa-solid fa-bullseye',
  FRONTEND: 'fa-solid fa-laptop-code',
  BACKEND: 'fa-solid fa-server',
  DATABASE: 'fa-solid fa-database',
  WORKFLOW: 'fa-solid fa-terminal',
  'BASED IN': 'fa-solid fa-location-dot'
};

export default function About() {
  const { developerConfig } = portfolioData;
  const [p1Text, setP1Text] = useState('');
  const [p2Text, setP2Text] = useState('');
  const [p3Text, setP3Text] = useState('');
  const [stepIdx, setStepIdx] = useState(0);
  const [subIdx, setSubIdx] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const readmeRef = useRef(null);

  useEffect(() => {
    const el = readmeRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted || stepIdx >= TYPING_STEPS.length) return;
    const step = TYPING_STEPS[stepIdx];

    if (step.type === 'pause') {
      const timer = setTimeout(() => {
        setStepIdx((s) => s + 1);
        setSubIdx(0);
      }, step.ms);
      return () => clearTimeout(timer);
    }

    if (step.type === 'type') {
      if (subIdx >= step.text.length) {
        setStepIdx((s) => s + 1);
        setSubIdx(0);
        return;
      }
      const timer = setTimeout(() => {
        const ch = step.text[subIdx];
        if (step.target === 1) setP1Text((prev) => prev + ch);
        else if (step.target === 2) setP2Text((prev) => prev + ch);
        else setP3Text((prev) => prev + ch);
        setSubIdx((i) => i + 1);
      }, 42);
      return () => clearTimeout(timer);
    }

    if (step.type === 'delete') {
      if (subIdx >= step.count) {
        setStepIdx((s) => s + 1);
        setSubIdx(0);
        return;
      }
      const timer = setTimeout(() => {
        if (step.target === 1) setP1Text((prev) => prev.slice(0, -1));
        else setP2Text((prev) => prev.slice(0, -1));
        setSubIdx((i) => i + 1);
      }, 55);
      return () => clearTimeout(timer);
    }
  }, [hasStarted, stepIdx, subIdx]);

  const isTyping = hasStarted && stepIdx < TYPING_STEPS.length;
  const activeTarget = isTyping ? TYPING_STEPS[stepIdx]?.target || 2 : 0;

  return (
    <section className="section" id="about">
      <div className="wrap">
        <div className="section-top reveal">
          <div>
            <div className="section-kicker">01. SYSTEM.INIT()</div>
            <h2>
              About the developer<span className="green">.</span>
            </h2>
          </div>
          <p className="section-intro">
            A quick look at the person behind the commits — how I approach problems, products and engineering.
          </p>
        </div>

        <div className="aboutgrid">
          <div className="window reveal" ref={readmeRef}>
            <div className="windowbar">
              <span>README.md</span>
              <span>UTF-8 · MARKDOWN</span>
            </div>
            <div className="windowbody">
              <p className="aboutcopy">
                {p1Text}
                {isTyping && activeTarget !== 2 && (
                  <span className="readme-cursor" aria-hidden="true">|</span>
                )}
              </p>
              {p2Text.length > 0 && (
                <p className="aboutcopy">
                  {p2Text}
                  {isTyping && activeTarget === 2 && (
                    <span className="readme-cursor" aria-hidden="true">|</span>
                  )}
                </p>
              )}
              {p3Text.length > 0 && (
                <p className="aboutcopy">
                  {p3Text}
                  {((isTyping && activeTarget === 3) || (!isTyping && hasStarted)) && (
                    <span className="readme-cursor" aria-hidden="true">|</span>
                  )}
                </p>
              )}
            </div>
          </div>

          <div className="window reveal">
            <div className="windowbar">
              <span>developer.config</span>
              <span>[ LIVE ]</span>
            </div>
            <div className="windowbody">
              <div className="cfg-bento-grid">
                {developerConfig.map((item, idx) => (
                  <div
                    className={`cfg-bento-card ${idx === 0 ? 'cfg-bento-wide' : ''}`}
                    key={idx}
                    style={{ '--cfg-idx': idx }}
                  >
                    <div className="cfg-bento-head">
                      <span className="cfg-bento-icon">
                        <i className={CONFIG_ICONS[item.label] || 'fa-solid fa-microchip'} aria-hidden="true" />
                      </span>
                      <span className="cfg-bento-key">{item.label}</span>
                    </div>
                    <div className="cfg-bento-val">{item.value}</div>
                  </div>
                ))}
              </div>
              <div className="live-config-footer">
                <span className="live-dot"></span>
                <span>CONFIG.SYNCED · READY FOR COLLABORATION</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
