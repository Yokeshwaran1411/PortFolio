import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function AccentSwitcher() {
  const { theme, accent, setAccent, accentPresets } = useTheme();
  const [ripple, setRipple] = useState({ id: null, key: 0 });

  const handleSelect = (e, id) => {
    setRipple((prev) => ({ id, key: prev.key + 1 }));

    if (id === accent) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    if (typeof document.startViewTransition === 'function') {
      const transition = document.startViewTransition(() => {
        setAccent(id);
      });

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 600,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      });
    } else {
      setAccent(id);
    }
  };

  return (
    <div className="accent-drops" role="group" aria-label="Select color theme">
      {accentPresets.map((preset) => {
        const isActive = accent === preset.id;
        const primary = theme === 'light' ? preset.light.green : preset.dark.green;
        const secondary = theme === 'light' ? preset.light.green2 : preset.dark.green2;
        const showRipple = ripple.id === preset.id;

        return (
          <button
            key={preset.id}
            type="button"
            className={`accent-drop ${isActive ? 'active' : ''}`}
            onClick={(e) => handleSelect(e, preset.id)}
            title={preset.name}
            aria-label={`Use ${preset.name} color`}
            aria-pressed={isActive}
            style={{
              '--drop-primary': primary,
              '--drop-secondary': secondary,
            }}
          >
            {showRipple && (
              <span key={ripple.key} className="accent-drop-ripple" aria-hidden="true" />
            )}
            <span className="accent-drop-core" />
          </button>
        );
      })}
    </div>
  );
}
