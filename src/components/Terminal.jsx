import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Terminal as TerminalIcon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { portfolioData } from '../data/portfolioData';

export default function Terminal() {
  const { theme, toggleTheme } = useTheme();
  const [commandInput, setCommandInput] = useState('');
  const [cursorPos, setCursorPos] = useState(0);
  const [isFocused, setIsFocused] = useState(true);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isTall, setIsTall] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const inputRef = useRef(null);
  const bodyRef = useRef(null);

  const initialWelcome = [
    {
      type: 'system',
      text: 'PORTFOLIO.RUNTIME [Interactive ZSH Shell v2.6] — Try typing commands below for fast interaction'
    },
    {
      type: 'output',
      text: `Available navigation commands: "cd about", "cd projects", "cd journey", "cd stack", "cd contact"
Try typing "ls", "cat about.txt", "theme", "clear", or click any quick chip below.`
    }
  ];

  const [entries, setEntries] = useState(initialWelcome);

  const availableCommands = [
    'help', 'ls', 'cd about', 'cd projects', 'cd journey', 'cd stack', 'cd contact', 'cd ~', 'cat about.txt', 'about', 'projects', 'journey', 'skills', 'contact', 'whoami', 'pwd', 'theme', 'clear'
  ];

  // Auto-scroll on new entries
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [entries]);

  const fileSystem = {
    'about.txt': {
      title: '~/portfolio/about.txt',
      text: `Yokesh — Full-Stack Developer
---------------------------------------------
I enjoy building across the stack — from clean, responsive interfaces 
to backend services, APIs, and data-driven features.

• Role: Full-Stack Product Engineer
• Location: India
• Technologies: React, Node.js, Python, Flask, Java, MySQL, Strapi, Docker`
    },
    'projects/': {
      title: '~/portfolio/projects/',
      text: `Selected Projects Directory:
---------------------------------------------
1. Stock GPT       [ AI Service / Indian Stock Insights ]
2. KEPT            [ Subscription Management Web App ]
3. Blog Workflows  [ Strapi CMS Publishing Engine ]
4. Upcoming API    [ High-throughput Microservice ]

(Run "cd projects" to jump directly to the project cards on the page)`
    },
    'journey.log': {
      title: '~/portfolio/journey.log',
      text: `Career Git Timeline:
---------------------------------------------
• 2024 — NOW     : Full-Stack Development & Product Engineering
• 2024           : AI-powered product experiments & prompt integrations
• 2021 — 2024    : B.E. Computer Science & Engineering
• ONGOING        : Continuous learning & shipping software`
    },
    'stack.json': {
      title: '~/portfolio/stack.json',
      text: `{
  "frontend": ["React", "JavaScript", "Tailwind", "HTML/CSS"],
  "backend": ["Node.js", "Express", "Python", "Flask", "Java"],
  "database": ["MySQL", "SQL", "Strapi CMS"],
  "devops": ["Docker", "Linux", "Git", "AWS basics"]
}`
    },
    'contact.txt': {
      title: '~/portfolio/contact.txt',
      text: `Connection Endpoints:
---------------------------------------------
• Email    : your.email@example.com
• GitHub   : github.com/your-username
• LinkedIn : linkedin.com/in/your-profile`
    },
    'README.md': {
      title: '~/portfolio/README.md',
      text: `# Yokesh Portfolio
A cyber/terminal-themed developer portfolio crafted in React.
Building ideas into real-world software.`
    }
  };

  const navigateToSection = (targetRaw, cmdText) => {
    const clean = targetRaw.toLowerCase().replace(/^\.\//, '').replace(/\/$/, '').replace(/\.(txt|log|json|md)$/, '');
    const validMap = {
      about: 'about',
      projects: 'projects',
      project: 'projects',
      journey: 'journey',
      timeline: 'journey',
      stack: 'stack',
      skills: 'stack',
      tech: 'stack',
      contact: 'contact',
      home: 'home'
    };

    const targetId = validMap[clean];
    if (!targetId) return false;

    setEntries((prev) => [
      ...prev,
      { type: 'command', text: cmdText },
      { type: 'output', text: `Navigating to ./${targetId}...` }
    ]);

    // Smoothly scroll to the target section on the webpage
    setMobileOpen(false);
    setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 40);

    return true;
  };

  const executeCommand = (cmdText) => {
    const raw = cmdText.trim();
    if (!raw) return;

    const lower = raw.toLowerCase();
    const parts = lower.split(/\s+/);
    const base = parts[0];
    const arg = parts.slice(1).join(' ').replace(/^\.\//, '').replace(/\/$/, '');

    setHistory((prev) => [...prev, raw]);
    setHistoryIndex(-1);

    if (base === 'clear') {
      setEntries([]);
      return;
    }

    if (base === 'theme') {
      toggleTheme();
      setEntries((prev) => [
        ...prev,
        { type: 'command', text: raw },
        { type: 'output', text: `Theme successfully toggled to "${theme === 'dark' ? 'light' : 'dark'}" mode.` }
      ]);
      return;
    }

    // ONLY navigate when explicitly using cd, open, or ./
    if (base === 'cd' || base === 'open' || base.startsWith('./')) {
      const targetFolder = base.startsWith('./') ? base.slice(2) : arg;

      if (!targetFolder || targetFolder === '~' || targetFolder === '..' || targetFolder === 'home') {
        navigateToSection('home', raw);
        return;
      }

      if (navigateToSection(targetFolder, raw)) {
        return;
      } else {
        setEntries((prev) => [
          ...prev,
          { type: 'command', text: raw },
          { type: 'output', text: `cd: no such file or directory: ${targetFolder}\nType "ls" to view available directories.` }
        ]);
        return;
      }
    }

    if (base === 'ls' || base === 'dir') {
      const isLong = parts.includes('-la') || parts.includes('-l');
      const output = isLong
        ? `drwxr-xr-x  yokesh  about/
drwxr-xr-x  yokesh  projects/
drwxr-xr-x  yokesh  journey/
drwxr-xr-x  yokesh  stack/
drwxr-xr-x  yokesh  contact/
-rw-r--r--  yokesh  about.txt
-rw-r--r--  yokesh  journey.log
-rw-r--r--  yokesh  stack.json
-rw-r--r--  yokesh  contact.txt
-rw-r--r--  yokesh  README.md`
        : `about/   projects/   journey/   stack/   contact/
about.txt   journey.log   stack.json   contact.txt   README.md
(Tip: Run "cd projects" or "cd about" to navigate to that section)`;

      setEntries((prev) => [
        ...prev,
        { type: 'command', text: raw },
        { type: 'output', text: output }
      ]);
      return;
    }

    if (base === 'pwd') {
      setEntries((prev) => [
        ...prev,
        { type: 'command', text: raw },
        { type: 'output', text: '/home/yokesh/portfolio' }
      ]);
      return;
    }

    if (base === 'whoami') {
      setEntries((prev) => [
        ...prev,
        { type: 'command', text: raw },
        { type: 'output', text: 'yokesh — full-stack developer [authorized / root]' }
      ]);
      return;
    }

    if (base === 'date') {
      setEntries((prev) => [
        ...prev,
        { type: 'command', text: raw },
        { type: 'output', text: new Date().toUTCString() }
      ]);
      return;
    }

    if (base === 'cat') {
      if (!arg) {
        setEntries((prev) => [
          ...prev,
          { type: 'command', text: raw },
          { type: 'output', text: 'cat: missing filename. Usage: cat <filename>\nExample: cat about.txt' }
        ]);
        return;
      }

      const matchKey = Object.keys(fileSystem).find(
        (k) => k.toLowerCase() === arg || k.toLowerCase().replace(/\.[a-z]+$/, '') === arg
      );

      if (matchKey) {
        const fileData = fileSystem[matchKey];
        setEntries((prev) => [
          ...prev,
          { type: 'command', text: raw },
          { type: 'output', text: fileData.text }
        ]);
      } else {
        setEntries((prev) => [
          ...prev,
          { type: 'command', text: raw },
          { type: 'output', text: `cat: ${arg}: No such file or directory. Try 'ls' to list files.` }
        ]);
      }
      return;
    }

    // Default responses
    let response = portfolioData.terminalResponses[lower];
    if (typeof response === 'function') response = response();

    if (!response) {
      response = `command not found: ${raw}\nType "help" to list available commands or click the chips below.`;
    }

    setEntries((prev) => [
      ...prev,
      { type: 'command', text: raw },
      { type: 'output', text: response }
    ]);
  };

  const updateCursorFromEvent = (e) => {
    if (e.target) {
      setCursorPos(e.target.selectionStart ?? e.target.value.length);
    }
  };

  const handleInputChange = (e) => {
    const val = e.target.value;
    setCommandInput(val);
    setCursorPos(e.target.selectionStart ?? val.length);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      const val = history[nextIndex] || '';
      setCommandInput(val);
      setCursorPos(val.length);
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (history.length === 0 || historyIndex === -1) return;
      const nextIndex = historyIndex + 1;
      if (nextIndex >= history.length) {
        setHistoryIndex(-1);
        setCommandInput('');
        setCursorPos(0);
      } else {
        setHistoryIndex(nextIndex);
        const val = history[nextIndex] || '';
        setCommandInput(val);
        setCursorPos(val.length);
      }
      return;
    }

    // Tab Autocompletion
    if (e.key === 'Tab') {
      e.preventDefault();
      const current = commandInput.trim().toLowerCase();
      if (!current) return;
      const match = availableCommands.find((c) => c.startsWith(current));
      if (match) {
        setCommandInput(match);
        setCursorPos(match.length);
      }
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      executeCommand(commandInput);
      setCommandInput('');
      setCursorPos(0);
      return;
    }

    if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
      setTimeout(() => {
        if (inputRef.current) {
          setCursorPos(inputRef.current.selectionStart ?? 0);
        }
      }, 0);
    }
  };

  const renderFormattedOutput = (text) => {
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      const match = line.match(/^(\s*)([a-z_\-\.]+)(\s*—.*)$/i);
      if (match) {
        return (
          <div key={idx}>
            {match[1]}
            <span className="green">{match[2]}</span>
            {match[3]}
          </div>
        );
      }
      return <div key={idx}>{line}</div>;
    });
  };

  const terminalEl = (
    <div className={`terminal-container${mobileOpen ? ' mobile-open' : ''}`}>
      <div className={`terminal ${isTall ? 'terminal-tall' : ''}`} onClick={() => inputRef.current && inputRef.current.focus()}>
        {/* Top Window Bar */}
        <div className="termbar">
          <div className="term-traffic" aria-label="Window controls">
            <button
              type="button"
              className="traffic-dot dot-red"
              onClick={(e) => {
                e.stopPropagation();
                setEntries([]);
                setCommandInput('');
                setCursorPos(0);
              }}
              title="Clear terminal (×)"
            >
              <svg viewBox="0 0 10 10" width="6" height="6">
                <path d="M2 2L8 8M8 2L2 8" stroke="rgba(0,0,0,0.7)" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            <button
              type="button"
              className="traffic-dot dot-yellow"
              onClick={(e) => {
                e.stopPropagation();
                toggleTheme();
              }}
              title="Toggle theme (–)"
            >
              <svg viewBox="0 0 10 10" width="6" height="6">
                <path d="M2 5H8" stroke="rgba(0,0,0,0.7)" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            <button
              type="button"
              className="traffic-dot dot-green"
              onClick={(e) => {
                e.stopPropagation();
                setIsTall(!isTall);
              }}
              title={isTall ? 'Compact height (+)' : 'Expand height (+)'}
            >
              <svg viewBox="0 0 10 10" width="6" height="6">
                <path d="M5 2V8M2 5H8" stroke="rgba(0,0,0,0.7)" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <span className="termname">yokesh@developer: ~/portfolio</span>
        </div>

        {/* Terminal Body */}
        <div className="termbody" ref={bodyRef}>
          <div className="termout" id="termout">
            {entries.map((entry, index) => {
              if (entry.type === 'system') {
                return (
                  <div key={index} className="term-system">
                    <span className="green">●</span> {entry.text}
                  </div>
                );
              }
              if (entry.type === 'command') {
                return (
                  <div key={index} className="term-entry">
                    <span className="prompt">yokesh@dev:~$</span> {entry.text}
                  </div>
                );
              }
              return (
                <div key={index} className="term-output">
                  {renderFormattedOutput(entry.text)}
                </div>
              );
            })}
          </div>

          <div className="cmdrow" onClick={() => inputRef.current && inputRef.current.focus()}>
            <span className="prompt">yokesh@dev:~$</span>
            <div className="cmdline-wrap">
              <span className="cmd-text-before">{commandInput.slice(0, cursorPos)}</span>
              <span className={`cursor ${!isFocused ? 'cursor-blurred' : ''}`} aria-hidden="true">
                <span className="cursor-char">{commandInput[cursorPos] || ''}</span>
              </span>
              <span className="cmd-text-after">{commandInput.slice(cursorPos + 1)}</span>
              <input
                ref={inputRef}
                value={commandInput}
                onChange={handleInputChange}
                onSelect={updateCursorFromEvent}
                onClick={updateCursorFromEvent}
                onKeyUp={updateCursorFromEvent}
                onKeyDown={handleKeyDown}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                autoComplete="off"
                spellCheck="false"
                className="cmd-input-ghost"
                aria-label="Terminal command input"
              />
            </div>
          </div>
        </div>

        {/* Fast Action Chips on the terminal */}
        <div className="term-footer-chips">
          <span className="chips-label">⚡ Try:</span>
          {['cd about', 'cd projects', 'cd journey', 'cd stack', 'cd contact', 'cat about.txt', 'ls', 'theme', 'clear'].map((cmd) => (
            <button
              key={cmd}
              type="button"
              className="term-chip"
              onClick={(e) => {
                e.stopPropagation();
                executeCommand(cmd);
                setCommandInput('');
                setCursorPos(0);
                inputRef.current?.focus();
              }}
            >
              <code>{cmd}</code>
            </button>
          ))}
        </div>
      </div>
      </div>
  );

  return (
    <>
      {mobileOpen &&
        createPortal(
          <>
            <div
              className="mobile-term-backdrop"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            {terminalEl}
          </>,
          document.body
        )}
      {!mobileOpen && terminalEl}
      {createPortal(
        <button
          type="button"
          className="mobile-term-fab"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close terminal' : 'Open terminal'}
        >
          <TerminalIcon size={20} />
        </button>,
        document.body
      )}
    </>
  );
}
