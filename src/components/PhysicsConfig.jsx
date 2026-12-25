import React, { useEffect, useRef, useState } from 'react';

const CONFIG_ICONS = {
  ROLE: 'fa-solid fa-code',
  FOCUS: 'fa-solid fa-bullseye',
  FRONTEND: 'fa-solid fa-laptop-code',
  BACKEND: 'fa-solid fa-server',
  DATABASE: 'fa-solid fa-database',
  WORKFLOW: 'fa-solid fa-terminal',
  'BASED IN': 'fa-solid fa-location-dot'
};

export default function PhysicsConfig({ items }) {
  const containerRef = useRef(null);
  const cardRefs = useRef([]);
  const bodiesRef = useRef([]);
  const dragRef = useRef({ index: null, offsetX: 0, offsetY: 0, lastX: 0, lastY: 0, vx: 0, vy: 0 });
  const [dropKey, setDropKey] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 300;

    // Initialize physics bodies above the top edge for a staggered drop
    bodiesRef.current = items.map((_, i) => {
      const el = cardRefs.current[i];
      const w = el ? el.offsetWidth : 150;
      const h = el ? el.offsetHeight : 48;
      const cols = Math.max(1, Math.floor((width - 20) / (w + 10)));
      const col = i % cols;
      const row = Math.floor(i / cols);

      return {
        x: Math.min(width - w - 8, Math.max(8, 12 + col * (w + 10) + (Math.random() * 14 - 7))),
        y: -70 - row * 65 - i * 18,
        vx: (Math.random() - 0.5) * 2.2,
        vy: 0,
        w,
        h,
        rot: (Math.random() - 0.5) * 10
      };
    });

    let rafId;
    const gravity = 0.48;
    const bounce = 0.48;
    const friction = 0.985;

    const tick = () => {
      const cw = container.clientWidth || 420;
      const ch = container.clientHeight || 300;
      const bodies = bodiesRef.current;

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        const el = cardRefs.current[i];
        if (!el) continue;

        b.w = el.offsetWidth;
        b.h = el.offsetHeight;

        if (dragRef.current.index === i) {
          el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0) rotate(0deg) scale(1.04)`;
          continue;
        }

        b.vy += gravity;
        b.vx *= friction;
        b.x += b.vx;
        b.y += b.vy;
        b.rot *= 0.95;

        // Floor collision
        if (b.y + b.h > ch - 8) {
          b.y = ch - 8 - b.h;
          b.vy = -b.vy * bounce;
          b.vx *= 0.88;
          if (Math.abs(b.vy) < 0.6) b.vy = 0;
        }

        // Ceiling collision
        if (b.y < 6 && b.vy < 0) {
          b.y = 6;
          b.vy = -b.vy * bounce;
        }

        // Wall collisions
        if (b.x < 8) {
          b.x = 8;
          b.vx = -b.vx * bounce;
        } else if (b.x + b.w > cw - 8) {
          b.x = cw - 8 - b.w;
          b.vx = -b.vx * bounce;
        }

        el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0) rotate(${b.rot.toFixed(2)}deg)`;
      }

      // Simple pairwise separation so cards stack/push off each other
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i];
          const b = bodies[j];
          const overlapX = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
          const overlapY = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);

          if (overlapX > 0 && overlapY > 0) {
            if (overlapX < overlapY) {
              const push = overlapX * 0.5;
              if (a.x < b.x) {
                if (dragRef.current.index !== i) a.x -= push;
                if (dragRef.current.index !== j) b.x += push;
              } else {
                if (dragRef.current.index !== i) a.x += push;
                if (dragRef.current.index !== j) b.x -= push;
              }
              const avgVx = (a.vx + b.vx) * 0.5;
              a.vx = avgVx - 0.4;
              b.vx = avgVx + 0.4;
            } else {
              const push = overlapY * 0.5;
              if (a.y < b.y) {
                if (dragRef.current.index !== i) a.y -= push;
                if (dragRef.current.index !== j) b.y += push;
                a.vy = Math.min(a.vy, 0);
              } else {
                if (dragRef.current.index !== i) a.y += push;
                if (dragRef.current.index !== j) b.y -= push;
                b.vy = Math.min(b.vy, 0);
              }
            }
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [items, dropKey]);

  const handlePointerDown = (e, idx) => {
    const container = containerRef.current;
    const b = bodiesRef.current[idx];
    if (!container || !b) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = container.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    dragRef.current = {
      index: idx,
      offsetX: px - b.x,
      offsetY: py - b.y,
      lastX: px,
      lastY: py,
      vx: 0,
      vy: 0
    };
  };

  const handlePointerMove = (e) => {
    const { index } = dragRef.current;
    if (index === null) return;
    const container = containerRef.current;
    const b = bodiesRef.current[index];
    if (!container || !b) return;

    const rect = container.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    dragRef.current.vx = (px - dragRef.current.lastX) * 0.85;
    dragRef.current.vy = (py - dragRef.current.lastY) * 0.85;
    dragRef.current.lastX = px;
    dragRef.current.lastY = py;

    b.x = Math.max(8, Math.min(container.clientWidth - b.w - 8, px - dragRef.current.offsetX));
    b.y = Math.max(6, Math.min(container.clientHeight - b.h - 8, py - dragRef.current.offsetY));
  };

  const handlePointerUp = () => {
    const { index, vx, vy } = dragRef.current;
    if (index !== null && bodiesRef.current[index]) {
      const b = bodiesRef.current[index];
      // If it was a quick tap, give it a fun little hop
      if (Math.abs(vx) < 0.8 && Math.abs(vy) < 0.8) {
        b.vy = -8.5;
        b.vx = (Math.random() - 0.5) * 5;
        b.rot = (Math.random() - 0.5) * 16;
      } else {
        b.vx = Math.max(-18, Math.min(18, vx));
        b.vy = Math.max(-18, Math.min(18, vy));
        b.rot = b.vx * 0.8;
      }
    }
    dragRef.current.index = null;
  };

  return (
    <div className="window reveal">
      <div className="windowbar">
        <span>developer.config</span>
        <button
          type="button"
          className="cfg-drop-btn"
          onClick={() => setDropKey((k) => k + 1)}
          title="Re-drop config cards"
        >
          <i className="fa-solid fa-rotate-right" aria-hidden="true" />
          <span>DROP</span>
        </button>
      </div>
      <div className="windowbody">
        <div
          className="cfg-physics-arena"
          ref={containerRef}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          {items.map((item, idx) => (
            <div
              key={idx}
              ref={(el) => (cardRefs.current[idx] = el)}
              className="cfg-physics-card"
              onPointerDown={(e) => handlePointerDown(e, idx)}
              role="button"
              tabIndex={0}
              aria-label={`${item.label}: ${item.value}. Drag or tap to bounce.`}
            >
              <span className="cfg-bento-icon">
                <i className={CONFIG_ICONS[item.label] || 'fa-solid fa-microchip'} aria-hidden="true" />
              </span>
              <div className="cfg-physics-text">
                <span className="cfg-bento-key">{item.label}</span>
                <span className="cfg-bento-val">{item.value}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="live-config-footer">
          <span className="live-dot"></span>
          <span>DRAG, TOSS OR TAP ANY CARD</span>
        </div>
      </div>
    </div>
  );
}
