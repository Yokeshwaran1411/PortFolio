import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Certifications() {
  const { certifications } = portfolioData;

  return (
    <section className="section" id="certifications">
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <div className="kicker">05 / CREDENTIALS</div>
            <h2 className="sec-title">
              Verified <span className="stroke">Certifications</span>
              <span className="green">.</span>
            </h2>
          </div>
          <p className="sec-sub">
            Industry-recognized credentials and continuous learning milestones validating full-stack engineering and cloud fundamentals.
          </p>
        </div>

        <div className="certs-grid">
          {certifications.map((cert, index) => (
            <article className="cert-card reveal" key={cert.id || index}>
              <div className="cert-card-head">
                <div className="cert-badge-wrap">
                  <div className="cert-icon-box">
                    <i className="fa-solid fa-award" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="cert-issuer">{cert.issuer}</span>
                    <span className="cert-date">
                      <i className="fa-solid fa-calendar" aria-hidden="true" />
                      {cert.date}
                    </span>
                  </div>
                </div>
                <span className="cert-verified">
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>VERIFIED</span>
                </span>
              </div>

              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-desc">{cert.description}</p>

              {cert.skills && cert.skills.length > 0 && (
                <div className="cert-chips">
                  {cert.skills.map((skill) => (
                    <span className="cert-chip" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              <div className="cert-foot">
                <span className="cert-id">
                  <i className="fa-solid fa-shield-halved" aria-hidden="true" />
                  <span>ID: {cert.credentialId}</span>
                </span>
                {cert.credentialUrl && (
                  <a
                    className="cert-link"
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>Verify Credential</span>
                    <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
