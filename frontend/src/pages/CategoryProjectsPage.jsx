import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { CATEGORY_PAGE_DATA } from '../data/categoryProjects';
import WebProjectDetailOverlay from '../components/WebProjectDetailOverlay/WebProjectDetailOverlay';
import ProjectMediaPlaceholder from '../components/ProjectMediaPlaceholder/ProjectMediaPlaceholder';
import ProjectImage from '../components/ProjectMediaPlaceholder/ProjectImage';
import ThemeSwitcher from '../components/ThemeSwitcher/ThemeSwitcher';
import './UIUXPage.css';

function parseDetailItem(item) {
  if (item && typeof item === 'object') {
    return {
      title: item.title || null,
      summary: item.summary || '',
    };
  }
  if (typeof item === 'string') {
    const colonIdx = item.indexOf(': ');
    if (colonIdx > 0 && colonIdx <= 52 && !item.slice(0, colonIdx).includes('http')) {
      return {
        title: item.slice(0, colonIdx).trim(),
        summary: item.slice(colonIdx + 2).trim(),
      };
    }
    return { title: null, summary: item };
  }
  return { title: null, summary: '' };
}

export default function CategoryProjectsPage({
  categoryId,
  selectedItemId = null,
  onSelectItem,
  onReplaceItem,
  onCloseItem,
  onBackToPortfolio,
}) {
  const categoryData = CATEGORY_PAGE_DATA[categoryId] || CATEGORY_PAGE_DATA.web;
  const [activeFilter, setActiveFilter] = useState('All');
  const viewerRef = useRef(null);

  const selectedProjectId = selectedItemId;
  const projects = categoryData.projects;
  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((p) => p.tags?.includes(activeFilter) || p.category === activeFilter);
  }, [activeFilter, projects]);

  const selectedIndex = filteredProjects.findIndex((p) => p.id === selectedProjectId);
  const selectedProject = selectedIndex !== -1 ? filteredProjects[selectedIndex] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [categoryId]);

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

  return (
    <div className="uiux-page">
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
            <span className="uiux-pill">{categoryData.number}</span>
            <span className="uiux-count-badge">
              {String(filteredProjects.length).padStart(2, '0')} WORKS
            </span>
          </div>
        </div>
      </header>

      <section className="uiux-header-section">
        <div className="uiux-header-container">
          <div className="uiux-header-top-row">
            <div>
              <div className="uiux-header-caption">{categoryData.caption}</div>
              <h1 className="uiux-title">{categoryData.title}</h1>
              <p className="uiux-description">{categoryData.description}</p>
            </div>

            <div className="uiux-filter-tabs">
              <button
                type="button"
                className={`uiux-filter-pill ${activeFilter === 'All' ? 'is-active' : ''}`}
                onClick={() => setActiveFilter('All')}
              >
                All ({String(projects.length).padStart(2, '0')})
              </button>
              {categoryData.subcategories.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  className={`uiux-filter-pill ${activeFilter === sub ? 'is-active' : ''}`}
                  onClick={() => setActiveFilter(sub)}
                >
                  {sub}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <main className="uiux-gallery-section">
        <div className="uiux-gallery-grid">
          {filteredProjects.map((project, index) => {
            const primaryImage = project.images?.[0];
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
                <div className="uiux-card-media">
                  {imgSrc ? (
                    <ProjectImage
                      src={imgSrc}
                      alt={imgAlt}
                      className="uiux-card-image"
                      loading={index < 6 ? 'eager' : 'lazy'}
                      fetchPriority={index < 4 ? 'high' : undefined}
                      compact
                    />
                  ) : (
                    <div className="uiux-card-loading-preview">
                      <ProjectMediaPlaceholder compact />
                    </div>
                  )}
                  <div className="uiux-card-overlay">
                    <span className="uiux-view-pill">
                      {project.video ? 'Watch & Inspect' : 'View Project'}
                    </span>
                  </div>
                  {(project.images?.length > 1 || project.video) && (
                    <div className="uiux-multi-indicator">
                      <span>{project.video ? 'VIDEO + STILLS' : `${project.images.length} FRAMES`}</span>
                    </div>
                  )}
                </div>

                <div className="uiux-card-meta">
                  <div className="uiux-card-meta-left">
                    <h2 className="uiux-card-title">{project.title}</h2>
                    <span className="uiux-card-category">
                      {project.projectType ? `${project.projectType} · ${project.category}` : project.category}
                    </span>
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

      <footer className="uiux-footer">
        <div className="uiux-footer-inner">
          <span className="uiux-footer-text">
            © {new Date().getFullYear()} Aayush Shrestha • Crafted with precision &amp; clarity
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

      {selectedProject && (categoryId === 'web' || categoryId === 'ai') && (
        <WebProjectDetailOverlay
          project={selectedProject}
          categoryTitle={categoryData.title}
          currentIndex={selectedIndex}
          totalCount={filteredProjects.length}
          prevProject={
            filteredProjects[
              (selectedIndex - 1 + filteredProjects.length) % filteredProjects.length
            ]
          }
          nextProject={
            filteredProjects[(selectedIndex + 1) % filteredProjects.length]
          }
          onPrev={handlePrevProject}
          onNext={handleNextProject}
          onClose={handleCloseViewer}
        />
      )}

      {selectedProject && categoryId !== 'web' && categoryId !== 'ai' && (
        <div
          className="uiux-viewer-backdrop"
          onClick={handleCloseViewer}
          role="dialog"
          aria-modal="true"
          aria-labelledby="category-viewer-title"
        >
          <div
            className="uiux-viewer-shell"
            onClick={(e) => e.stopPropagation()}
            ref={viewerRef}
          >
            <div className="uiux-viewer-topbar">
              <button
                type="button"
                className="uiux-viewer-return-btn"
                onClick={handleCloseViewer}
                aria-label={`Return to ${categoryData.title}`}
              >
                <span aria-hidden="true">←</span>
                <span>{categoryData.title}</span>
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

            <div
              className={`uiux-viewer-content${
                !selectedProject.images?.length && !selectedProject.video
                  ? ' uiux-viewer-content--editorial'
                  : ''
              }`}
            >
              <aside className="uiux-viewer-sidebar">
                <div className="uiux-sidebar-sticky">
                  <div className="uiux-viewer-header">
                    <span className="uiux-sidebar-category">{selectedProject.category}</span>
                    <h2 id="category-viewer-title" className="uiux-sidebar-title">
                      {selectedProject.title}
                    </h2>
                    {selectedProject.subCategory && (
                      <p className="uiux-sidebar-subtitle">{selectedProject.subCategory}</p>
                    )}
                  </div>

                  <div className="uiux-specs-grid">
                    <div className="uiux-spec-item">
                      <span className="uiux-spec-label">Project Type</span>
                      <span className="uiux-spec-value">{selectedProject.projectType || selectedProject.category}</span>
                    </div>
                    <div className="uiux-spec-item">
                      <span className="uiux-spec-label">Role</span>
                      <span className="uiux-spec-value">{selectedProject.role}</span>
                    </div>
                    <div className="uiux-spec-item uiux-spec-item--full">
                      <span className="uiux-spec-label">Duration</span>
                      <span className="uiux-spec-value">{selectedProject.duration || selectedProject.year}</span>
                    </div>
                    <div className="uiux-spec-item uiux-spec-item--full">
                      <span className="uiux-spec-label">Technologies</span>
                      <span className="uiux-spec-value">{selectedProject.tools}</span>
                    </div>
                  </div>

                  <div className="uiux-sidebar-overview">
                    <span className="uiux-spec-label">Project Overview</span>
                    <p className="uiux-overview-text">{selectedProject.description}</p>
                  </div>

                  {(selectedProject.documentUrl || selectedProject.repoUrl) && (
                    <div className="uiux-doc-actions">
                      {selectedProject.repoUrl && (
                        <a
                          href={selectedProject.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="uiux-doc-btn uiux-doc-btn--primary"
                        >
                          <span>View Source on GitHub</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      )}
                      {selectedProject.documentUrl && (
                        <>
                          <a
                            href={selectedProject.documentUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="uiux-doc-btn uiux-doc-btn--primary"
                          >
                            <span>Read Full Document</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                          <a
                            href={selectedProject.documentUrl}
                            download={selectedProject.documentFileName || 'project-report.pdf'}
                            className="uiux-doc-btn uiux-doc-btn--secondary"
                          >
                            <span>Download PDF</span>
                            <span aria-hidden="true">↓</span>
                          </a>
                        </>
                      )}
                    </div>
                  )}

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

              <div className="uiux-viewer-gallery">
                <div className="uiux-gallery-stack">
                  {selectedProject.video && (
                    <figure className="uiux-artboard-frame">
                      <div className="uiux-artboard-canvas">
                        <video
                          src={selectedProject.video}
                          controls
                          autoPlay
                          playsInline
                          loop
                          style={{ width: '100%', display: 'block' }}
                        />
                      </div>
                      <figcaption className="uiux-artboard-caption">
                        <span className="uiux-caption-index">01</span>
                        <span className="uiux-caption-text">Featured Video Reel</span>
                      </figcaption>
                    </figure>
                  )}

                  {selectedProject.images?.map((img, idx) => (
                    <figure key={idx} className="uiux-artboard-frame">
                      <div className="uiux-artboard-canvas">
                        <ProjectImage
                          src={img.url}
                          alt={img.alt}
                          className="uiux-artboard-image"
                          loading={idx === 0 ? 'eager' : 'lazy'}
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

                  {!selectedProject.images?.length && !selectedProject.video && (
                    <figure className="uiux-artboard-frame">
                      <div className="uiux-artboard-canvas uiux-artboard-loading-preview">
                        <ProjectMediaPlaceholder key={selectedProject.id} />
                      </div>
                    </figure>
                  )}

                  {selectedProject.sections?.length > 0 && (
                    <div className="uiux-detail-sheet">
                      {selectedProject.sections.map((section) => (
                        <section key={section.heading} className="uiux-detail-section">
                          <h3 className="uiux-detail-heading">{section.heading}</h3>
                          <ul className="uiux-detail-list">
                            {section.items.map((item, idx) => {
                              const parsed = parseDetailItem(item);
                              return (
                                <li key={idx} className="uiux-detail-list-item">
                                  {parsed.title && (
                                    <strong className="uiux-detail-item-title">{parsed.title}: </strong>
                                  )}
                                  <span>{parsed.summary}</span>
                                </li>
                              );
                            })}
                          </ul>
                        </section>
                      ))}
                    </div>
                  )}
                </div>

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
