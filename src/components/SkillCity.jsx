import React, { useEffect, useMemo, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData';

const CATEGORY_META = {
  frontend: { label: 'Frontend', color: '#a8ff60', symbol: '</>' },
  backend: { label: 'Backend', color: '#34d399', symbol: '⬢' },
  database: { label: 'Databases', color: '#f3d77a', symbol: '▤' },
  devops: { label: 'DevOps', color: '#38bdf8', symbol: '☁' },
  ai: { label: 'AI & Automation', color: '#c084fc', symbol: '✦' },
};

const COLS = 6;

export default function SkillCity() {
  const { detailedSkills } = portfolioData;

  const [angle, setAngle] = useState(-35);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('all');
  const [mounted, setMounted] = useState(false);

  const startRef = useRef(null);
  const movedRef = useRef(0);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 150);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onMove = (e) => {
      if (startRef.current === null) return;
      const dx = e.clientX - startRef.current;
      movedRef.current += Math.abs(dx);
      startRef.current = e.clientX;
      setAngle((prev) => prev + dx * 0.4);
    };
    const onUp = () => {
      startRef.current = null;
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, []);

  const selectedSkill = useMemo(
    () => (selected ? detailedSkills.find((s) => s.id === selected) : null),
    [selected, detailedSkills]
  );

  const relatedIds = useMemo(() => {
    if (!selectedSkill) return [];
    return detailedSkills
      .filter((s) => s.category === selectedSkill.category && s.id !== selectedSkill.id)
      .slice(0, 4)
      .map((s) => s.id);
  }, [selectedSkill, detailedSkills]);

  const rows = Math.ceil(detailedSkills.length / COLS);
  const cityWidth = COLS * 92 + 22;
  const cityHeight = rows * 92 + 20;

  const filterKeys = ['all', ...Object.keys(CATEGORY_META)];

  return (
    <div className="sc-section">
      <div className="sc-inner">
        <div className="sc-kicker">03. ENVIRONMENT --REGISTRY</div>
        <h2 className="sc-title">
          My Skill City<span className="green">.</span>
        </h2>

        <nav className="sc-nav" aria-label="Filter skills">
          {filterKeys.map((key) => (
            <button
              key={key}
              type="button"
              className="sc-nav-btn"
              aria-pressed={key === filter}
              onClick={() => {
                setFilter(key);
                setSelected(null);
              }}
            >
              {key === 'all' ? 'All' : CATEGORY_META[key].label}
            </button>
          ))}
        </nav>

        <div className="sc-info" aria-live="polite">
          {!selectedSkill ? (
            'Taller towers mean stronger skills. Drag to rotate, tap any tower to inspect.'
          ) : (
            <>
              <strong>
                {selectedSkill.name} — {selectedSkill.level}%
              </strong>{' '}
              <span>({selectedSkill.badge})</span>
              <br />
              {selectedSkill.desc}
              {relatedIds.length > 0 && (
                <div className="sc-rel">
                  {relatedIds.map((relId) => {
                    const relSkill = detailedSkills.find((s) => s.id === relId);
                    if (!relSkill) return null;
                    return (
                      <button
                        key={relId}
                        type="button"
                        className="sc-rel-btn"
                        onClick={() => setSelected(relId)}
                      >
                        {relSkill.name}
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>

        <div
          className="sc-stage"
          onPointerDown={(e) => {
            startRef.current = e.clientX;
            movedRef.current = 0;
          }}
        >
          <div
            className="sc-city"
            style={{
              width: `${cityWidth}px`,
              height: `${cityHeight}px`,
              '--a': `${angle}deg`,
            }}
          >
            {detailedSkills.map((skill, i) => {
              const meta = CATEGORY_META[skill.category] || {
                color: '#a8ff60',
                symbol: '◆',
              };
              const isSelected = selected === skill.id;
              const isRelated = relatedIds.includes(skill.id);
              const isDimmed = selected
                ? !isSelected && !isRelated
                : filter !== 'all' && skill.category !== filter;

              const classes = [
                'sc-tower',
                isSelected ? 'on' : '',
                isRelated ? 'rel' : '',
                isDimmed ? 'dim' : '',
              ]
                .filter(Boolean)
                .join(' ');

              const shortName =
                skill.name.length > 10 ? skill.name.split(' ')[0] : skill.name;

              return (
                <div
                  key={skill.id}
                  className={classes}
                  style={{
                    left: `${20 + (i % COLS) * 92}px`,
                    top: `${18 + Math.floor(i / COLS) * 92}px`,
                    '--c': meta.color,
                    '--v': `${Math.max(24, skill.level * 1.4)}px`,
                    '--h': mounted ? 'var(--v)' : '0px',
                    transitionDelay: mounted ? `${i * 25}ms` : '0ms',
                  }}
                  onClick={() => {
                    if (movedRef.current > 8) return;
                    navigator.vibrate?.(10);
                    setSelected((prev) => (prev === skill.id ? null : skill.id));
                  }}
                >
                  <i className="sc-f" />
                  <i className="sc-b" />
                  <i className="sc-l" />
                  <i className="sc-r" />
                  <button
                    type="button"
                    className="sc-top"
                    aria-label={skill.name}
                  >
                    <span>
                      <b>{meta.symbol}</b>
                      {shortName}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
