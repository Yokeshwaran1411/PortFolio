import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Terminal, 
  CheckCircle2, 
  Activity, 
  Search, 
  Layers, 
  Code2, 
  Rocket,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Process() {
  const { processSteps } = portfolioData;

  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Auto-cycle through pipeline stages every 4 seconds when isPlaying is true
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveStageIndex((prev) => (prev + 1) % processSteps.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, processSteps.length]);

  const activeStage = processSteps[activeStageIndex] || processSteps[0];

  const getStageIcon = (idx) => {
    switch (idx) {
      case 0:
        return <Search size={16} />;
      case 1:
        return <Layers size={16} />;
      case 2:
        return <Code2 size={16} />;
      case 3:
        return <Rocket size={16} />;
      default:
        return <Activity size={16} />;
    }
  };

  return (
    <section className="section" id="process">
      <div className="wrap">
        {/* Section Top Header */}
        <div className="section-top reveal">
          <div>
            <div className="section-kicker">05. DEPLOYMENT_PIPELINE</div>
            <h2>
              How I approach a build<span className="green">.</span>
            </h2>
          </div>
          <p className="section-intro">
            A reliable 4-stage engineering loop: clarify constraints, engineer modular architectures, build with high test coverage, and deploy with zero downtime.
          </p>
        </div>

        {/* Interactive 4-Card Connected Pipeline Flow */}
        <div className="process-flow-v3 reveal">
          <div className="pf3-header">
            <span className="tiny">
              PIPELINE_FLOW · {isPlaying ? 'AUTO-CYCLING' : 'PAUSED'}
            </span>
            <div className="process-v2-controls">
              <button
                type="button"
                className={`dock-nav-btn ${isPlaying ? 'active' : ''}`}
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pause pipeline' : 'Play pipeline'}
                title={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} />}
              </button>
              <button
                type="button"
                className="dock-nav-btn"
                onClick={() => setActiveStageIndex(0)}
                aria-label="Reset pipeline"
                title="Reset"
              >
                <RotateCcw size={15} />
              </button>
            </div>
          </div>

          <div className="pf3-grid">
            {processSteps.map((step, idx) => {
              const isActive = idx === activeStageIndex;
              const isDone = idx < activeStageIndex;
              return (
                <article
                  key={idx}
                  className={`pf3-card ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`}
                  onClick={() => setActiveStageIndex(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setActiveStageIndex(idx)}
                >
                  <div className="pf3-card-top">
                    <span className="pf3-num">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="pf3-icon">{getStageIcon(idx)}</span>
                  </div>
                  <h3 className="pf3-title">{step.title}</h3>
                  <p className="pf3-desc">{step.description}</p>
                </article>
              );
            })}
          </div>

          <div className="pf3-spring-progress" aria-hidden="true">
            <svg className="pf3-spring-svg" viewBox="0 0 800 36" preserveAspectRatio="none">
              <defs>
                <linearGradient id="springGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--green)" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
                <clipPath id="springClip">
                  <rect
                    x="0"
                    y="0"
                    height="36"
                    width={`${((activeStageIndex + 1) / processSteps.length) * 800}`}
                    style={{ transition: 'width 0.55s cubic-bezier(0.22, 1, 0.36, 1)' }}
                  />
                </clipPath>
              </defs>
              <path
                className="pf3-spring-base"
                d="M0,18 Q10,2 20,18 T40,18 T60,18 T80,18 T100,18 T120,18 T140,18 T160,18 T180,18 T200,18 T220,18 T240,18 T260,18 T280,18 T300,18 T320,18 T340,18 T360,18 T380,18 T400,18 T420,18 T440,18 T460,18 T480,18 T500,18 T520,18 T540,18 T560,18 T580,18 T600,18 T620,18 T640,18 T660,18 T680,18 T700,18 T720,18 T740,18 T760,18 T780,18 T800,18"
              />
              <path
                className="pf3-spring-fill"
                clipPath="url(#springClip)"
                d="M0,18 Q10,2 20,18 T40,18 T60,18 T80,18 T100,18 T120,18 T140,18 T160,18 T180,18 T200,18 T220,18 T240,18 T260,18 T280,18 T300,18 T320,18 T340,18 T360,18 T380,18 T400,18 T420,18 T440,18 T460,18 T480,18 T500,18 T520,18 T540,18 T560,18 T580,18 T600,18 T620,18 T640,18 T660,18 T680,18 T700,18 T720,18 T740,18 T760,18 T780,18 T800,18"
              />
            </svg>
          </div>

          <div className="pf3-live-log" key={activeStageIndex}>
            <div className="pf3-log-head">
              <Terminal size={13} />
              <span>EXECUTION_LOG // {activeStage.title.toUpperCase()}</span>
            </div>
            <div className="pf3-log-items">
              {(activeStage.logs || [
                `Initializing ${activeStage.title}...`,
                `Verifying constraints & dependencies...`,
                `Stage ${activeStageIndex + 1} completed [OK]`,
              ]).map((log, i) => (
                <div className="pv2-log-line" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
                  <ChevronRight size={13} className="green" />
                  <span>{log}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
