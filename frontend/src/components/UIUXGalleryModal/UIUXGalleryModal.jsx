import React, { useState, useEffect, useCallback, useRef } from 'react';
import { uiuxProjects } from '../../data/uiuxProjects';
import './UIUXGalleryModal.css';

export default function UIUXGalleryModal({ isOpen, onClose, initialProjectId = null }) {
  const [selectedProjectId, setSelectedProjectId] = useState(initialProjectId);
  const [activeFilter, setActiveFilter] = useState('all');
  const viewerRef = useRef(null);

  // Synchronize initial project if provided
  useEffect(() => {
    if (initialProjectId) {
      setSelectedProjectId(initialProjectId);
    }
  }, [initialProjectId]);

  const selectedIndex = uiuxProjects.findIndex((p) => p.id === selectedProjectId);
  const selectedProject = selectedIndex !== -1 ? uiuxProjects[selectedIndex] : null;

  // Filter projects by platform
  const filteredProjects = uiuxProjects.filter((project) => {
    if (activeFilter === 'web') {
      return (
        project.id === 'my-kitchen' ||
        project.id === 'consultancy' ||
        project.id === 'khana-banam-web' ||
        project.id === 'everest-travel'
      );
    }
    if (activeFilter === 'mobile') {
      return (
        project.id === 'wheeler' ||
        project.id === 'fitness-app' ||
        project.id === 'khana-banam-app'
      );
    }
    return true;
  });

  const handleCloseInspector = useCallback(() => {
    setSelectedProjectId(null);
  }, []);

  const handlePrevProject = useCallback(() => {
    if (selectedIndex === -1) return;
    const prevIndex = (selectedIndex - 1 + uiuxProjects.length) % uiuxProjects.length;
    setSelectedProjectId(uiuxProjects[prevIndex].id);
    if (viewerRef.current) {
      viewerRef.current.scrollTop = 0;
    }
  }, [selectedIndex]);

  const handleNextProject = useCallback(() => {
    if (selectedIndex === -1) return;
    const nextIndex = (selectedIndex + 1) % uiuxProjects.length;
    setSelectedProjectId(uiuxProjects[nextIndex].id);
    if (viewerRef.current) {
      viewerRef.current.scrollTop = 0;
    }
  }, [selectedIndex]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (selectedProjectId) {
          handleCloseInspector();
        } else {
          onClose();
        }
      } else if (selectedProjectId) {
        if (e.key === 'ArrowLeft') {
          handlePrevProject();
        } else if (e.key === 'ArrowRight') {
          handleNextProject();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedProjectId, handleCloseInspector, handlePrevProject, handleNextProject, onClose]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="uiux-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="uiux-modal-heading"
      onClick={selectedProjectId ? handleCloseInspector : onClose}
    >
      <div
        className="uiux-modal-container"
        onClick={(e) => e.stopPropagation()}
        ref={viewerRef}
      >
        {/* ── Top Header Bar ── */}
        <header className="uiux-modal-topbar">
          <div className="uiux-modal-topbar-left">
            {selectedProjectId ? (
              <button
                type="button"
                className="uiux-modal-back-btn"
                onClick={handleCloseInspector}
                aria-label="Back to all projects"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
                <span>All Projects</span>
              </button>
            ) : (
              <div className="uiux-modal-badge-group">
                <span className="uiux-modal-pill">UI/UX DESIGN</span>
                <span className="uiux-modal-count">{String(uiuxProjects.length).padStart(2, '0')} CASE STUDIES</span>
              </div>
            )}
          </div>

          {!selectedProjectId && (
            <div className="uiux-modal-filter-tabs">
              <button
                type="button"
                className={`uiux-filter-btn ${activeFilter === 'all' ? 'is-active' : ''}`}
                onClick={() => setActiveFilter('all')}
              >
                All Works (07)
              </button>
              <button
                type="button"
                className={`uiux-filter-btn ${activeFilter === 'web' ? 'is-active' : ''}`}
                onClick={() => setActiveFilter('web')}
              >
                Web Platforms (04)
              </button>
              <button
                type="button"
                className={`uiux-filter-btn ${activeFilter === 'mobile' ? 'is-active' : ''}`}
                onClick={() => setActiveFilter('mobile')}
              >
                Mobile Apps (03)
              </button>
            </div>
          )}

          <div className="uiux-modal-topbar-right">
            {selectedProjectId && (
              <div className="uiux-modal-counter">
                <span>{String(selectedIndex + 1).padStart(2, '0')}</span>
                <span className="uiux-counter-sep">/</span>
                <span>{String(uiuxProjects.length).padStart(2, '0')}</span>
              </div>
            )}
            <button
              type="button"
              className="uiux-modal-close-btn"
              onClick={onClose}
              aria-label="Close modal (ESC)"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </header>

        {/* ── View 1: Deep Project Inspector (When a project is clicked) ── */}
        {selectedProject ? (
          <div className="uiux-inspector-view">
            {/* Left 35% Specifications & Narrative */}
            <aside className="uiux-inspector-sidebar">
              <div className="uiux-sidebar-inner">
                <div className="uiux-sidebar-tags">
                  <span className="uiux-tag-pill">{selectedProject.category}</span>
                  <span className="uiux-tag-year">{selectedProject.year}</span>
                </div>

                <h1 className="uiux-sidebar-title">{selectedProject.title}</h1>
                <p className="uiux-sidebar-sub">{selectedProject.subCategory}</p>

                <div className="uiux-sidebar-divider" />

                <div className="uiux-sidebar-desc">
                  <h3>Overview</h3>
                  <p>{selectedProject.description}</p>
                </div>

                <div className="uiux-sidebar-specs">
                  <div className="uiux-spec-row">
                    <span className="uiux-spec-label">Role</span>
                    <span className="uiux-spec-val">{selectedProject.role}</span>
                  </div>
                  <div className="uiux-spec-row">
                    <span className="uiux-spec-label">Tool</span>
                    <span className="uiux-spec-val">{selectedProject.tools}</span>
                  </div>
                  <div className="uiux-spec-row">
                    <span className="uiux-spec-label">Platform</span>
                    <span className="uiux-spec-val">
                      {selectedProject.id.includes('app') || selectedProject.id === 'wheeler'
                        ? 'iOS & Android'
                        : 'Web & Responsive Platform'}
                    </span>
                  </div>
                  <div className="uiux-spec-row">
                    <span className="uiux-spec-label">Deliverables</span>
                    <span className="uiux-spec-val">Design System, Wireframes & Hi-Fi UI</span>
                  </div>
                </div>

                {/* Navigation Between Projects */}
                <div className="uiux-sidebar-nav">
                  <button
                    type="button"
                    className="uiux-nav-arrow-btn"
                    onClick={handlePrevProject}
                    aria-label="Previous Project"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="15 18 9 12 15 6" />
                    </svg>
                    <span>Prev Project</span>
                  </button>
                  <button
                    type="button"
                    className="uiux-nav-arrow-btn"
                    onClick={handleNextProject}
                    aria-label="Next Project"
                  >
                    <span>Next Project</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                </div>
              </div>
            </aside>

            {/* Right 65% Design Canvas */}
            <main className="uiux-inspector-canvas">
              {selectedProject.images.map((img, idx) => {
                const src = typeof img === 'string' ? img : img.url;
                const alt = (typeof img === 'object' && img.alt) || `${selectedProject.title} screen ${idx + 1}`;
                const caption = typeof img === 'object' ? img.caption : null;

                return (
                  <figure key={idx} className="uiux-canvas-figure">
                    <div className="uiux-canvas-frame">
                      <img src={src} alt={alt} className="uiux-canvas-img" loading="lazy" />
                    </div>
                    {caption && <figcaption className="uiux-canvas-caption">{caption}</figcaption>}
                  </figure>
                );
              })}
            </main>
          </div>
        ) : (
          /* ── View 2: Complete UI/UX Archive Gallery Grid ── */
          <div className="uiux-grid-view">
            {/* Gallery Intro Banner */}
            <div className="uiux-gallery-intro">
              <span className="uiux-gallery-subtitle">SELECTED WORKS • 2024–2025</span>
              <h1 id="uiux-modal-heading" className="uiux-gallery-title">
                Digital Systems, Interfaces & Products
              </h1>
              <p className="uiux-gallery-desc">
                A curated archive of thoughtful digital experiences, scalable interface designs, and intuitive human-centered applications.
              </p>
            </div>

            {/* Project Grid */}
            <div className="uiux-projects-grid">
              {filteredProjects.map((project, idx) => {
                const primaryImage = project.cover || project.images[0];
                const imgSrc = typeof primaryImage === 'string' ? primaryImage : primaryImage?.url;
                const imgAlt = (typeof primaryImage === 'object' && primaryImage?.alt) || project.title;

                return (
                  <article
                    key={project.id}
                    className="uiux-archive-card"
                    onClick={() => setSelectedProjectId(project.id)}
                    tabIndex={0}
                    role="button"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProjectId(project.id);
                      }
                    }}
                  >
                    <div className="uiux-archive-media">
                      <img src={imgSrc} alt={imgAlt} className="uiux-archive-img" loading="lazy" />
                      <div className="uiux-archive-overlay">
                        <span className="uiux-archive-view-pill">
                          Inspect Project
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="7" y1="17" x2="17" y2="7" />
                            <polyline points="7 7 17 7 17 17" />
                          </svg>
                        </span>
                      </div>
                      {project.images.length > 1 && (
                        <span className="uiux-archive-screens-badge">
                          {project.images.length} SCREENS
                        </span>
                      )}
                    </div>

                    <div className="uiux-archive-meta">
                      <div className="uiux-archive-meta-top">
                        <span className="uiux-archive-sub">{project.subCategory}</span>
                        <span className="uiux-archive-num">#{String(idx + 1).padStart(2, '0')}</span>
                      </div>
                      <h3 className="uiux-archive-title">{project.title}</h3>
                      <div className="uiux-archive-meta-bottom">
                        <span className="uiux-archive-tool">Figma</span>
                        <span className="uiux-archive-dot">•</span>
                        <span className="uiux-archive-year">{project.year}</span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
