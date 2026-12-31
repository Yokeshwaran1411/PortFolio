import React, { useEffect, useRef, useState } from 'react';

const FLYTHROUGH_GROUPS = [
  {
    name: 'Frontend',
    color: '#a8ff60',
    skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind', 'Redux'],
  },
  {
    name: 'Backend',
    color: '#5fdb73',
    skills: ['Node.js', 'Express', 'Python', 'Django', 'Java', 'REST APIs', 'GraphQL', 'Auth'],
  },
  {
    name: 'Database',
    color: '#f3d77a',
    skills: ['SQL', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
  },
  {
    name: 'DevOps',
    color: '#6ee7b7',
    skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Linux', 'Nginx'],
  },
  {
    name: 'Tools & AI',
    color: '#a8ff60',
    skills: ['Git', 'Testing', 'Figma', 'LangChain', 'Prompt Eng'],
  },
];

export default function SkillFlythrough() {
  const trackRef = useRef(null);
  const viewRef = useRef(null);
  const layerRefs = useRef([]);
  const dotRefs = useRef([]);
  const hintRef = useRef(null);
  const [pressed, setPressed] = useState({});

  const N = FLYTHROUGH_GROUPS.length;

  useEffect(() => {
    const track = trackRef.current;
    const view = viewRef.current;
    if (!track || !view) return;

    let now = 0;
    let mx = 0;
    let my = 0;
    let rafId = 0;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onPointerMove = (e) => {
      if (e.pointerType === 'mouse') {
        mx = e.clientX / window.innerWidth - 0.5;
        my = e.clientY / window.innerHeight - 0.5;
      }
    };

    view.addEventListener('pointermove', onPointerMove);

    const frame = () => {
      const top0 = track.getBoundingClientRect().top + window.scrollY;
      const span = Math.max(1, track.offsetHeight - window.innerHeight);
      const goal = Math.min(1, Math.max(0, (window.scrollY - top0) / span)) * (N - 1);
      now += (goal - now) * (calm ? 1 : 0.09);
      const at = Math.round(now);

      layerRefs.current.forEach((s, i) => {
        if (!s) return;
        const d = now - i;
        const z = calm ? 0 : d * 1100;
        const o = calm ? +(i === at) : Math.max(0, d > 0 ? 1 - d * 2.2 : 1 + d * 0.8);

        s.style.transform = `translateZ(${z}px) rotateY(${mx * 10}deg) rotateX(${-my * 8}deg) rotateZ(${calm ? 0 : d * 8}deg)`;
        s.style.opacity = o;
        s.style.visibility = o > 0.01 ? 'visible' : 'hidden';

        const live = i === at;
        s.style.zIndex = live ? 1 : 0;

        const ul = s.querySelector('ul');
        if (ul) {
          Array.from(ul.children).forEach((li, j) => {
            li.style.transform = `translateZ(${calm ? 0 : ((j % 3) - 1) * 70 + Math.abs(d) * (j % 2 ? 300 : -200)}px)`;
            const btn = li.firstElementChild;
            if (btn) {
              btn.style.pointerEvents = live ? 'auto' : 'none';
              btn.tabIndex = live ? 0 : -1;
            }
          });
        }

        const dot = dotRefs.current[i];
        if (dot) {
          dot.setAttribute('aria-current', live ? 'true' : 'false');
        }
      });

      view.style.setProperty('--sf-accent', FLYTHROUGH_GROUPS[at % N].color);
      if (hintRef.current) {
        hintRef.current.style.opacity = now < 0.15 ? 1 : 0;
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      view.removeEventListener('pointermove', onPointerMove);
    };
  }, [N]);

  const scrollToGroup = (index) => {
    const track = trackRef.current;
    if (!track) return;
    const top0 = track.getBoundingClientRect().top + window.scrollY;
    const span = Math.max(1, track.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: top0 + (span * index) / (N - 1),
      behavior: 'smooth',
    });
  };

  const toggleSkill = (key) => {
    setPressed((prev) => ({ ...prev, [key]: !prev[key] }));
    navigator.vibrate?.(10);
  };

  return (
    <div
      ref={trackRef}
      className="sf-track"
      style={{ height: `${N * 100}vh` }}
    >
      <div ref={viewRef} className="sf-view">
        <div className="sf-glow" />
        <div className="sf-hud">
          <div className="sf-kicker">03. ENVIRONMENT --REGISTRY</div>
        </div>
        <nav className="sf-nav" aria-label="Skill groups">
          {FLYTHROUGH_GROUPS.map((g, i) => (
            <button
              key={g.name}
              ref={(el) => (dotRefs.current[i] = el)}
              type="button"
              className="sf-dot"
              aria-label={g.name}
              onClick={() => scrollToGroup(i)}
            />
          ))}
        </nav>

        <p ref={hintRef} className="sf-hint">
          Scroll to fly through my skills
        </p>

        {FLYTHROUGH_GROUPS.map((group, i) => (
          <section
            key={group.name}
            ref={(el) => (layerRefs.current[i] = el)}
            className="sf-layer"
            style={{ '--c': group.color }}
          >
            <h2 className="sf-layer-title">{group.name}</h2>
            <ul className="sf-list">
              {group.skills.map((skill) => {
                const key = `${group.name}-${skill}`;
                const isPressed = !!pressed[key];
                return (
                  <li key={key} className="sf-item">
                    <button
                      type="button"
                      className="sf-pill"
                      aria-pressed={isPressed}
                      onClick={() => toggleSkill(key)}
                    >
                      {skill}
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
