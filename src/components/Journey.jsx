import React, { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Journey() {
  const { journey } = portfolioData;
  const timelineRef = useRef(null);
  const [progressHeight, setProgressHeight] = useState(0);
  const [expandedIdx, setExpandedIdx] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!timelineRef.current) return;
      const rect = timelineRef.current.getBoundingClientRect();
      const offsetHeight = timelineRef.current.offsetHeight;
      const calculatedHeight = Math.max(
        0,
        Math.min(offsetHeight, window.innerHeight * 0.72 - rect.top)
      );
      setProgressHeight(calculatedHeight);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleExpand = (idx) => {
    setExpandedIdx(expandedIdx === idx ? null : idx);
  };

  const typeIcons = {
    experience: '⟩',
    education: '◈',
    growth: '∿',
  };

  return (
    <section className="section" id="journey">
      <div className="wrap">
        <div className="section-top reveal in">
          <div>
            <div className="section-kicker">02. GIT LOG --TIMELINE</div>
            <h2>
              The journey so far<span className="green">.</span>
            </h2>
          </div>
          <p className="section-intro">
            A timeline of professional experience, education and continuous growth — each commit shaping the developer I am today.
          </p>
        </div>

        <div className="timeline" id="timeline" ref={timelineRef}>
          <div
            className="timeline-progress"
            id="timelineProgress"
            style={{ height: `${progressHeight}px` }}
          />

          {journey.map((item, idx) => {
            const hasHighlights = item.highlights && item.highlights.length > 0;
            const isExpanded = expandedIdx === idx;

            return (
              <div className="event reveal in" key={idx}>
                <div className="event-date">{item.period}</div>
                <article
                  className={`event-card ${hasHighlights ? 'expandable' : ''} ${isExpanded ? 'expanded' : ''}`}
                  onClick={hasHighlights ? () => toggleExpand(idx) : undefined}
                  style={hasHighlights ? { cursor: 'pointer' } : undefined}
                >
                  <div className="event-card-header">
                    <div className="event-card-header-left">
                      {item.badge && (
                        <span className={`event-badge event-badge--${item.type || 'default'}`}>
                          {item.badge}
                        </span>
                      )}
                      <h3>{item.title}</h3>
                      {item.subtitle && (
                        <span className="event-subtitle">{item.subtitle}</span>
                      )}
                    </div>
                    {hasHighlights && (
                      <span className={`event-expand-icon ${isExpanded ? 'rotated' : ''}`}>
                        ▾
                      </span>
                    )}
                  </div>

                  <p>{item.description}</p>

                  {hasHighlights && isExpanded && (
                    <ul className="event-highlights">
                      {item.highlights.map((h, hIdx) => (
                        <li key={hIdx}>{h}</li>
                      ))}
                    </ul>
                  )}

                  <div className="chips">
                    {item.chips.map((chip, cIdx) => (
                      <span className="chip" key={cIdx}>
                        {chip}
                      </span>
                    ))}
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
