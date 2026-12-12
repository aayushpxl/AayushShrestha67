import React, { useState } from 'react';
import { SpotlightCard } from '@/components/ui/spotlight-card';
import './EducationJourney.css';

const SPOTLIGHT_BY_ACCENT = {
  amber: 'rgba(250, 204, 21, 0.16)',
  sky: 'rgba(56, 189, 248, 0.14)',
  lavender: 'rgba(139, 92, 246, 0.14)',
};

const EDUCATION_MILESTONES = [
  {
    id: 'see-souvenir',
    chapter: '01',
    level: 'Secondary Education',
    degree: 'SEE',
    institution: 'Shree Souvenir Boarding School',
    shortName: 'Souvenir School',
    location: 'Nuwakot',
    date: '2020',
    accent: 'amber',
  },
  {
    id: 'plus2-nist',
    chapter: '02',
    level: 'Higher Secondary',
    degree: '10+2 in Science',
    institution: 'National School of Sciences (NIST)',
    shortName: 'NIST',
    location: 'Kathmandu',
    date: 'Apr 2022',
    accent: 'sky',
  },
  {
    id: 'bsc-softwarica',
    chapter: '03',
    level: 'Undergraduate Degree',
    degree: 'Bachelor of Science (Hons) in Computing',
    institution: 'Softwarica College of IT & E-Commerce',
    shortName: 'Softwarica',
    location: 'Kathmandu',
    date: 'Feb 2026',
    accent: 'lavender',
    isLatest: true,
  },
];

export default function EducationJourney() {
  const [activeIndex, setActiveIndex] = useState(EDUCATION_MILESTONES.length - 1);

  const progressPercent =
    EDUCATION_MILESTONES.length > 1
      ? (activeIndex / (EDUCATION_MILESTONES.length - 1)) * 100
      : 100;

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIndex((prev) => (prev === 0 ? EDUCATION_MILESTONES.length - 1 : prev - 1));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIndex((prev) => (prev === EDUCATION_MILESTONES.length - 1 ? 0 : prev + 1));
    }
  };

  return (
    <div className="edu-stage" onKeyDown={handleKeyDown}>
      {/* Interactive Timeline Rail */}
      <div className="edu-route-bar" role="tablist" aria-label="Academic timeline">
        <div className="edu-route-track" aria-hidden="true">
          <div className="edu-route-fill" style={{ width: `${progressPercent}%` }} />
        </div>

        {EDUCATION_MILESTONES.map((item, idx) => {
          const isActive = idx === activeIndex;
          const isReached = idx <= activeIndex;

          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`edu-panel-${item.id}`}
              className={`edu-route-stop accent-${item.accent}${isActive ? ' is-active' : ''}${isReached ? ' is-reached' : ''}`}
              onClick={() => setActiveIndex(idx)}
            >
              <span className="edu-route-dot-wrap" aria-hidden="true">
                <span className="edu-route-dot" />
              </span>
              <span className="edu-route-meta">
                <span className="edu-route-date">{item.date}</span>
                <span className="edu-route-place">
                  {item.shortName} · {item.location}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Minimal 3-Card Academic Deck */}
      <div className="edu-deck">
        {EDUCATION_MILESTONES.map((item, idx) => {
          const isActive = idx === activeIndex;

          return (
            <SpotlightCard
              as="article"
              key={item.id}
              index={idx}
              id={`edu-panel-${item.id}`}
              spotlightColor={SPOTLIGHT_BY_ACCENT[item.accent]}
              className={`edu-card accent-${item.accent}${isActive ? ' is-active' : ''}`}
              onClick={() => setActiveIndex(idx)}
              onMouseEnter={() => setActiveIndex(idx)}
              tabIndex={0}
              onFocus={() => setActiveIndex(idx)}
              aria-current={isActive ? 'step' : undefined}
            >
              <div className="edu-card-top">
                <div className="edu-card-kicker-group">
                  <span className="edu-card-num">{item.chapter}</span>
                  <span className="edu-card-sep">—</span>
                  <span className="edu-card-level">{item.level}</span>
                </div>

                <span className={`edu-card-year-pill${item.isLatest ? ' is-latest' : ''}`}>
                  {item.date}
                </span>
              </div>

              <div className="edu-card-body">
                <h3 className="edu-card-degree">{item.degree}</h3>
                <p className="edu-card-school">{item.institution}</p>
              </div>

              <div className="edu-card-footer">
                <span className="edu-card-location">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>{item.location}</span>
                </span>

                <span className="edu-card-date-inline">{item.date}</span>
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    </div>
  );
}
