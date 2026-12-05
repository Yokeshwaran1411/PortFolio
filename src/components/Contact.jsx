import React, { useState, useRef, useEffect } from 'react';
import { Mail, Github, Linkedin, ArrowUpRight, Send, Copy, Check, FileText, MapPin, Download, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch { /* fallback — just open mailto */ }
  };

  const handleChange = (e) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    // Simulate send (replace with real endpoint later)
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setFormState({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSent(false), 4000);
    }, 1800);
  };

  return (
    <section className="section" id="contact" ref={sectionRef}>
      <div className="wrap">
        {/* Section Header */}
        <div className={`contact-header ${visible ? 'anim-in' : ''}`}>
          <div className="section-kicker">06. NETWORK_REQUESTS</div>
          <h2 className="contact-title">
            Let's <span className="green">connect</span>.
          </h2>
          <p className="contact-subtitle">
            Have an interesting problem, a full-stack opportunity, or an idea worth building?
            Send a signal — I'm always listening for meaningful conversations.
          </p>
        </div>

        <div className={`contact-grid ${visible ? 'anim-in' : ''}`}>
          {/* ──── LEFT COLUMN — Direct Channels ──── */}
          <div className="contact-info-col">

            {/* Email Card */}
            <div className="contact-card" style={{ animationDelay: '0.1s' }}>
              <div className="card-icon-row">
                <Mail size={18} className="card-icon" />
                <span className="card-label">EMAIL</span>
              </div>
              <a href={`mailto:${personal.email}`} className="card-value email-value">
                {personal.email}
              </a>
              <div className="card-actions">
                <button className={`copy-btn ${copied ? 'copied' : ''}`} onClick={copyEmail} title="Copy email">
                  {copied ? <><Check size={13} /> Copied!</> : <><Copy size={13} /> Copy</>}
                </button>
                <a href={`mailto:${personal.email}`} className="mailto-btn">
                  <Send size={13} /> Send Mail
                </a>
              </div>
            </div>

            {/* Location / Status Card */}
            <div className="contact-card" style={{ animationDelay: '0.2s' }}>
              <div className="card-icon-row">
                <MapPin size={18} className="card-icon" />
                <span className="card-label">BASED IN</span>
              </div>
              <span className="card-value">{personal.basedIn}</span>
              <div className="availability-badge">
                <span className="avail-dot" />
                <span>Available for Opportunities</span>
              </div>
            </div>

            {/* Resume Card */}
            <div className="contact-card resume-card" style={{ animationDelay: '0.3s' }}>
              <div className="card-icon-row">
                <FileText size={18} className="card-icon" />
                <span className="card-label">RESUME / CV</span>
                <span className="file-badge">PDF · Ready</span>
              </div>
              <p className="card-desc">View or download my curriculum vitae for a complete overview of experience &amp; skills.</p>
              <div className="card-actions">
                <a href={personal.resumeUrl} target="_blank" rel="noreferrer" className="resume-action-btn primary">
                  <ExternalLink size={13} /> View Resume
                </a>
                <a href={personal.resumeUrl} download className="resume-action-btn">
                  <Download size={13} /> Download
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="contact-socials" style={{ animationDelay: '0.4s' }}>
              <a href={personal.github} target="_blank" rel="noreferrer" className="social-chip social-chip--github">
                <Github size={16} /> GitHub <ArrowUpRight size={12} />
              </a>
              <a href={personal.linkedin} target="_blank" rel="noreferrer" className="social-chip social-chip--linkedin">
                <Linkedin size={16} /> LinkedIn <ArrowUpRight size={12} />
              </a>
            </div>
          </div>

          {/* ──── RIGHT COLUMN — Contact Form ──── */}
          <div className="contact-form-col" style={{ animationDelay: '0.25s' }}>
            <form className="contact-form" onSubmit={handleSubmit} autoComplete="off">
              <div className="form-header">
                <span className="form-header-dot" />
                <span>SEND_SIGNAL</span>
              </div>

              <div className="form-group">
                <label htmlFor="cf-name">Name</label>
                <input id="cf-name" type="text" name="name" value={formState.name} onChange={handleChange} placeholder="Your name" required />
              </div>
              <div className="form-group">
                <label htmlFor="cf-email">Email</label>
                <input id="cf-email" type="email" name="email" value={formState.email} onChange={handleChange} placeholder="you@example.com" required />
              </div>
              <div className="form-group">
                <label htmlFor="cf-subject">Subject</label>
                <input id="cf-subject" type="text" name="subject" value={formState.subject} onChange={handleChange} placeholder="What's this about?" required />
              </div>
              <div className="form-group">
                <label htmlFor="cf-message">Message</label>
                <textarea id="cf-message" name="message" value={formState.message} onChange={handleChange} placeholder="Your message..." rows={5} required />
              </div>

              <button type="submit" className={`form-submit-btn ${sending ? 'is-sending' : ''} ${sent ? 'is-sent' : ''}`} disabled={sending || sent}>
                {sent ? (
                  <><Check size={15} /> Signal Sent!</>
                ) : sending ? (
                  <><span className="send-spinner" /> Transmitting...</>
                ) : (
                  <><Send size={15} /> Send Signal <ArrowUpRight size={13} /></>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
