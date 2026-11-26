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
        <div className="section-top reveal in">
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

        {/* Pipeline Control & Status HUD */}
        <div className="pipeline-control-bar reveal in">
          <div className="pipeline-status-badge">
            <span className="pipeline-led-pulse"></span>
            <span className="pipeline-status-text">
              PIPELINE_RUNNER: <b className="green">{isPlaying ? 'EXECUTING' : 'PAUSED'}</b>
            </span>
            <span className="pipeline-sep">/</span>
            <span className="pipeline-step-active">
              STAGE {activeStageIndex + 1} OF {processSteps.length}: <b className="green">{activeStage.title.toUpperCase()}</b>
            </span>
          </div>

          <div className="pipeline-actions">
            <button
              type="button"
              className="pipeline-btn"
              onClick={() => setIsPlaying(!isPlaying)}
              title={isPlaying ? 'Pause pipeline animation' : 'Resume pipeline animation'}
            >
              {isPlaying ? <Pause size={12} /> : <Play size={12} />}
              <span>{isPlaying ? 'PAUSE' : 'AUTO_RUN'}</span>
            </button>

            <button
              type="button"
              className="pipeline-btn"
              onClick={() => {
                setActiveStageIndex(0);
                setIsPlaying(true);
              }}
              title="Restart pipeline from Stage 01"
            >
              <RotateCcw size={12} />
              <span>RESTART</span>
            </button>
          </div>
        </div>

        {/* Animated Connected Pipeline Line */}
        <div className="pipeline-flow-track reveal in" aria-hidden="true">
          <div className="pipeline-laser-line">
            <div 
              className="pipeline-laser-fill"
              style={{ width: `${((activeStageIndex + 1) / processSteps.length) * 100}%` }}
            >
              <span className="laser-traveling-beam"></span>
            </div>
          </div>

          <div className="pipeline-nodes">
            {processSteps.map((step, idx) => {
              const isPassed = idx <= activeStageIndex;
              const isCurrent = idx === activeStageIndex;
              return (
                <button
                  key={step.id || idx}
                  type="button"
                  className={`pipeline-node-btn ${isPassed ? 'passed' : ''} ${isCurrent ? 'current' : ''}`}
                  onClick={() => {
                    setActiveStageIndex(idx);
                    setIsPlaying(false);
                  }}
                  title={`Jump to ${step.step}: ${step.title}`}
                >
                  <span className="node-dot">
                    {isPassed ? <CheckCircle2 size={11} /> : idx + 1}
                  </span>
                  <span className="node-label">{step.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Pipeline Stage Cards Grid */}
        <div className="process-pipeline-grid">
          {processSteps.map((step, idx) => {
            const isCurrent = idx === activeStageIndex;
            const isPassed = idx < activeStageIndex;

            return (
              <article
                key={step.id || idx}
                className={`step-card reveal in ${isCurrent ? 'active' : ''} ${isPassed ? 'passed' : ''}`}
                onClick={() => {
                  setActiveStageIndex(idx);
                  setIsPlaying(false);
                }}
              >
                {/* Stage Header */}
                <div className="step-card-top">
                  <span className="step-badge">{step.step}</span>
                  <div className="step-status-chip">
                    <span className={`status-indicator ${isCurrent ? 'active' : ''}`}></span>
                    <span>{isCurrent ? 'RUNNING' : step.status || 'VERIFIED'}</span>
                  </div>
                </div>

                {/* Stage Title & Icon */}
                <div className="step-title-row">
                  <div className="step-icon-box">
                    {getStageIcon(idx)}
                  </div>
                  <div>
                    <h3 className="step-heading">{step.title}</h3>
                    <span className="step-subheading">{step.subtitle}</span>
                  </div>
                </div>

                <p className="step-desc">{step.description}</p>

                {/* Deliverable Artifacts */}
                <div className="step-artifacts">
                  {step.artifacts?.map((art, aIdx) => (
                    <span key={aIdx} className="artifact-chip">
                      {art}
                    </span>
                  ))}
                </div>

                {/* Stage Metric & Animated Progress Bar */}
                <div className="step-card-foot">
                  <div className="step-metric">
                    <ShieldCheck size={11} className="green" />
                    <span>{step.metric}</span>
                  </div>
                  <span className="step-number">STAGE // 0{idx + 1}</span>
                </div>

                {/* Animated progress line at bottom of active card */}
                <div className="step-active-bar">
                  <div className={`step-active-fill ${isCurrent ? 'animating' : isPassed ? 'full' : ''}`}></div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Live CI/CD Pipeline Terminal Stream */}
        <div className="pipeline-terminal-inspector reveal in">
          <div className="pipeline-term-bar">
            <div className="pipeline-term-dots">
              <span className="p-dot red"></span>
              <span className="p-dot yellow"></span>
              <span className="p-dot green"></span>
            </div>
            <span className="pipeline-term-title">
              runner@prod-node-04: ~/ci-cd/{activeStage.id || `stage-${activeStageIndex + 1}`}
            </span>
            <span className="pipeline-term-live-tag">
              <Activity size={10} className="pulse-icon" /> LIVE STREAM
            </span>
          </div>

          <div className="pipeline-term-body">
            <div className="pipeline-term-cmd">
              <span className="term-prompt">yokesh@pipeline:~$</span>
              <span className="term-command-text">{activeStage.command}</span>
            </div>

            <div className="pipeline-term-logs">
              {activeStage.logs?.map((log, lIdx) => (
                <div key={lIdx} className="term-log-line">
                  <span className="log-arrow">›</span>
                  <span className="log-text">{log}</span>
                </div>
              ))}
              <div className="term-log-success">
                <CheckCircle2 size={12} className="green" />
                <span>STAGE 0{activeStageIndex + 1} ({activeStage.title.toUpperCase()}) HEALTH: 100% OK · READY FOR NEXT PASS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
