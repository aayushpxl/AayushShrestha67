import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  FileText,
  Gauge,
  GraduationCap,
  Image as ImageIcon,
  ImageOff,
  Layers,
  Loader2,
  Lock,
  RefreshCw,
  Server,
  Shield,
  SlidersHorizontal,
  Smartphone,
  UploadCloud,
  Utensils,
  Video,
  X,
  CheckCircle2,
} from 'lucide-react';
import './WebProjectDetailOverlay.css';

function GitHubMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.64 3.01 8.57 7.18 9.96.52.1.71-.23.71-.5v-1.76c-2.92.63-3.54-1.41-3.54-1.41-.48-1.21-1.17-1.53-1.17-1.53-.96-.65.07-.64.07-.64 1.06.08 1.62 1.09 1.62 1.09.94 1.61 2.47 1.15 3.07.88.09-.68.37-1.15.67-1.41-2.33-.27-4.78-1.17-4.78-5.19 0-1.15.41-2.09 1.08-2.82-.11-.27-.47-1.34.1-2.79 0 0 .88-.28 2.89 1.08a10.03 10.03 0 0 1 5.26 0c2.01-1.36 2.89-1.08 2.89-1.08.57 1.45.21 2.52.1 2.79.67.73 1.08 1.67 1.08 2.82 0 4.03-2.45 4.92-4.79 5.18.38.33.71.97.71 1.95v2.89c0 .28.19.61.72.5A10.51 10.51 0 0 0 22.5 12c0-5.8-4.7-10.5-10.5-10.5Z" />
    </svg>
  );
}

const FEATURE_ICON_MAP = {
  shield: Shield,
  lock: Lock,
  upload: UploadCloud,
  log: FileText,
  sliders: SlidersHorizontal,
  refresh: RefreshCw,
  utensils: Utensils,
  code: Code2,
  server: Server,
  database: Database,
  smartphone: Smartphone,
  layers: Layers,
  check: CheckCircle2,
  cpu: Cpu,
  gauge: Gauge,
  video: Video,
};

function resolveFeatureIcon(iconKey, text = '') {
  if (iconKey && FEATURE_ICON_MAP[iconKey]) {
    return FEATURE_ICON_MAP[iconKey];
  }
  const lower = text.toLowerCase();
  if (/password|security|auth|brute|shield|captcha/.test(lower)) return Shield;
  if (/session|cookie|lock|rbac|role|token/.test(lower)) return Lock;
  if (/upload|file|image/.test(lower)) return UploadCloud;
  if (/audit|log|history|report/.test(lower)) return FileText;
  if (/serving|scale|quantity|calculat/.test(lower)) return SlidersHorizontal;
  if (/substitut|alternative/.test(lower)) return RefreshCw;
  if (/recipe|cook|kitchen/.test(lower)) return Utensils;
  if (/database|mongo|schema/.test(lower)) return Database;
  if (/mobile|flutter/.test(lower)) return Smartphone;
  if (/api|backend|rest|server/.test(lower)) return Server;
  if (/camera|video|stream|vision|webcam|clip/.test(lower)) return Video;
  if (/dashboard|speed|telemetry|gear|sensor|fps/.test(lower)) return Gauge;
  if (/raspberry|hardware|embedded|iot|ai|neural|tensorflow|lstm|mediapipe|model/.test(lower)) return Cpu;
  if (/frontend|web|flow|crud/.test(lower)) return Code2;
  return CheckCircle2;
}

