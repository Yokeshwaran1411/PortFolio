import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { developerConfig } = portfolioData;

  return (
    <section className="section" id="about">
      <div className="wrap">
        <div className="section-top reveal in">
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
          <div className="window reveal in">
            <div className="windowbar">
              <span>README.md</span>
              <span>UTF-8 · MARKDOWN</span>
            </div>
            <div className="windowbody">
              <p className="aboutcopy">
                Hey, I'm <strong>Yokesh</strong>. I enjoy building across the stack — from clean, responsive interfaces to backend services, APIs and data-driven features. I care about the whole product: how it feels, how it performs and how easy it is to maintain.
              </p>
              <p className="aboutcopy">
                I like taking an idea, understanding the problem beneath it and turning it into something useful. I believe good engineering is a mix of curiosity, clarity, consistency and attention to detail.
              </p>
            </div>
          </div>

          <div className="window reveal in">
            <div className="windowbar">
              <span>developer.config</span>
              <span>[ LOADED ]</span>
            </div>
            <div className="windowbody data-list">
              {developerConfig.map((item, idx) => (
                <div className="data-row" key={idx}>
                  <span>{item.label}</span>
                  <span>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
