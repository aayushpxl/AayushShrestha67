import React, { useState, useRef, useEffect } from 'react';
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
  const railRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollState = () => {
    if (!railRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = railRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);

    const cardStep = 280; // card width (260px) + gap (20px)
    const index = Math.round(scrollLeft / cardStep);
    setActiveIndex(Math.min(Math.max(0, index), certificates.length - 1));
  };

  useEffect(() => {
    const rail = railRef.current;
    if (rail) {
      rail.addEventListener('scroll', checkScrollState, { passive: true });
      checkScrollState();
    }
    return () => {
      if (rail) {
        rail.removeEventListener('scroll', checkScrollState);
      }
    };
  }, []);

  const handleScroll = (direction) => {
    if (!railRef.current) return;
    const scrollAmount = 280;
    railRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  const scrollToIndex = (index) => {
    if (!railRef.current) return;
    const cardStep = 280;
    railRef.current.scrollTo({
      left: index * cardStep,
      behavior: 'smooth',
    });
  };

  return (
    <section className="cert-section" id="certificates" aria-labelledby="certificates-heading">
      <span id="credentials" className="cert-anchor-target" aria-hidden="true" />
      <div className="cert-container">
        {/* Section Header with Carousel Navigation */}
        <div className="cert-header">
          <div className="cert-header-left">
            <span className="cert-tag">CREDENTIALS</span>
            <h2 id="certificates-heading" className="cert-title">
              Certificates &amp; achievements
            </h2>
            <p className="cert-subtitle">
              Verified credentials from the world's leading platforms.
            </p>
          </div>

          <div className="cert-carousel-nav" aria-label="Carousel controls">
            <button
              className={`cert-nav-btn ${!canScrollLeft ? 'is-disabled' : ''}`}
              onClick={() => handleScroll('left')}
              disabled={!canScrollLeft}
              aria-label="Previous certificates"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
            </button>
            <button
              className={`cert-nav-btn ${!canScrollRight ? 'is-disabled' : ''}`}
              onClick={() => handleScroll('right')}
              disabled={!canScrollRight}
              aria-label="Next certificates"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
        </div>

        {/* Compact Horizontal Credential Carousel / Rail */}
        <div className="cert-rail-wrapper">
          <div className="cert-rail" ref={railRef} tabIndex={0} role="region" aria-label="Certificates Carousel">
            {certificates.map((cert) => (
              <a
                key={cert.id}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`cert-card cert-card--${cert.variant}`}
                aria-label={`${cert.title} certificate issued by ${cert.issuer}`}
              >
                {/* Top Row: Platform & External Arrow Icon */}
                <div className="cert-card-header">
                  <div className="cert-platform-badge">
                    <span className="cert-avatar-badge" aria-hidden="true">
                      {cert.initial}
                    </span>
                    <span className="cert-platform-name">{cert.platform}</span>
                  </div>

                  <span className="cert-external-icon" aria-hidden="true">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </span>
                </div>

                {/* Category / Skills Pills */}
                <div className="cert-skills-row" aria-label="Skills">
                  {cert.skills.map((skill) => (
                    <span key={skill} className="cert-skill-pill">
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Certificate Title */}
                <h3 className="cert-card-title">{cert.title}</h3>

                {/* Issuing Organization */}
                <p className="cert-card-issuer">{cert.issuer}</p>

                {/* Date & Credential Metadata */}
                <div className="cert-card-footer">
                  <div className="cert-meta-info">
                    <span className="cert-meta-date">{cert.date}</span>
                    <span className="cert-meta-sep">•</span>
                    <span className="cert-meta-id">{cert.credentialId}</span>
                  </div>

                  <div className="cert-verify-action">
                    <span>View credential</span>
                    <svg
                      className="cert-verify-arrow"
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Minimal Pagination Dots */}
        <div className="cert-pagination" aria-label="Carousel pagination">
          {certificates.map((cert, index) => (
            <button
              key={cert.id}
              className={`cert-dot ${index === activeIndex ? 'is-active' : ''}`}
              onClick={() => scrollToIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Compact Overview Stats Strip */}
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