function parseTools(tools) {
  if (Array.isArray(tools)) return tools.filter(Boolean);
  if (typeof tools === 'string') {
    return tools
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function parseFeatureEntry(item) {
  if (item && typeof item === 'object') {
    return {
      title: item.title || '',
      description: item.description || item.summary || '',
      icon: item.icon || null,
    };
  }
  if (typeof item === 'string') {
    const colonIdx = item.indexOf(': ');
    if (colonIdx > 0 && colonIdx <= 48 && !item.slice(0, colonIdx).includes('http')) {
      const rawDesc = item.slice(colonIdx + 2).trim();
      const formattedDesc = rawDesc
        ? rawDesc.charAt(0).toUpperCase() + rawDesc.slice(1)
        : '';
      return {
        title: item.slice(0, colonIdx).trim(),
        description: formattedDesc,
        icon: null,
      };
    }
    return {
      title: '',
      description: item,
      icon: null,
    };
  }
  return { title: '', description: '', icon: null };
}

function extractProjectViewModel(project) {
  const sections = project.sections || [];

  const featureSection = sections.find((s) =>
    /feature|contribution|how it works|what was used|functionality/i.test(s.heading)
  );
  const learningSection = sections.find(
    (s) =>
      s !== featureSection &&
      /learning|focus|stack|testing|verification|outcome|impact|direction/i.test(s.heading)
  );
  const fallbackSecondarySection =
    learningSection || sections.find((s) => s !== featureSection) || null;

  const features =
    project.features?.length > 0
      ? project.features.map(parseFeatureEntry)
      : (featureSection?.items || []).map(parseFeatureEntry);

  const featuresHeading =
    project.featuresHeading || featureSection?.heading || 'Key Features';

  const learnings =
    project.learnings?.length > 0
      ? project.learnings
      : fallbackSecondarySection?.items || [];

  const learningsHeading =
    project.learningsHeading || fallbackSecondarySection?.heading || 'Key Learnings';

  const overviewParagraphs = Array.isArray(project.overview)
    ? project.overview
    : [project.overview || project.description].filter(Boolean);

  const toolsList = parseTools(project.tools);

  const images = (project.images || [])
    .map((img) => {
      if (typeof img === 'string') return { url: img, alt: project.title, caption: '' };
      if (img?.url) return { url: img.url, alt: img.alt || project.title, caption: img.caption || '' };
      return null;
    })
    .filter(Boolean);

  return {
    eyebrow: project.eyebrow || project.category,
    tagline: project.tagline || project.subCategory || '',
    overviewParagraphs,
    features,
    featuresHeading,
    toolsList,
    learnings,
    learningsHeading,
    images,
  };
}

function ProjectPreviewMedia({ images }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mediaStatus, setMediaStatus] = useState({ src: '', status: 'idle' });

  const safeIndex = images.length > 0 ? Math.min(activeIndex, images.length - 1) : 0;
  const currentImage = images[safeIndex] || null;
  const currentSrc = currentImage?.url || '';

  const effectiveStatus = !currentSrc
    ? 'empty'
    : mediaStatus.src === currentSrc
      ? mediaStatus.status
      : 'loading';

  if (!currentImage || effectiveStatus === 'empty') {
    return (
      <div className="web-overlay-media-frame web-overlay-media-frame--empty">
        <div className="web-overlay-media-state" role="status" aria-label="No project preview image available yet">
          <div className="web-overlay-media-icon-wrap">
            <ImageIcon size={22} strokeWidth={1.5} />
          </div>
          <p className="web-overlay-media-state-title">Preview Image Coming Soon</p>
          <p className="web-overlay-media-state-sub">
            Add project screenshots to display them here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="web-overlay-media-wrap">
      <div className="web-overlay-media-frame">
        {effectiveStatus === 'loading' && (
          <div className="web-overlay-media-state web-overlay-media-state--overlay" role="status" aria-label="Loading preview image">
            <div className="web-overlay-media-icon-wrap">
              <Loader2 size={20} strokeWidth={1.75} className="web-overlay-spinner" />
            </div>
            <p className="web-overlay-media-state-sub">Loading preview…</p>
          </div>
        )}

        {effectiveStatus === 'error' ? (
          <div className="web-overlay-media-state" role="status" aria-label="Preview image failed to load">
            <div className="web-overlay-media-icon-wrap">
              <ImageOff size={22} strokeWidth={1.5} />
            </div>
            <p className="web-overlay-media-state-title">Preview Unavailable</p>
            <p className="web-overlay-media-state-sub">
              The screenshot could not be loaded.
            </p>
          </div>
        ) : (
          <img
            key={currentSrc}
            src={currentSrc}
            alt={currentImage.alt}
            className={`web-overlay-media-img${effectiveStatus === 'loaded' ? ' is-loaded' : ''}`}
            onLoad={() => setMediaStatus({ src: currentSrc, status: 'loaded' })}
            onError={() => setMediaStatus({ src: currentSrc, status: 'error' })}
          />
        )}
      </div>

      {images.length > 1 && (
        <div className="web-overlay-media-controls">
          <span className="web-overlay-media-caption">
            {currentImage.caption || `Preview ${safeIndex + 1}`}
          </span>
          <div className="web-overlay-media-pager">
            <button
              type="button"
              className="web-overlay-media-btn"
              onClick={() => setActiveIndex((prev) => (prev - 1 + images.length) % images.length)}
              aria-label="Previous screenshot"
            >
              <ChevronLeft size={15} strokeWidth={1.75} />
            </button>
            <span className="web-overlay-media-count">
              {String(safeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              className="web-overlay-media-btn"
              onClick={() => setActiveIndex((prev) => (prev + 1) % images.length)}
              aria-label="Next screenshot"
            >
              <ChevronRight size={15} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function WebProjectDetailOverlay({
  project,
  categoryTitle,
  currentIndex,
  totalCount,
  prevProject,
  nextProject,
  onPrev,
  onNext,
  onClose,
}) {
  const shellRef = useRef(null);

  useEffect(() => {
    if (shellRef.current) {
      shellRef.current.scrollTop = 0;
    }
  }, [project?.id]);

  if (!project) return null;

  const vm = extractProjectViewModel(project);

  const metadataItems = [
    project.projectType
      ? { id: 'type', icon: GraduationCap, label: project.projectType }
      : null,
    project.role
      ? { id: 'role', icon: Code2, label: project.role }
      : null,
    project.metaCategory || project.category
      ? { id: 'cat', icon: Shield, label: project.metaCategory || project.category }
      : null,
  ].filter(Boolean);

  const showPrevNext = totalCount > 1;
  const hasSecondaryColumn = vm.toolsList.length > 0 || vm.learnings.length > 0;

  return (
    <div
      className="web-overlay-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="web-overlay-title"
    >
      <div
        className="web-overlay-shell"
        onClick={(e) => e.stopPropagation()}
        ref={shellRef}
      >
        <header className="web-overlay-topbar">
          <div className="web-overlay-topbar-inner">
            <button
              type="button"
              className="web-overlay-back-btn"
              onClick={onClose}
              aria-label={`Back to ${categoryTitle}`}
            >
              <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Back to {categoryTitle}</span>
            </button>

            <div className="web-overlay-pagination" aria-label="Project position">
              <span className="web-overlay-page-current">
                {String(currentIndex + 1).padStart(2, '0')}
              </span>
              <span className="web-overlay-page-sep">/</span>
              <span className="web-overlay-page-total">
                {String(totalCount).padStart(2, '0')}
              </span>
            </div>

            <button
              type="button"
              className="web-overlay-close-btn"
              onClick={onClose}
              aria-label="Close project detail overlay (ESC)"
            >
              <X size={20} strokeWidth={1.75} />
            </button>
          </div>
        </header>

        <main className="web-overlay-container">
          <section className="web-overlay-hero">
            <div className="web-overlay-hero-copy">
              {vm.eyebrow && (
                <span className="web-overlay-eyebrow">{vm.eyebrow}</span>
              )}
              <h1 id="web-overlay-title" className="web-overlay-title">
                {project.title}
              </h1>
              {vm.tagline && (
                <p className="web-overlay-tagline">{vm.tagline}</p>
              )}

              {metadataItems.length > 0 && (
                <div className="web-overlay-meta-row" aria-label="Project metadata">
                  {metadataItems.map((item, idx) => {
                    const MetaIcon = item.icon;
                    return (
                      <div key={item.id} className="web-overlay-meta-group">
                        {idx > 0 && (
                          <span className="web-overlay-meta-divider" aria-hidden="true" />
                        )}
                        <span className="web-overlay-meta-item">
                          <MetaIcon size={15} strokeWidth={1.6} aria-hidden="true" />
                          <span>{item.label}</span>
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="web-overlay-hero-media">
              <ProjectPreviewMedia key={project.id} images={vm.images} />
            </div>
          </section>

          <section className={`web-overlay-body${hasSecondaryColumn ? '' : ' web-overlay-body--single'}`}>
            <div className="web-overlay-col-left">
              {vm.overviewParagraphs.length > 0 && (
                <div className="web-overlay-block">
                  <h2 className="web-overlay-section-heading">Overview</h2>
                  <div className="web-overlay-prose">
                    {vm.overviewParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              )}

              {vm.features.length > 0 && (
                <div className="web-overlay-block">
                  <h2 className="web-overlay-section-heading">{vm.featuresHeading}</h2>
                  <div className="web-overlay-features-grid">
                    {vm.features.map((feature, idx) => {
                      const FeatureIcon = resolveFeatureIcon(
                        feature.icon,
                        `${feature.title} ${feature.description}`
                      );
                      return (
                        <div key={idx} className="web-overlay-feature-item">
                          <div className="web-overlay-feature-icon" aria-hidden="true">
                            <FeatureIcon size={17} strokeWidth={1.65} />
                          </div>
                          <div className="web-overlay-feature-content">
                            {feature.title && (
                              <h3 className="web-overlay-feature-title">{feature.title}</h3>
                            )}
                            <p className="web-overlay-feature-desc">{feature.description}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {hasSecondaryColumn && (
              <div className="web-overlay-col-right">
                {vm.toolsList.length > 0 && (
                  <div className="web-overlay-block">
                    <h2 className="web-overlay-section-heading">Tools &amp; Technologies</h2>
                    <div className="web-overlay-tools-list">
                      {vm.toolsList.map((tool) => (
                        <span key={tool} className="web-overlay-tool-pill">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {vm.learnings.length > 0 && (
                  <div className="web-overlay-block">
                    <h2 className="web-overlay-section-heading">{vm.learningsHeading}</h2>
                    <ul className="web-overlay-learnings-list">
                      {vm.learnings.map((item, idx) => (
                        <li key={idx} className="web-overlay-learning-item">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </section>

          <footer className="web-overlay-footer">
            <div className="web-overlay-footer-actions">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="web-overlay-github-btn"
                >
                  <GitHubMark />
                  <span>{project.backendRepoUrl ? 'Frontend on GitHub' : 'View Source on GitHub'}</span>
                  <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}
              {project.backendRepoUrl && (
                <a
                  href={project.backendRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="web-overlay-secondary-btn"
                >
                  <GitHubMark />
                  <span>Backend on GitHub</span>
                  <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="web-overlay-secondary-btn"
                >
                  <span>Live Preview</span>
                  <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="web-overlay-secondary-btn"
                >
                  <span>Watch Demo</span>
                  <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}
              {project.figmaUrl && (
                <a
                  href={project.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="web-overlay-secondary-btn"
                >
                  <span>Figma Prototype</span>
                  <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}
              {project.documentUrl && (
                <a
                  href={project.documentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={project.documentFileName || undefined}
                  className="web-overlay-github-btn"
                >
                  <FileText size={15} strokeWidth={1.75} aria-hidden="true" />
                  <span>Read Full Report (PDF)</span>
                  <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}
            </div>

            {showPrevNext && (
              <nav className="web-overlay-footer-nav" aria-label="Adjacent project navigation">
                <button
                  type="button"
                  className="web-overlay-step-btn web-overlay-step-btn--prev"
                  onClick={onPrev}
                >
                  <ChevronLeft size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span className="web-overlay-step-copy">
                    <span className="web-overlay-step-label">Previous Project</span>
                    <span className="web-overlay-step-title">{prevProject?.title || 'Previous'}</span>
                  </span>
                </button>

                <span className="web-overlay-step-divider" aria-hidden="true" />

                <button
                  type="button"
                  className="web-overlay-step-btn web-overlay-step-btn--next"
                  onClick={onNext}
                >
                  <span className="web-overlay-step-copy">
                    <span className="web-overlay-step-label">Next Project</span>
                    <span className="web-overlay-step-title">{nextProject?.title || 'Next'}</span>
                  </span>
                  <ChevronRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </button>
              </nav>
            )}
          </footer>
        </main>
      </div>
    </div>
  );
}
