import React, { useState, useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';

const STORAGE_KEY = 'yokesh_vc_slot_v2';
const SESSION_KEY = 'yokesh_vc_slot_session_v2';
const BASE_TOTAL = portfolioData.viewerCountDefault ?? 1;

function getStoredCount() {
  try {
    const saved = parseInt(localStorage.getItem(STORAGE_KEY) || '', 10);
    return Number.isNaN(saved) || saved < BASE_TOTAL ? BASE_TOTAL : saved;
  } catch {
    return BASE_TOTAL;
  }
}

export default function ViewerCounter() {
  const [isOpen, setIsOpen] = useState(false);
  const [count, setCount] = useState(() => getStoredCount());
  const [hasSpun, setHasSpun] = useState(() => {
    try {
      return Boolean(sessionStorage.getItem(SESSION_KEY));
    } catch {
      return false;
    }
  });
  const [isSpinning, setIsSpinning] = useState(false);
  const reelRefs = useRef([]);

  const spinReels = (targetNumber) => {
    const digits = String(targetNumber).padStart(5, '0').split('');
    setIsSpinning(true);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    digits.forEach((digitChar, i) => {
      const el = reelRefs.current[i];
      if (!el) return;

      const targetDigit = parseInt(digitChar, 10);
      const sequence = Array.from({ length: 18 + i * 5 }, (_, k) => k % 10).concat(targetDigit);
      el.textContent = sequence.join('\n');

      const endTransform = `translateY(-${(sequence.length - 1) * 52}px)`;
      el.style.transform = endTransform;

      if (!prefersReduced && typeof el.animate === 'function') {
        el.animate(
          [{ transform: 'translateY(0)' }, { transform: endTransform }],
          {
            duration: 1200 + i * 300,
            easing: 'cubic-bezier(.2,.8,.3,1.05)'
          }
        );
      }
    });

    setTimeout(() => {
      setIsSpinning(false);
    }, 1200 + 4 * 300);
  };

  // Reset reels to '?' when closed if not yet spun
  useEffect(() => {
    if (!isOpen && !hasSpun) {
      reelRefs.current.forEach((el) => {
        if (el) {
          el.textContent = '?';
          el.style.transform = 'translateY(0)';
        }
      });
    }
  }, [isOpen, hasSpun]);

  const handleSpinAndAdd = () => {
    if (isSpinning) return;

    let nextCount = count;
    if (!hasSpun) {
      nextCount = count + 1;
      setCount(nextCount);
      setHasSpun(true);
      try {
        localStorage.setItem(STORAGE_KEY, String(nextCount));
        sessionStorage.setItem(SESSION_KEY, String(nextCount));
      } catch {
        // Ignore storage errors
      }
    }

    spinReels(nextCount);
  };

  return (
    <aside className="vc-host" aria-label="Portfolio visitor slot counter">
      <div className={`vc-wrap ${isOpen ? 'vc-open' : ''}`}>
        <button
          type="button"
          className="vc-tab"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          title="Click to spin & add your visit"
        >
          <span className="live-dot" />
          <span className="vc-tab-count">{count.toLocaleString()}</span>
          <span className="vc-tab-label">VISITS</span>
          <i className={`fa-solid fa-chevron-left vc-tab-chevron ${isOpen ? 'is-open' : ''}`} aria-hidden="true" />
        </button>

        <div className="vc-panel" aria-hidden={!isOpen}>
          <p className="vc-slot-kicker">VISITOR.TELEMETRY</p>
          <p className="vc-slot-title">You are visitor number</p>

          <div className="vc-reels" aria-live="polite">
            {[0, 1, 2, 3, 4].map((idx) => (
              <div className="vc-reel" key={idx}>
                <div ref={(el) => (reelRefs.current[idx] = el)}>?</div>
              </div>
            ))}
          </div>

          <p className="vc-slot-msg">
            {isSpinning
              ? 'Rolling your number...'
              : hasSpun
                ? `Counted! #${String(count).padStart(5, '0')} ⚡`
                : 'Pull to add your count'}
          </p>

          <button
            type="button"
            className="vc-spin-btn"
            onClick={handleSpinAndAdd}
            disabled={isSpinning}
          >
            <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true" />
            <span>{hasSpun ? 'Spin' : 'Add My Count'}</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
