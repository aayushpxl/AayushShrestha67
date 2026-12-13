import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import './EducationJourney.css';

const EDUCATION_STEPS = [
  {
    id: 'see-souvenir',
    step: '01',
    shortYear: "'20",
    yearTab: '2020',
    level: 'Secondary Education',
    degree: 'SEE',
    institution: 'Shree Souvenir Boarding School',
    location: 'Nuwakot',
    date: '2020',
    accent: 'amber',
  },
  {
    id: 'plus2-nist',
    step: '02',
    shortYear: "'22",
    yearTab: '2022',
    level: 'Higher Secondary',
    degree: '10+2 in Science',
    institution: 'National School of Sciences (NIST)',
    location: 'Kathmandu',
    date: 'Apr 2022',
    accent: 'sky',
  },
  {
    id: 'bsc-softwarica',
    step: '03',
    shortYear: "'26",
    yearTab: '2026',
    level: 'Undergraduate',
    degree: 'Bachelor of Science (Hons) in Computing',
    institution: 'Softwarica College of IT & E-Commerce',
    location: 'Kathmandu',
    date: 'Feb 2026',
    accent: 'lavender',
  },
];

export default function EducationJourney() {
  const [activeIndex, setActiveIndex] = useState(EDUCATION_STEPS.length - 1);
  const activeStep = EDUCATION_STEPS[activeIndex];

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIndex((prev) => (prev === 0 ? EDUCATION_STEPS.length - 1 : prev - 1));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIndex((prev) => (prev === EDUCATION_STEPS.length - 1 ? 0 : prev + 1));
    }
  };

  return (
    <div className="edu-showcase" onKeyDown={handleKeyDown}>
      {/* Top Interactive Bar: Live Rolling Year Readout + Spring-Sliding Year Switcher */}
      <div className="edu-topbar">
        <div className="edu-live-readout" aria-live="polite">
          <span className={`edu-live-dot accent-${activeStep.accent}`} aria-hidden="true" />
          <div className="edu-rolling-wrap">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={activeStep.id}
                className="edu-rolling-text"
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                {activeStep.date} · {activeStep.location}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        <div className="edu-year-switcher" role="tablist" aria-label="Select education milestone">
          {EDUCATION_STEPS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`edu-year-tab${isActive ? ' is-active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                {isActive && (
                  <motion.span
                    layoutId="eduYearTabPill"
                    className="edu-year-tab-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="edu-year-tab-label">{item.yearTab}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Ascending 3-Step Typographic Staircase */}
      <div className="edu-stairs">
        {EDUCATION_STEPS.map((item, idx) => {
          const isActive = idx === activeIndex;

          return (
            <motion.article
              key={item.id}
              className={`edu-step-card step-${idx + 1} accent-${item.accent}${isActive ? ' is-active' : ''}`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.56,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -6,
                transition: { type: 'spring', stiffness: 360, damping: 24 },
              }}
              onClick={() => setActiveIndex(idx)}
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              tabIndex={0}
              aria-current={isActive ? 'step' : undefined}
            >
              {/* Subtle accent edge bar */}
              <span className="edu-step-accent-bar" aria-hidden="true" />

              {/* Oversized Swiss typographic year watermark */}
              <span className="edu-step-watermark" aria-hidden="true">
                {item.shortYear}
              </span>

              {/* Top Row: Step Number + Level */}
              <div className="edu-step-head">
                <span className="edu-step-index">{item.step}</span>
                <span className="edu-step-level">{item.level}</span>
              </div>

              {/* Core Facts Only: Degree + Institution */}
              <div className="edu-step-main">
                <h3 className="edu-step-degree">{item.degree}</h3>
                <p className="edu-step-institution">{item.institution}</p>
              </div>

              {/* Bottom Meta Row: Location + Date */}
              <div className="edu-step-foot">
                <span className="edu-step-loc">{item.location}</span>
                <span className="edu-step-dot-sep" aria-hidden="true">·</span>
                <span className="edu-step-date">{item.date}</span>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Minimal Base Elevation Line */}
      <div className="edu-elevation-footer" aria-hidden="true">
        <span className="edu-elevation-tag">Nuwakot</span>
        <span className="edu-elevation-line">
          <span
            className="edu-elevation-progress"
            style={{
              width: `${((activeIndex + 1) / EDUCATION_STEPS.length) * 100}%`,
            }}
          />
        </span>
        <span className="edu-elevation-tag">Kathmandu</span>
      </div>
    </div>
  );
}
