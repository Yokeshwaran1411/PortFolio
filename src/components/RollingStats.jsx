import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from 'framer-motion';

const ROLES = [
  'Full Stack Developer',
  'React Developer',
  'Software Engineer',
];

export default function RollingStats() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();

  const [expValue, setExpValue] = useState(prefersReducedMotion ? 2 : 0);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      setExpValue(2);
      return;
    }

    const controls = animate(0, 2, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setExpValue(latest);
      },
    });

    return () => controls.stop();
  }, [isInView, prefersReducedMotion]);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return undefined;

    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2600);

    return () => clearInterval(interval);
  }, [isInView, prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="rolling-stats-section"
      aria-label="Developer experience and roles"
    >
      <div className="rolling-stats-glow" aria-hidden="true" />
      <div className="wrap rolling-stats-grid">
        <div className="rolling-stat-card">
          <span className="rolling-stat-kicker">07. EXPERIENCE_METRICS</span>
          <div className="rolling-stat-number-row">
            <span className="rolling-stat-number">
              {Math.round(expValue)}
              <span className="rolling-stat-plus">+</span>
            </span>
            <span className="rolling-stat-unit">Years</span>
          </div>
          <p className="rolling-stat-caption">
            Building production web applications, APIs, and scalable interfaces.
          </p>
        </div>

        <div className="rolling-role-card">
          <div className="rolling-role-body">
            <div className="rolling-role-content">
              <span className="rolling-stat-kicker">ACTIVE_SPECIALIZATION</span>
              <div className="rolling-role-viewport" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={ROLES[roleIndex]}
                    className="rolling-role-text"
                    initial={prefersReducedMotion ? false : { y: 28, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { y: -28, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {ROLES[roleIndex]}
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="rolling-role-dots" aria-hidden="true">
                {ROLES.map((role, idx) => (
                  <span
                    key={role}
                    className={`rolling-role-dot${idx === roleIndex ? ' active' : ''}`}
                  />
                ))}
              </div>
            </div>

            <div className="rolling-role-avatar-wrap" aria-hidden="true">
              <div className="rolling-role-avatar-ring" />
              <img
                src="/profile.jpg"
                alt="Yokeshwaran S"
                className="rolling-role-avatar"
                loading="lazy"
              />
              <span className="rolling-role-status-dot" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
