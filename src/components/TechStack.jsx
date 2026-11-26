import React, { useState, useMemo } from 'react';
import { 
  Code2, 
  Server, 
  Database, 
  Terminal as TerminalIcon, 
  Cpu, 
  Layers, 
  Search, 
  Sparkles, 
  Boxes, 
  Workflow, 
  Cloud, 
  FolderTree,
  LayoutGrid
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { getSkillIcon, getSkillColor } from '../data/skillIcons';

export default function TechStack() {
  const { detailedSkills } = portfolioData;

  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'tree'

  const categories = [
    { id: 'all', label: 'ALL MODULES', count: detailedSkills.length },
    { id: 'frontend', label: 'FRONTEND', count: detailedSkills.filter(s => s.category === 'frontend').length },
    { id: 'backend', label: 'BACKEND', count: detailedSkills.filter(s => s.category === 'backend').length },
    { id: 'database', label: 'DATABASES & CMS', count: detailedSkills.filter(s => s.category === 'database').length },
    { id: 'devops', label: 'DEVOPS & CLOUD', count: detailedSkills.filter(s => s.category === 'devops').length },
    { id: 'ai', label: 'AI & AUTOMATION', count: detailedSkills.filter(s => s.category === 'ai').length }
  ];

  const getCategoryIcon = (cat) => {
    switch (cat) {
      case 'frontend':
        return <Code2 size={13} />;
      case 'backend':
        return <Server size={13} />;
      case 'database':
        return <Database size={13} />;
      case 'devops':
        return <Boxes size={13} />;
      case 'ai':
        return <Sparkles size={13} />;
      default:
        return <Cpu size={13} />;
    }
  };

  const filteredSkills = useMemo(() => {
    return detailedSkills.filter((skill) => {
      const matchesCategory = activeCategory === 'all' || skill.category === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q || 
        skill.name.toLowerCase().includes(q) || 
        skill.badge.toLowerCase().includes(q) || 
        skill.desc.toLowerCase().includes(q) ||
        skill.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [detailedSkills, activeCategory, searchQuery]);

  // Dual marquee lists for continuous animated ticker
  const marqueeRow1 = useMemo(() => detailedSkills.slice(0, 16), [detailedSkills]);
  const marqueeRow2 = useMemo(() => detailedSkills.slice(16), [detailedSkills]);

  const activeCategoryObj = categories.find(c => c.id === activeCategory);

  return (
    <section className="section" id="stack">
      <div className="wrap">
        {/* Section Top Header */}
        <div className="section-top reveal in">
          <div>
            <div className="section-kicker">03. ENVIRONMENT --REGISTRY</div>
            <h2>
              Technical Arsenal<span className="green">.</span>
            </h2>
          </div>
          <p className="section-intro">
            A comprehensive, battle-tested toolkit across frontend architecture, high-throughput backend services, data pipelines, DevOps automation, and intelligent AI integrations.
          </p>
        </div>

        {/* Animated Infinite Cyber Ticker */}
        <div className="skill-marquee-container" aria-hidden="true">
          <div className="skill-marquee-track track-left">
            {[...marqueeRow1, ...marqueeRow1].map((s, idx) => (
              <div key={`${s.id}-row1-${idx}`} className="marquee-badge">
                <span className="marquee-brand-icon" style={{ color: getSkillColor(s.id) }}>
                  {getSkillIcon(s.id, 14)}
                </span>
                <span className="marquee-name">{s.name}</span>
                <span className="marquee-tag">{s.badge}</span>
              </div>
            ))}
          </div>

          <div className="skill-marquee-track track-right">
            {[...marqueeRow2, ...marqueeRow2].map((s, idx) => (
              <div key={`${s.id}-row2-${idx}`} className="marquee-badge alt">
                <span className="marquee-brand-icon" style={{ color: getSkillColor(s.id) }}>
                  {getSkillIcon(s.id, 14)}
                </span>
                <span className="marquee-name">{s.name}</span>
                <span className="marquee-tag">{s.badge}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Skill Dashboard Controls with Header Category Tabs */}
        <div className="skill-controls-card reveal in">
          <div className="skill-filter-tabs">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`skill-tab-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                <span className="tab-icon">{getCategoryIcon(cat.id)}</span>
                <span className="tab-label">{cat.label}</span>
                <span className="tab-count">{cat.count}</span>
              </button>
            ))}
          </div>

          <div className="skill-toolbar">
            {/* Terminal Grep Search */}
            <div className="skill-search-box">
              <span className="search-prompt">$ grep -i</span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="filter by name, keyword, or tag..."
                aria-label="Filter skills"
              />
              {searchQuery && (
                <button 
                  type="button" 
                  className="search-clear"
                  onClick={() => setSearchQuery('')}
                  title="Clear filter"
                >
                  ×
                </button>
              )}
            </div>

            {/* View Mode Toggle */}
            <div className="view-mode-group">
              <button
                type="button"
                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
                title="Matrix Grid View"
              >
                <LayoutGrid size={13} />
                <span>GRID</span>
              </button>
              <button
                type="button"
                className={`view-btn ${viewMode === 'tree' ? 'active' : ''}`}
                onClick={() => setViewMode('tree')}
                title="System Tree View"
              >
                <FolderTree size={13} />
                <span>TREE</span>
              </button>
            </div>
          </div>

          {/* Status telemetry line */}
          <div className="skill-telemetry-bar">
            <span>
              TOTAL: <b className="green">{detailedSkills.length}</b> BINARIES
            </span>
            <span className="telemetry-separator">/</span>
            <span>
              ACTIVE VIEW: <b className="green">{activeCategoryObj?.label || 'ALL'}</b> [{filteredSkills.length}]
            </span>
            <span className="telemetry-separator">/</span>
            <span>
              STATUS: <b className="green">ONLINE [READY]</b>
            </span>
          </div>
        </div>

        {/* View Mode: Grid Matrix View */}
        {viewMode === 'grid' && (
          <div className="skill-matrix-grid">
            {filteredSkills.length === 0 ? (
              <div className="skill-empty-box">
                <TerminalIcon size={24} className="green" />
                <p>No matching skills found for search term "{searchQuery}".</p>
                <button 
                  type="button" 
                  className="btn-outline-small"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                  }}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              filteredSkills.map((skill, index) => (
                <article 
                  key={skill.id} 
                  className="skill-card reveal in"
                  style={{ 
                    '--brand-color': getSkillColor(skill.id),
                    animationDelay: `${(index % 8) * 0.04}s` 
                  }}
                >
                  <div className="skill-card-top">
                    <div className="skill-cat-pill">
                      {getCategoryIcon(skill.category)}
                      <span>{skill.category.toUpperCase()}</span>
                    </div>
                    <span className="skill-badge-tag">{skill.badge}</span>
                  </div>

                  <div className="skill-card-body">
                    <div className="skill-header-row">
                      <div className="skill-title-with-icon">
                        <span className="skill-brand-icon" style={{ color: getSkillColor(skill.id) }}>
                          {getSkillIcon(skill.id, 20)}
                        </span>
                        <h3 className="skill-title">{skill.name}</h3>
                      </div>
                      <span className="skill-level-text">{skill.level}%</span>
                    </div>

                    <p className="skill-desc">{skill.desc}</p>

                    {/* Animated Cyber Progress Meter */}
                    <div className="skill-meter-wrap" title={`Proficiency: ${skill.level}%`}>
                      <div 
                        className="skill-meter-bar" 
                        style={{ width: `${skill.level}%` }}
                      >
                        <span className="meter-glow"></span>
                      </div>
                    </div>
                  </div>

                  <div className="skill-card-foot">
                    <span className="foot-status">
                      <span className="pulse-dot"></span>
                      <span>SYS.READY</span>
                    </span>
                    <span className="foot-id">0x{skill.level.toString(16).toUpperCase()}</span>
                  </div>
                </article>
              ))
            )}
          </div>
        )}

        {/* View Mode: Tree / Architecture View */}
        {viewMode === 'tree' && (
          <div className="skill-tree-container reveal in">
            <div className="tree-terminal-header">
              <span className="tree-dot red"></span>
              <span className="tree-dot yellow"></span>
              <span className="tree-dot green"></span>
              <span className="tree-title">system://usr/bin/environment --tree</span>
            </div>

            <div className="tree-content">
              {categories.filter(c => c.id !== 'all').map((cat) => {
                const catSkills = filteredSkills.filter(s => s.category === cat.id);
                if (catSkills.length === 0) return null;

                return (
                  <div key={cat.id} className="tree-branch">
                    <div className="tree-branch-header">
                      <span className="tree-branch-icon">{getCategoryIcon(cat.id)}</span>
                      <span className="tree-branch-name">./{cat.id.toUpperCase()}_PIPELINE</span>
                      <span className="tree-branch-count">[{catSkills.length} binaries]</span>
                    </div>

                    <div className="tree-branch-leaves">
                      {catSkills.map((item, idx) => (
                        <div key={item.id} className="tree-leaf">
                          <span className="tree-line">
                            {idx === catSkills.length - 1 ? '└──' : '├──'}
                          </span>
                          <span className="tree-brand-icon" style={{ color: getSkillColor(item.id) }}>
                            {getSkillIcon(item.id, 14)}
                          </span>
                          <span className="leaf-name">{item.name}</span>
                          <span className="leaf-badge">[{item.badge}]</span>
                          <span className="leaf-desc">{item.desc}</span>
                          <span className="leaf-level">{item.level}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
