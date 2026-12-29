import React, { useEffect, useMemo, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Certifications() {
  const { certifications } = portfolioData;
  const total = certifications.length;

  const [order, setOrder] = useState(() => certifications.map((_, i) => i));
  const [leavingIdx, setLeavingIdx] = useState(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    setOrder((prev) =>
      prev.length === certifications.length ? prev : certifications.map((_, i) => i)
    );
  }, [certifications.length]);

  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const deckRef = useRef(null);
  const frameRef = useRef(0);
  const touchStartXRef = useRef(null);

  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${((i * 37) % 94) + 3}%`,
        top: `${25 + ((i * 29) % 70)}%`,
        duration: `${6 + (i % 7)}s`,
        delay: `-${(i * 1.3) % 10}s`,
      })),
    []
  );

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const pad = (n) => String(n).padStart(2, '0');

  const updateOrder = (nextOrder) => {
    const oldFront = order[0];
    if (oldFront !== nextOrder[0]) {
      setLeavingIdx(oldFront);
    }
    setOrder(nextOrder);
  };

  const handleSelect = (certIdx) => {
    const pos = order.indexOf(certIdx);
    if (pos > 0) {
      updateOrder([...order.slice(pos), ...order.slice(0, pos)]);
    }
  };

  const handleNext = () => {
    if (total <= 1) return;
    updateOrder([...order.slice(1), order[0]]);
  };

  const handlePrev = () => {
    if (total <= 1) return;
    updateOrder([order[order.length - 1], ...order.slice(0, -1)]);
  };

  const flattenDeck = () => {
    cancelAnimationFrame(frameRef.current);
    if (deckRef.current) {
      deckRef.current.style.removeProperty('--rx');
      deckRef.current.style.removeProperty('--ry');
    }
  };

  const handleReset = () => {
    updateOrder(certifications.map((_, i) => i));
    flattenDeck();
  };

  const handlePointerMove = (e) => {
    if (e.pointerType === 'touch') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const stage = stageRef.current;
    const deck = deckRef.current;
    if (!stage || !deck) return;

    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      deck.style.setProperty('--rx', `${(0.5 - y) * 12}deg`);
      deck.style.setProperty('--ry', `${(x - 0.5) * 14}deg`);
      deck.style.setProperty('--mx', `${x * 100}%`);
      deck.style.setProperty('--my', `${y * 100}%`);
    });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') handleNext();
    if (e.key === 'ArrowLeft') handlePrev();
    if (e.key === 'Escape') handleReset();
  };

  const getSealText = (title) => {
    if (title.toLowerCase().includes('c#')) return 'C#';
    if (title.toLowerCase().includes('python')) return 'Py';
    return '★';
  };

  const activeCertIndex = order[0];
  const activeCert = certifications[activeCertIndex];
  const activeCertPosition = activeCertIndex + 1;

  const [typedTitle, setTypedTitle] = useState(activeCert?.title || '');
  const [typedDesc, setTypedDesc] = useState(activeCert?.description || '');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (!activeCert) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTypedTitle(activeCert.title);
      setTypedDesc(activeCert.description);
      setIsTyping(false);
      return undefined;
    }

    const fullTitle = activeCert.title;
    const fullDesc = activeCert.description;
    let titleIdx = 0;
    let descIdx = 0;

    setTypedTitle('');
    setTypedDesc('');
    setIsTyping(true);

    const timer = setInterval(() => {
      if (titleIdx < fullTitle.length) {
        titleIdx += 1;
        setTypedTitle(fullTitle.slice(0, titleIdx));
      } else if (descIdx < fullDesc.length) {
        descIdx += 2;
        setTypedDesc(fullDesc.slice(0, descIdx));
      } else {
        setIsTyping(false);
        clearInterval(timer);
      }
    }, 18);

    return () => clearInterval(timer);
  }, [activeCertIndex, activeCert]);

  return (
    <section
      ref={rootRef}
      className={`section certs-section${inView ? ' in' : ''}`}
      id="certifications"
      aria-labelledby="certs-title"
      onKeyDown={handleKeyDown}
    >
      <div className="certs-particles" aria-hidden="true">
        {particles.map((p) => (
          <i
            key={p.id}
            style={{
              left: p.left,
              top: p.top,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      <div className="wrap certs-wrap">
        <div className="sec-head reveal">
          <div>
            <div className="kicker">05 / CREDENTIALS</div>
            <h2 className="sec-title" id="certs-title">
              Verified <span className="stroke">Certifications</span>
              <span className="green">.</span>
            </h2>
          </div>
          <p className="sec-sub">
            Industry-recognized credentials and continuous learning milestones validating full-stack engineering fundamentals.
          </p>
        </div>

        <div className="certs-layout">
          <div className="certs-stage-wrap">
            <div
              ref={stageRef}
              className="certs-stage"
              onPointerMove={handlePointerMove}
              onPointerLeave={flattenDeck}
              onPointerDown={(e) => {
                touchStartXRef.current = e.pointerType === 'touch' ? e.clientX : null;
              }}
              onPointerUp={(e) => {
                if (
                  touchStartXRef.current !== null &&
                  Math.abs(e.clientX - touchStartXRef.current) > 50
                ) {
                  if (e.clientX < touchStartXRef.current) handleNext();
                  else handlePrev();
                }
                touchStartXRef.current = null;
              }}
            >
              <div className="certs-float">
                <div ref={deckRef} className="certs-deck">
                  <div className="cert-sheet" style={{ '--d': total }} aria-hidden="true" />
                  <div className="cert-sheet" style={{ '--d': total + 1 }} aria-hidden="true" />

                  {certifications.map((cert, idx) => {
                    const depth = order.indexOf(idx);
                    const isActive = depth === 0;
                    const isLeaving = leavingIdx === idx;

                    return (
                      <article
                        key={cert.id || idx}
                        className={`cert-stack-card${isActive ? ' active' : ''}${
                          isLeaving ? ' leaving' : ''
                        }`}
                        style={{ '--d': depth }}
                        tabIndex={0}
                        aria-current={isActive ? 'true' : undefined}
                        onClick={() => handleSelect(idx)}
                        onAnimationEnd={() => {
                          if (isLeaving) setLeavingIdx(null);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleSelect(idx);
                          }
                        }}
                      >
                        <div className="cert-face">
                          <div className="cert-face-top">
                            <span className="cert-issuer-pill">{cert.issuer}</span>
                            <span className="cert-verified">
                              <i className="fa-solid fa-circle-check" aria-hidden="true" />
                              <span>VERIFIED</span>
                            </span>
                          </div>

                          <h3 className="cert-stack-title">{cert.title}</h3>
                          <p className="cert-stack-desc">{cert.description}</p>

                          <div className="cert-stack-foot">
                            <div className="cert-stack-meta">
                              <b>Certificate</b>
                              <span>Issued by {cert.issuer}</span>
                              {cert.credentialUrl && (
                                <a
                                  className="cert-link"
                                  href={cert.credentialUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <span>Verify Credential</span>
                                  <i
                                    className="fa-solid fa-arrow-up-right-from-square"
                                    aria-hidden="true"
                                  />
                                </a>
                              )}
                            </div>
                            <div className="cert-seal" aria-hidden="true">
                              <span>{getSealText(cert.title)}</span>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="certs-controls" role="group" aria-label="Certificate controls">
              <button type="button" className="certs-ctrl-btn" onClick={handlePrev}>
                Previous
              </button>
              <span className="certs-count" aria-live="polite">
                {pad(activeCertPosition)} / {pad(total)}
              </span>
              <button type="button" className="certs-ctrl-btn" onClick={handleNext}>
                Next
              </button>
              <button type="button" className="certs-ctrl-btn" onClick={handleReset}>
                Reset stack
              </button>
            </div>
            <p className="certs-hint">Click a card to bring it forward, or use the arrow keys.</p>
          </div>

          {activeCert && (
            <div className="certs-detail-open" aria-live="polite">
              <div className="certs-detail-kicker">
                <span>ACTIVE CREDENTIAL · {pad(activeCertPosition)} / {pad(total)}</span>
              </div>
              <div className="certs-detail-issuer">{activeCert.issuer}</div>
              <h3 className="certs-detail-title">
                {typedTitle}
                {isTyping && typedTitle.length < activeCert.title.length && (
                  <span className="certs-cursor" aria-hidden="true">|</span>
                )}
              </h3>
              <p className="certs-detail-desc">
                {typedDesc}
                {isTyping && typedTitle.length >= activeCert.title.length && (
                  <span className="certs-cursor" aria-hidden="true">|</span>
                )}
              </p>

              {activeCert.credentialUrl && (
                <a
                  className="certs-detail-link"
                  href={activeCert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Verify Credential</span>
                  <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
