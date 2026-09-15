import React from 'react';
import './Certificates.css';

const certificates = [
  {
    id: 'cert-1',
    variant: 'dark',
    colSpan: 'span-2',
    platform: 'Dataquest',
    initial: 'D',
    title: 'Using AI to Work with Data',
    issuer: 'Dataquest · Institute of Analytics',
    date: 'Jan 5, 2026',
    credentialId: '6H149P49GMEWKO4OXKHB',
    skills: ['AI Techniques', 'Data Analysis'],
    link: 'https://app.dataquest.io/view_cert/6H149P49GMEWKO4OXKHB',
    hasMedalWatermark: true,
  },
  {
    id: 'cert-2',
    variant: 'rose',
    colSpan: 'span-1',
    platform: 'Anthropic',
    initial: 'A',
    title: 'AI Fluency: Framework & Foundations',
    issuer: 'Anthropic Education',
    date: 'Mar 20, 2026',
    credentialId: 'vvo8o2fo2jsk',
    skills: ['AI Concepts', 'Frameworks'],
    link: 'https://verify.skilljar.com/c/vvo8o2fo2jsk',
    hasMedalWatermark: false,
  },
  {
    id: 'cert-3',
    variant: 'sand',
    colSpan: 'span-1',
    platform: 'DataCamp',
    initial: 'D',
    title: 'Understanding Artificial Intelligence',
    issuer: 'DataCamp',
    date: 'Jan 5, 2026',
    credentialId: 'Length: 2 Hours',
    skills: ['AI Concepts', 'Introductory'],
    link: 'https://www.datacamp.com/statement-of-accomplishment/course/194dc12e3dad4e4b185f30c04916fa7345dc57d0?raw=1',
    hasMedalWatermark: false,
  },
  {
    id: 'cert-4',
    variant: 'sage',
    colSpan: 'span-2',
    platform: 'DataCamp',
    initial: 'D',
    title: 'Data Literacy Certification',
    issuer: 'DataCamp',
    date: 'Mar 20, 2026',
    credentialId: 'DL0037054925474',
    skills: ['Data Literacy', 'Analysis'],
    link: 'https://www.datacamp.com',
    hasMedalWatermark: false,
  },
];

const stats = [
  { value: '8+', label: 'Certificates' },
  { value: '4', label: 'Platforms' },
  { value: '3', label: 'Specializations' },
  { value: '2024', label: 'Latest issued' },
];

export default function Certificates() {
  return (
    <section className="cert-section" id="certificates" aria-labelledby="certificates-heading">
      <span id="credentials" className="cert-anchor-target" aria-hidden="true" />
      <div className="cert-container">
        {/* Section Header */}
        <div className="cert-header">
          <span className="cert-tag">CREDENTIALS</span>
          <h2 id="certificates-heading" className="cert-title">
            Certificates &amp; achievements
          </h2>
          <p className="cert-subtitle">
            Verified credentials from the world's leading platforms.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="cert-bento-grid">
          {certificates.map((cert) => (
            <a
              key={cert.id}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`cert-card cert-card--${cert.variant} cert-card--${cert.colSpan}`}
              aria-label={`${cert.title} certificate issued by ${cert.issuer}`}
            >
              {/* Decorative translucent corner circles */}
              <div className="cert-deco-circle cert-deco-circle--tl" aria-hidden="true" />
              <div className="cert-deco-circle cert-deco-circle--br" aria-hidden="true" />

              {/* Top-right subtle radial dot pattern */}
              <svg
                className="cert-dot-pattern"
                width="120"
                height="120"
                viewBox="0 0 120 120"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <pattern
                    id={`dot-pattern-${cert.id}`}
                    width="12"
                    height="12"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx="2" cy="2" r="1.2" fill="currentColor" />
                  </pattern>
                  <radialGradient id={`dot-fade-${cert.id}`} cx="100%" cy="0%" r="90%">
                    <stop offset="0%" stopColor="#fff" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#fff" stopOpacity="0" />
                  </radialGradient>
                  <mask id={`dot-mask-${cert.id}`}>
                    <rect width="120" height="120" fill={`url(#dot-fade-${cert.id})`} />
                  </mask>
                </defs>
                <rect
                  width="120"
                  height="120"
                  fill={`url(#dot-pattern-${cert.id})`}
                  mask={`url(#dot-mask-${cert.id})`}
                />
              </svg>

              {/* Watermark SVG medal icon for dark card */}
              {cert.hasMedalWatermark && (
                <svg
                  className="cert-medal-watermark"
                  viewBox="0 0 160 160"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="80" cy="62" r="44" stroke="currentColor" strokeWidth="3" />
                  <circle
                    cx="80"
                    cy="62"
                    r="36"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M80 38L84.5 50.5H97.5L87 58.5L91 71L80 63L69 71L73 58.5L62.5 50.5H75.5L80 38Z"
                    fill="currentColor"
                  />
                  <path
                    d="M62 98L44 146L80 130L116 146L98 98"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                </svg>
              )}

              {/* Card Interior - Top Row */}
              <div className="cert-card-top">
                <div className="cert-platform-info">
                  <div className="cert-avatar-badge" aria-hidden="true">
                    {cert.initial}
                  </div>
                  <span className="cert-platform-name">{cert.platform}</span>
                </div>

                <div className="cert-verify-pill">
                  <span>Verify</span>
                  <svg
                    className="cert-arrow-icon"
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </div>
              </div>

              {/* Card Interior - Middle Content */}
              <div className="cert-card-middle">
                <h3 className="cert-card-title">{cert.title}</h3>
                <p className="cert-card-issuer">{cert.issuer}</p>

                <div className="cert-skills-list" aria-label="Skills covered">
                  {cert.skills.map((skill) => (
                    <span key={skill} className="cert-skill-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Interior - Bottom Row */}
              <div className="cert-card-bottom">
                <div className="cert-divider" />
                <div className="cert-meta-row">
                  <div className="cert-meta-item">
                    <span className="cert-meta-label">Issued</span>
                    <span className="cert-meta-value">{cert.date}</span>
                  </div>
                  <div className="cert-meta-item cert-meta-item--right">
                    <span className="cert-meta-label">Credential</span>
                    <span className="cert-meta-value cert-cred-id">{cert.credentialId}</span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Bottom Stats Strip */}
        <div className="cert-stats-strip" aria-label="Credentials overview statistics">
          {stats.map((stat, idx) => (
            <div key={idx} className="cert-stat-card">
              <span className="cert-stat-value">{stat.value}</span>
              <span className="cert-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
