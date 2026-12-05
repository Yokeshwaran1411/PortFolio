import React, { useState, useEffect } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink, Eye, Github, Pause, Play, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  const { projects, projectDetails } = portfolioData;
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying || selectedProject) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % projects.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, selectedProject, projects.length]);

  const activeProject = projects[activeIndex] || projects[0];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const handleCardMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -6;
    const ry = ((x / rect.width) - 0.5) * 6;
    card.style.setProperty('--mx', `${x}px`);
    card.style.setProperty('--my', `${y}px`);
    card.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    card.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
  };

  const handleCardMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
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
      });
    }
  };

  return (
    <section className="section" id="projects">
      <div className="wrap">
        <div className="section-top reveal">
          <div>
            <div className="section-kicker">04. EXECUTABLE_BINARIES</div>
            <h2>
              Selected projects<span className="green">.</span>
            </h2>
          </div>
          <p className="section-intro">
            A selection of things I've worked on — from AI-powered market predictions and subscription tracking to CMS platforms.
          </p>
        </div>

        <div className="project-showcase reveal">
          <div className="showcase-topbar">
            <span className="tiny">
              SHOWCASE_CAROUSEL · {isAutoPlaying ? 'AUTO-PLAY ACTIVE' : 'PAUSED'}
            </span>
            <div className="showcase-topbar-actions">
              <button
                type="button"
                className="stage-breakdown-pill"
                onClick={() => handleOpenProject(activeProject)}
                title="View project details"
              >
                <Eye size={14} />
                <span>Details</span>
              </button>
              <button
                type="button"
                className={`dock-nav-btn ${isAutoPlaying ? 'active' : ''}`}
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                aria-label={isAutoPlaying ? 'Pause autoplay' : 'Resume autoplay'}
                title={isAutoPlaying ? 'Pause autoplay' : 'Resume autoplay'}
              >
                {isAutoPlaying ? <Pause size={16} /> : <Play size={16} />}
              </button>
            </div>
          </div>

          {/* Main Animated Spotlight Stage */}
          <div className="project-stage" key={activeProject.id}>
            <div
              className="project-stage-visual"
              onClick={() => handleOpenProject(activeProject)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && handleOpenProject(activeProject)}
              aria-label={`Open ${activeProject.name} details`}
            >
              {activeProject.image && (
                <img
                  src={activeProject.image}
                  alt={`${activeProject.name} preview`}
                  className="stage-img"
                />
              )}
              <div className="stage-scanline" aria-hidden="true"></div>
            </div>

            <div className="project-stage-info">
              <div className="stage-meta">
                <span className="projectstatus">
                  [ {activeProject.category.toUpperCase()} ]
                </span>
                <span className="tiny">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')} · {activeProject.status}
                </span>
              </div>

              <h3 className="stage-title">{activeProject.name}</h3>
              <p className="stage-desc">{activeProject.description}</p>

              <div className="chips stage-chips">
                {activeProject.technologies.map((tech, idx) => (
                  <span className="chip" key={idx} style={{ animationDelay: `${idx * 0.05}s` }}>
                    {tech}
                  </span>
                ))}
              </div>

              <div className="stage-actions">
                <button
                  type="button"
                  className="button"
                  onClick={() => handleOpenProject(activeProject)}
                >
                  <span>Explore Details</span>
                  <ArrowUpRight size={16} className="btn-icon" />
                </button>
                {activeProject.liveUrl && (
                  <a
                    className="button ghost"
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={15} />
                    <span>Live Preview</span>
                  </a>
                )}
                <a
                  className="button ghost"
                  href={activeProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={15} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Project Selector Dock */}
          <div className="project-dock">
            <button
              type="button"
              className="dock-nav-btn"
              onClick={() => setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length)}
              aria-label="Previous project"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="dock-items">
              {projects.map((project, idx) => (
                <button
                  type="button"
                  key={project.id}
                  className={`dock-item ${idx === activeIndex ? 'active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className="dock-num">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="dock-name">{project.name}</span>
                  <span className="dock-cat">{project.category}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              className="dock-nav-btn"
              onClick={() => setActiveIndex((prev) => (prev + 1) % projects.length)}
              aria-label="Next project"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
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
            <div className="project-modal-header">
              <div>
                <span className="projectstatus">
                  [ {selectedProject.category?.toUpperCase()} ]
                </span>
                <h3 id="project-modal-title">{selectedProject.name}</h3>
              </div>
              <button
                type="button"
                className="project-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <X size={18} />
              </button>
            </div>

            <div className="project-modal-body">
              {selectedProject.image && (
                <div className="project-modal-image">
                  <img
                    src={selectedProject.image}
                    alt={`${selectedProject.name} preview`}
                  />
                </div>
              )}
              <div className="project-modal-section">
                <h4>Overview</h4>
                <p>{selectedProject.overview}</p>
              </div>

              <div className="project-modal-section">
                <h4>Problem Statement</h4>
                <p>{selectedProject.problemStatement}</p>
              </div>

              <div className="project-modal-section">
                <h4>Detailed Description</h4>
                <p>{selectedProject.detailedDescription}</p>
              </div>

              <div className="project-modal-section">
                <h4>Key Features</h4>
                <div className="project-modal-features">
                  {selectedProject.keyFeatures?.map((feat, idx) => (
                    <div className="project-modal-feature" key={idx}>
                      <strong>{feat.title}</strong>
                      <p>{feat.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="project-modal-section">
                <h4>Technical Implementation</h4>
                <div className="project-modal-tech-grid">
                  {Object.entries(selectedProject.technicalImplementation || {}).map(([key, val]) => (
                    <div className="project-modal-tech-item" key={key}>
                      <span className="tech-key">{key}</span>
                      <span className="tech-val">{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="project-modal-section">
                <h4>Technologies</h4>
                <div className="chips">
                  {selectedProject.technologies?.map((tech, idx) => (
                    <span className="chip" key={idx}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {selectedProject.disclaimer && (
                <div className="project-modal-disclaimer">
                  <strong>Disclaimer:</strong> {selectedProject.disclaimer}
                </div>
              )}
            </div>

            <div className="project-modal-footer">
              {selectedProject.liveUrl && (
                <a
                  className="projectlink projectlink--live"
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink size={15} />
                  <span>Live Preview</span>
                  <ArrowUpRight size={14} className="link-arrow" />
                </a>
              )}
              <a
                className="projectlink"
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={15} />
                <span>View on GitHub</span>
                <ArrowUpRight size={14} className="link-arrow" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
