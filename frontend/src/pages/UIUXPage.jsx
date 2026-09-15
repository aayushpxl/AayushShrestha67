import { useState, useEffect, useCallback, useRef } from 'react';
import { uiuxProjects } from '../data/uiuxProjects';
import './UIUXPage.css';

export default function UIUXPage({ onBackToPortfolio }) {
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const viewerRef = useRef(null);

  const selectedIndex = uiuxProjects.findIndex((p) => p.id === selectedProjectId);
  const selectedProject = selectedIndex !== -1 ? uiuxProjects[selectedIndex] : null;

  // Handle closing viewer
  const handleCloseViewer = useCallback(() => {
    setSelectedProjectId(null);
  }, []);

  // Handle previous project
  const handlePrevProject = useCallback(() => {
    if (selectedIndex === -1) return;
    const prevIndex = (selectedIndex - 1 + uiuxProjects.length) % uiuxProjects.length;
    setSelectedProjectId(uiuxProjects[prevIndex].id);
    if (viewerRef.current) {
      viewerRef.current.scrollTop = 0;
    }
  }, [selectedIndex]);

  // Handle next project
  const handleNextProject = useCallback(() => {
    if (selectedIndex === -1) return;
    const nextIndex = (selectedIndex + 1) % uiuxProjects.length;
    setSelectedProjectId(uiuxProjects[nextIndex].id);
    if (viewerRef.current) {
      viewerRef.current.scrollTop = 0;
    }
  }, [selectedIndex]);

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
            <span className="uiux-pill">ARCHIVE</span>
            <span className="uiux-count-badge">{String(uiuxProjects.length).padStart(2, '0')} WORKS</span>
          </div>
        </div>
      </header>

      {/* ── Editorial Header ── */}
      <section className="uiux-header-section">
        <div className="uiux-header-container">
          <div className="uiux-header-caption">SELECTED ARCHIVE</div>
          <h1 className="uiux-title">UI/UX</h1>
          <p className="uiux-description">
            A collection of interfaces, digital products and visual systems I've designed.
          </p>
        </div>
      </section>

      {/* ── Gallery Grid ── */}
      <main className="uiux-gallery-section">
        <div className="uiux-gallery-grid">
          {uiuxProjects.map((project, index) => {
            const primaryImage = project.cover || project.images[0];
            const imgSrc = typeof primaryImage === 'string' ? primaryImage : primaryImage?.url;
            const imgAlt = (typeof primaryImage === 'object' && primaryImage?.alt) || project.title;

            return (
              <article
                key={project.id}
                className="uiux-project-card"
                onClick={() => setSelectedProjectId(project.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProjectId(project.id);
                  }
                }}
                aria-label={`View ${project.title} project showcase`}
              >
                {/* Artwork Container */}
                <div className="uiux-card-media">
                  <img
                    src={imgSrc}
                    alt={imgAlt}
                    className="uiux-card-image"
                    loading="lazy"
                  />
                  <div className="uiux-card-overlay">
                    <span className="uiux-view-pill">View Project</span>
                  </div>
                  {project.images.length > 1 && (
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
                <span>{String(uiuxProjects.length).padStart(2, '0')}</span>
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
                      <span className="uiux-spec-label">Year</span>
                      <span className="uiux-spec-value">{selectedProject.year}</span>
                    </div>
                    <div className="uiux-spec-item">
                      <span className="uiux-spec-label">Platform</span>
                      <span className="uiux-spec-value">{selectedProject.subCategory ? selectedProject.subCategory.split('•')[0] : 'Digital Product'}</span>
                    </div>
                  </div>

                  {/* Overview note */}
                  <div className="uiux-sidebar-overview">
                    <span className="uiux-spec-label">Project Overview</span>
                    <p className="uiux-overview-text">{selectedProject.description}</p>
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
                      {String(selectedIndex + 1).padStart(2, '0')} / {String(uiuxProjects.length).padStart(2, '0')}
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

              {/* Right Column: Artwork Presentation (65%) */}
              <div className="uiux-viewer-gallery">
                <div className="uiux-gallery-stack">
                  {selectedProject.images.map((img, idx) => (
                    <figure key={idx} className="uiux-artboard-frame">
                      <div className="uiux-artboard-canvas">
                        <img
                          src={img.url}
                          alt={img.alt || `${selectedProject.title} screen ${idx + 1}`}
                          className="uiux-artboard-image"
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
