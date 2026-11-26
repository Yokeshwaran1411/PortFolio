import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  const { projects } = portfolioData;

  const renderVisual = (project) => {
    if (project.visualType === 'orb') {
      return (
        <div className="orb">
          <span></span>
        </div>
      );
    }
    if (project.visualType === 'orb-small') {
      return (
        <div className="orb" style={{ width: '90px', height: '90px' }}>
          <span></span>
        </div>
      );
    }
    if (project.visualType === 'code') {
      const lines = project.codeSnippet.split('\n');
      return (
        <div className="codeart">
          {lines.map((l, i) => {
            const isComment = l.startsWith('//');
            return (
              <div key={i} style={isComment ? { color: 'var(--muted)' } : undefined}>
                {l}
              </div>
            );
          })}
        </div>
      );
    }
    return null;
  };

  return (
    <section className="section" id="projects">
      <div className="wrap">
        <div className="section-top reveal in">
          <div>
            <div className="section-kicker">04. EXECUTABLE_BINARIES</div>
            <h2>
              Selected projects<span className="green">.</span>
            </h2>
          </div>
          <p className="section-intro">
            A selection of things I've worked on. Add real repository links, live demos and screenshots before publishing.
          </p>
        </div>

        <div className="projectgrid">
          {projects.map((project) => (
            <article className="project reveal in" key={project.id}>
              <div className="projectvisual">
                {renderVisual(project)}
              </div>
              <div className="projectbody">
                <div className="projecttop">
                  <span className="projectstatus">{project.badge}</span>
                  <span className="tiny">{project.id}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="projectfoot">
                  <div className="chips">
                    {project.chips.map((chip, idx) => (
                      <span className="chip" key={idx}>
                        {chip}
                      </span>
                    ))}
                  </div>
                  <a className="projectlink" href={project.link}>
                    <span>{project.linkLabel}</span>
                    <ArrowUpRight size={13} className="link-arrow" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
