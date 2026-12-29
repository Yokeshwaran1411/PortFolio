import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Eye, Github, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  const { projects, projectDetails } = portfolioData;
  const [selectedProject, setSelectedProject] = useState(null);
  const [turn, setTurn] = useState(0);
  const startXRef = useRef(null);

  const n = projects.length;
  const step = n > 0 ? 360 / n : 0;
  const radius = n > 0 ? Math.max(380, Math.round(190 / Math.tan(Math.PI / n)) + 90) : 380;
  const front = n > 0 ? ((turn % n) + n) % n : 0;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        return;
      }
      if (!selectedProject && n > 0) {
        if (e.key === 'ArrowLeft') setTurn((t) => t - 1);
        if (e.key === 'ArrowRight') setTurn((t) => t + 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject, n]);

  useEffect(() => {
    const handlePointerUp = (e) => {
      if (startXRef.current !== null && Math.abs(e.clientX - startXRef.current) > 40) {
        setTurn((t) => t + (e.clientX < startXRef.current ? 1 : -1));
      }
      startXRef.current = null;
    };
    const handlePointerCancel = () => {
      startXRef.current = null;
    };
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerCancel);
    return () => {
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerCancel);
    };
  }, []);

  const handlePanelPointerMove = (e, isFront) => {
    if (!isFront || e.pointerType === 'touch') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const panel = e.currentTarget;
    const r = panel.getBoundingClientRect();
    const rx = (0.5 - (e.clientY - r.top) / r.height) * 14;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 16;
    panel.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    panel.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
  };

  const handlePanelPointerLeave = (e) => {
    e.currentTarget.style.removeProperty('--rx');
    e.currentTarget.style.removeProperty('--ry');
  };

  const handleOpenProject = (project) => {
    const detail = projectDetails?.find((d) => d.id === project.id);
    if (detail) {
      setSelectedProject({
        ...detail,
        image: project.image,
        category: project.category,
        status: project.status,
        liveUrl: project.liveUrl,
        github: project.github || project.githubUrl,
      });
    }
  };

  return (
    <section className="section projects-carousel-section" id="projects">
      <div className="wrap">
        <div className="section-top reveal">
          <div>
            <div className="section-kicker">04. EXECUTABLE_BINARIES</div>
            <h2>
              Selected projects<span className="green">.</span>
            </h2>
          </div>
          <p className="section-intro">
            A selection of things I&apos;ve worked on — from AI-powered market predictions and subscription tracking to CMS platforms.
          </p>
        </div>

        <div
          className="carousel-stage"
          onPointerDown={(e) => {
            startXRef.current = e.clientX;
          }}
        >
          <div
            className="carousel-ring"
            style={{
              transform: `translateZ(${-radius}px) rotateY(${-turn * step}deg)`,
            }}
          >
            {projects.map((project, index) => {
              const techList = Array.isArray(project.technologies)
                ? project.technologies.join(', ')
                : Array.isArray(project.tech)
                  ? project.tech.join(', ')
                  : project.tech || '';
              const isFront = index === front;
              const githubLink = project.github || project.githubUrl;

              return (
                <article
                  key={project.id || index}
                  className="carousel-panel"
                  inert={!isFront ? '' : undefined}
                  onPointerMove={(e) => handlePanelPointerMove(e, isFront)}
                  onPointerLeave={handlePanelPointerLeave}
                  style={{
                    transform: `rotateY(${index * step}deg) translateZ(${radius}px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))`,
                    opacity: isFront ? 1 : 0.35,
                  }}
                >
                  <div
                    className="carousel-art"
                    style={
                      project.image
                        ? { backgroundImage: `url("${project.image}")` }
                        : undefined
                    }
                  />
                  <h3>{project.name}</h3>
                  <p>{project.summary || project.description}</p>
                  {techList && <small>{techList}</small>}
                  <div className="carousel-links">
                    <button
                      type="button"
                      className="carousel-link-btn carousel-details-btn"
                      onClick={() => handleOpenProject(project)}
                    >
                      <Eye size={14} />
                      <span>Details</span>
                    </button>
                    {(project.liveUrl || githubLink) && (
                      <div className="carousel-icon-row">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="carousel-icon-link live"
                            aria-label="Live preview"
                          >
                            <ExternalLink size={15} />
                            <span className="carousel-icon-label">Live preview</span>
                          </a>
                        )}
                        {githubLink && (
                          <a
                            href={githubLink}
                            target="_blank"
                            rel="noreferrer"
                            className="carousel-icon-link github"
                            aria-label="GitHub code"
                          >
                            <Github size={15} />
                            <span className="carousel-icon-label">GitHub code</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {n > 0 && (
          <div className="carousel-nav">
            <button
              type="button"
              className="carousel-prev"
              aria-label="Previous project"
              onClick={() => setTurn((t) => t - 1)}
            >
              <ChevronLeft size={22} />
            </button>
            <span aria-live="polite">
              {projects[front]?.name} ({front + 1} of {n})
            </span>
            <button
              type="button"
              className="carousel-next"
              aria-label="Next project"
              onClick={() => setTurn((t) => t + 1)}
            >
              <ChevronRight size={22} />
            </button>
          </div>
        )}
      </div>

      {selectedProject && (
        <div
          className="project-modal-backdrop"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="project-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="project-modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              <X size={18} />
            </button>
            <div className="project-modal-head">
              {selectedProject.category && (
                <span className="project-modal-cat">{selectedProject.category}</span>
              )}
              <h3 id="project-modal-title">{selectedProject.title || selectedProject.name}</h3>
              {(selectedProject.overview || selectedProject.summary) && (
                <p>{selectedProject.overview || selectedProject.summary}</p>
              )}
            </div>

            {selectedProject.problemStatement && (
              <div className="project-modal-section">
                <h4>Problem Statement</h4>
                <p>{selectedProject.problemStatement}</p>
              </div>
            )}

            {selectedProject.detailedDescription && (
              <div className="project-modal-section">
                <h4>Detailed Description</h4>
                <p>{selectedProject.detailedDescription}</p>
              </div>
            )}

            {selectedProject.keyFeatures && selectedProject.keyFeatures.length > 0 && (
              <div className="project-modal-section">
                <h4>Key Features</h4>
                <ul className="project-modal-list">
                  {selectedProject.keyFeatures.map((feat, idx) => (
                    <li key={idx}>
                      {typeof feat === 'string' ? (
                        feat
                      ) : (
                        <>
                          <strong>{feat.title}:</strong> {feat.description}
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {selectedProject.technicalImplementation && (
              <div className="project-modal-section">
                <h4>Technical Implementation</h4>
                <div className="project-modal-tech-grid">
                  {Object.entries(selectedProject.technicalImplementation).map(([key, val]) => (
                    <div className="project-modal-tech-item" key={key}>
                      <span>{key}</span>
                      <strong>{val}</strong>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedProject.technologies && selectedProject.technologies.length > 0 && (
              <div className="project-modal-section">
                <h4>Technologies</h4>
                <div className="project-modal-chips">
                  {selectedProject.technologies.map((tech) => (
                    <span className="project-modal-chip" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {(selectedProject.liveUrl || selectedProject.github) && (
              <div className="neu-links">
                {selectedProject.liveUrl && (
                  <a href={selectedProject.liveUrl} target="_blank" rel="noreferrer">
                    <ExternalLink size={14} />
                    <span>Live demo</span>
                  </a>
                )}
                {selectedProject.github && (
                  <a href={selectedProject.github} target="_blank" rel="noreferrer">
                    <Github size={14} />
                    <span>Source code</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
