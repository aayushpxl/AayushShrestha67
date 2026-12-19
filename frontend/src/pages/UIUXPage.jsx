import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { uiuxProjects } from '../data/uiuxProjects';
import ProjectMediaPlaceholder from '../components/ProjectMediaPlaceholder/ProjectMediaPlaceholder';
import ProjectImage from '../components/ProjectMediaPlaceholder/ProjectImage';
import ThemeSwitcher from '../components/ThemeSwitcher/ThemeSwitcher';
import './UIUXPage.css';

export default function UIUXPage({
  selectedItemId = null,
  onSelectItem,
  onReplaceItem,
  onCloseItem,
  onBackToPortfolio,
}) {
  const [activeFilter, setActiveFilter] = useState('uiux');
  const viewerRef = useRef(null);
  const touchStartRef = useRef(null);

  const selectedProjectId = selectedItemId;

  const uiuxCount = useMemo(
    () => uiuxProjects.filter((p) => p.category !== 'Graphics Designing').length,
    []
  );
  const graphicsCount = useMemo(
    () => uiuxProjects.filter((p) => p.category === 'Graphics Designing').length,
    []
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'graphics') {
      return uiuxProjects.filter((p) => p.category === 'Graphics Designing');
    }
    return uiuxProjects.filter((p) => p.category !== 'Graphics Designing');
  }, [activeFilter]);

  const selectedIndex = filteredProjects.findIndex((p) => p.id === selectedProjectId);
  const selectedProject = selectedIndex !== -1 ? filteredProjects[selectedIndex] : null;

  // Handle opening / closing / stepping projects via App history state
  const handleOpenProject = useCallback(
    (projectId) => {
      onSelectItem?.(projectId);
    },
    [onSelectItem]
  );

  const handleCloseViewer = useCallback(() => {
    onCloseItem?.();
  }, [onCloseItem]);

  const handlePrevProject = useCallback(() => {
    if (selectedIndex === -1) return;
    const prevIndex = (selectedIndex - 1 + filteredProjects.length) % filteredProjects.length;
    onReplaceItem?.(filteredProjects[prevIndex].id);
    if (viewerRef.current) {
      viewerRef.current.scrollTop = 0;
    }
  }, [selectedIndex, filteredProjects, onReplaceItem]);

  const handleNextProject = useCallback(() => {
    if (selectedIndex === -1) return;
    const nextIndex = (selectedIndex + 1) % filteredProjects.length;
    onReplaceItem?.(filteredProjects[nextIndex].id);
    if (viewerRef.current) {
      viewerRef.current.scrollTop = 0;
    }
  }, [selectedIndex, filteredProjects, onReplaceItem]);

  // Keyboard navigation: ESC to close, Left/Right arrows for Prev/Next
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (selectedProjectId) {
          handleCloseViewer();
        } else if (onBackToPortfolio) {
          onBackToPortfolio();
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
  }, [selectedProjectId, handleCloseViewer, handlePrevProject, handleNextProject, onBackToPortfolio]);

  // Lock body scroll when project viewer is open
  useEffect(() => {
    if (selectedProjectId) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProjectId]);

  // Scroll to top when page mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="uiux-page">
      {/* ── Top Navigation Bar ── */}
      <header className="uiux-nav-bar">
        <div className="uiux-nav-inner">
          <button
            type="button"
            className="uiux-back-button"
            onClick={onBackToPortfolio}
            aria-label="Back to Portfolio"
          >
            <span className="uiux-back-arrow" aria-hidden="true">←</span>
            <span>Portfolio</span>
          </button>

          <div className="uiux-nav-meta">
            <ThemeSwitcher variant="navbar" />
            <span className="uiux-pill">ARCHIVE</span>
            <span className="uiux-count-badge">{String(uiuxProjects.length).padStart(2, '0')} WORKS</span>
          </div>
        </div>
      </header>

      {/* ── Editorial Header ── */}
      <section className="uiux-header-section">
        <div className="uiux-header-container">
          <div className="uiux-header-top-row">
            <div>
              <div className="uiux-header-caption">SELECTED ARCHIVE</div>
              <h1 className="uiux-title">UI/UX Design</h1>
              <p className="uiux-description">
                A collection of interfaces, living design systems, and thoughtful human-centered experiences.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="uiux-filter-tabs" role="tablist" aria-label="Design categories">
              <button
                type="button"
                role="tab"
                aria-selected={activeFilter === 'uiux'}
                className={`uiux-filter-pill ${activeFilter === 'uiux' ? 'is-active' : ''}`}
                onClick={() => {
                  setActiveFilter('uiux');
                  handleCloseViewer();
                }}
              >
                UI/UX Product Designing ({String(uiuxCount).padStart(2, '0')})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeFilter === 'graphics'}
                className={`uiux-filter-pill ${activeFilter === 'graphics' ? 'is-active' : ''}`}
                onClick={() => {
                  setActiveFilter('graphics');
                  handleCloseViewer();
                }}
              >
                Graphics Designing ({String(graphicsCount).padStart(2, '0')})
              </button>
            </div>
          </div>

          {/* Prominent Behance Preview Callout on UI/UX Home */}
          <div className="uiux-behance-banner">
            <div className="uiux-behance-banner-copy">
              <span className="uiux-behance-banner-title">For better preview</span>
              <span className="uiux-behance-banner-sub">
                View full high-resolution UI/UX case studies directly on Behance
              </span>
            </div>
            <div className="uiux-behance-banner-actions">
              <a
                href="/docs/Aayush_Shrestha_UIUX_CV.pdf"
                download="AayushShrestha_UIUX_CV.pdf"
                className="uiux-cv-link"
                aria-label="Download Aayush Shrestha UI/UX CV"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>Download CV</span>
              </a>
              <a
                href="https://www.behance.net/aayushstha"
                target="_blank"
                rel="noopener noreferrer"
                className="uiux-behance-link"
                aria-label="For better preview, open Aayush Shrestha UI/UX portfolio on Behance"
              >
                <svg
                  width="15"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 7h5a2.5 2.5 0 0 1 0 5H3V7Z" />
                  <path d="M3 12h5.5a2.5 2.5 0 0 1 0 5H3v-5Z" />
                  <path d="M15 8h5" />
                  <path d="M14.5 13.5h6.5a3.25 3.25 0 1 0-.9 2.35" />
                </svg>
                <span>Behance</span>
                <span className="uiux-behance-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Gallery Grid ── */}
      <main className="uiux-gallery-section uiux-gallery-section--instagram">
        {filteredProjects.length > 0 ? (
          <div className="uiux-gallery-grid uiux-gallery-grid--instagram">
            {filteredProjects.map((project, index) => {
              const primaryImage = project.cover || project.images?.[0];
              const imgSrc = typeof primaryImage === 'string' ? primaryImage : primaryImage?.url;
              const imgAlt = (typeof primaryImage === 'object' && primaryImage?.alt) || project.title;

              return (
                <article
                  key={project.id}
                  className="uiux-project-card"
                  onClick={() => handleOpenProject(project.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleOpenProject(project.id);
                    }
                  }}
                  aria-label={`View ${project.title} project showcase`}
                >
                  {/* Artwork Container */}
                  <div className="uiux-card-media">
                    {imgSrc ? (
                      <ProjectImage
                        src={imgSrc}
                        alt={imgAlt}
                        className="uiux-card-image"
                        loading="lazy"
                        compact
                      />
                    ) : (
                      <div className="uiux-card-loading-preview">
                        <ProjectMediaPlaceholder compact />
                      </div>
                    )}
                    <div className="uiux-card-overlay">
                      <span className="uiux-view-pill">View Project</span>
                    </div>
                    {project.images?.length > 1 && (
                      <div className="uiux-multi-indicator" title={`${project.images.length} screens`}>
                        <span>{project.images.length} SCREENS</span>
                      </div>
                    )}
                  </div>

                  {/* Metadata block beneath artwork */}
                  <div className="uiux-card-meta">
                    <div className="uiux-card-meta-left">
                      <h2 className="uiux-card-title">{project.title}</h2>
                      <span className="uiux-card-category">{project.category}</span>
                    </div>
                    <div className="uiux-card-meta-right">
                      <span className="uiux-card-index">{String(index + 1).padStart(2, '0')}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="uiux-empty-category">
            <p className="uiux-empty-category-title">Graphics Designing</p>
            <p className="uiux-empty-category-sub">
              No graphics projects have been added here yet.
            </p>
          </div>
        )}
      </main>

      {/* ── Footer note ── */}
      <footer className="uiux-footer">
        <div className="uiux-footer-inner">
          <span className="uiux-footer-text">
            © {new Date().getFullYear()} Aayush • Crafted with precision & clarity
          </span>
          <button
            type="button"
            className="uiux-footer-back-link"
            onClick={onBackToPortfolio}
          >
            ← Return to main portfolio
          </button>
        </div>
      </footer>

      {/* ── Project Showcase Viewer Overlay ── */}
      {selectedProject && (
        <div
          className="uiux-viewer-backdrop"
          onClick={handleCloseViewer}
          role="dialog"
          aria-modal="true"
          aria-labelledby="viewer-project-title"
        >
          <div
            className="uiux-viewer-shell"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              const touch = e.touches[0];
              if (touch) {
                touchStartRef.current = { x: touch.clientX, y: touch.clientY };
              }
            }}
            onTouchEnd={(e) => {
              const start = touchStartRef.current;
              touchStartRef.current = null;
              const touch = e.changedTouches[0];
              if (!start || !touch) return;
              const dx = touch.clientX - start.x;
              const dy = touch.clientY - start.y;
              if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.25) {
                if (dx > 0) {
                  handleNextProject();
                } else {
                  handlePrevProject();
                }
              }
            }}
            ref={viewerRef}
          >
            {/* Viewer Top Bar */}
            <div className="uiux-viewer-topbar">
              <button
                type="button"
                className="uiux-viewer-return-btn"
                onClick={handleCloseViewer}
                aria-label="Return to UI/UX gallery"
              >
                <span aria-hidden="true">←</span>
                <span>UI/UX</span>
              </button>

              <div className="uiux-viewer-index">
                <span>{String(selectedIndex + 1).padStart(2, '0')}</span>
                <span className="uiux-index-separator">/</span>
                <span>{String(filteredProjects.length).padStart(2, '0')}</span>
              </div>

              <button
                type="button"
                className="uiux-viewer-close-btn"
                onClick={handleCloseViewer}
                aria-label="Close project showcase (ESC)"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Viewer Content Layout: 35% Information / 65% Artwork */}
            <div className="uiux-viewer-content">
              {/* Left Column: Project Information (35%) */}
              <aside className="uiux-viewer-sidebar">
                <div className="uiux-sidebar-sticky">
                  <div className="uiux-viewer-header">
                    <span className="uiux-sidebar-category">{selectedProject.category}</span>
                    <h2 id="viewer-project-title" className="uiux-sidebar-title">
                      {selectedProject.title}
                    </h2>
                    {selectedProject.subCategory && (
                      <p className="uiux-sidebar-subtitle">{selectedProject.subCategory}</p>
                    )}
                  </div>

                  {/* Project Specifications */}
                  <div className="uiux-specs-grid">
                    <div className="uiux-spec-item">
                      <span className="uiux-spec-label">Role</span>
                      <span className="uiux-spec-value">{selectedProject.role}</span>
                    </div>
                    <div className="uiux-spec-item">
                      <span className="uiux-spec-label">Tools</span>
                      <span className="uiux-spec-value">{selectedProject.tools}</span>
                    </div>
                    <div className="uiux-spec-item">
                      <span className="uiux-spec-label">{selectedProject.duration ? 'Duration' : 'Year'}</span>
                      <span className="uiux-spec-value">{selectedProject.duration || selectedProject.year}</span>
                    </div>
                    <div className="uiux-spec-item">
                      <span className="uiux-spec-label">{selectedProject.projectType ? 'Project Type' : 'Platform'}</span>
                      <span className="uiux-spec-value">
                        {selectedProject.projectType || (selectedProject.subCategory ? selectedProject.subCategory.split('•')[0] : 'Digital Product')}
                      </span>
                    </div>
                  </div>

                  {/* Overview note */}
                  <div className="uiux-sidebar-overview">
                    <span className="uiux-spec-label">Project Overview</span>
                    <p className="uiux-overview-text">{selectedProject.description}</p>
                  </div>

                  {/* External Design Links */}
                  <div className="uiux-sidebar-behance">
                    <span className="uiux-behance-note">For better preview</span>
                    <div className="uiux-viewer-bar-actions">
                      {selectedProject.figmaUrl && (
                        <a
                          href={selectedProject.figmaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="uiux-cv-link"
                          aria-label={`Open ${selectedProject.title} design in Figma`}
                        >
                          <span>View in Figma</span>
                          <span className="uiux-behance-arrow" aria-hidden="true">↗</span>
                        </a>
                      )}
                      <a
                        href="https://www.behance.net/aayushstha"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="uiux-behance-link"
                      >
                        <span>View on Behance</span>
                        <span className="uiux-behance-arrow" aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>

                  {/* Understated Project Navigation */}
                  <div className="uiux-sidebar-nav">
                    <button
                      type="button"
                      className="uiux-nav-step-btn"
                      onClick={handlePrevProject}
                      aria-label="Previous project"
                    >
                      <span aria-hidden="true">←</span>
                      <span>Previous</span>
                    </button>
                    <span className="uiux-nav-counter">
                      {String(selectedIndex + 1).padStart(2, '0')} / {String(filteredProjects.length).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      className="uiux-nav-step-btn"
                      onClick={handleNextProject}
                      aria-label="Next project"
                    >
                      <span>Next</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </aside>

              {/* Right Column: Artwork & Case Study Breakdown (65%) */}
              <div className="uiux-viewer-gallery">
                <div className="uiux-viewer-behance-bar">
                  <span className="uiux-behance-note">For better preview</span>
                  <div className="uiux-viewer-bar-actions">
                    {selectedProject.figmaUrl && (
                      <a
                        href={selectedProject.figmaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="uiux-cv-link"
                        aria-label={`Open ${selectedProject.title} design in Figma`}
                      >
                        <span>Open in Figma</span>
                        <span className="uiux-behance-arrow" aria-hidden="true">↗</span>
                      </a>
                    )}
                    <a
                      href="https://www.behance.net/aayushstha"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="uiux-behance-link"
                    >
                      <span>Behance</span>
                      <span className="uiux-behance-arrow" aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>

                <div className="uiux-gallery-stack">
                  {selectedProject.highlights?.length > 0 && (
                    <div className="uiux-detail-sheet">
                      <div className="uiux-detail-section">
                        <h3 className="uiux-detail-heading">
                          {selectedProject.highlightsTitle || 'Contributions'}
                        </h3>
                        <ul className="uiux-detail-list">
                          {selectedProject.highlights.map((item, idx) => (
                            <li key={idx} className="uiux-detail-list-item">{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {selectedProject.images?.map((img, idx) => (
                    <figure key={idx} className="uiux-artboard-frame">
                      <div className="uiux-artboard-canvas">
                        <ProjectImage
                          src={img.url}
                          alt={img.alt || `${selectedProject.title} screen ${idx + 1}`}
                          className="uiux-artboard-image"
                          loading="eager"
                        />
                      </div>
                      {img.caption && (
                        <figcaption className="uiux-artboard-caption">
                          <span className="uiux-caption-index">{String(idx + 1).padStart(2, '0')}</span>
                          <span className="uiux-caption-text">{img.caption}</span>
                        </figcaption>
                      )}
                    </figure>
                  ))}

                  {!selectedProject.images?.length && (
                    <figure className="uiux-artboard-frame">
                      <div className="uiux-artboard-canvas uiux-artboard-loading-preview">
                        <ProjectMediaPlaceholder key={selectedProject.id} />
                      </div>
                    </figure>
                  )}
                </div>

                {/* Bottom navigation within gallery for mobile/deep scroll */}
                <div className="uiux-gallery-bottom-nav">
                  <button
                    type="button"
                    className="uiux-bottom-nav-link"
                    onClick={handlePrevProject}
                  >
                    ← Previous Project
                  </button>
                  <button
                    type="button"
                    className="uiux-bottom-nav-link"
                    onClick={handleNextProject}
                  >
                    Next Project →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
