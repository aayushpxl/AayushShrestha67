import React, { useCallback, useEffect, useState } from 'react';
import {
  CONTENT_CREATION_VIDEOS,
  INSTAGRAM_PROFILE,
} from '../data/contentCreation';
import './ContentCreationPage.css';

function InstagramIcon({ size = 15 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function ContentCreationPage({ onBackToPortfolio }) {
  const videos = CONTENT_CREATION_VIDEOS;
  const [selectedIndex, setSelectedIndex] = useState(null);
  const activeVideo = selectedIndex !== null ? videos[selectedIndex] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const handlePrevVideo = useCallback(() => {
    if (videos.length === 0) return;
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev - 1 + videos.length) % videos.length
    );
  }, [videos.length]);

  const handleNextVideo = useCallback(() => {
    if (videos.length === 0) return;
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev + 1) % videos.length
    );
  }, [videos.length]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (selectedIndex !== null) {
          handleCloseModal();
        } else if (onBackToPortfolio) {
          onBackToPortfolio();
        }
      } else if (selectedIndex !== null) {
        if (e.key === 'ArrowLeft') {
          handlePrevVideo();
        } else if (e.key === 'ArrowRight') {
          handleNextVideo();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, handleCloseModal, handlePrevVideo, handleNextVideo, onBackToPortfolio]);

  useEffect(() => {
    document.body.style.overflow = selectedIndex !== null ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedIndex]);

  const handlePreviewStart = (e) => {
    const vid = e.currentTarget.querySelector('video');
    if (vid) {
      vid.play().catch(() => {});
    }
  };

  const handlePreviewStop = (e) => {
    const vid = e.currentTarget.querySelector('video');
    if (vid) {
      vid.pause();
      vid.currentTime = 0;
    }
  };

  return (
    <div className="cc-page">
      {/* Top Navigation */}
      <header className="cc-nav-bar">
        <div className="cc-nav-inner">
          <button
            type="button"
            className="cc-back-button"
            onClick={onBackToPortfolio}
            aria-label="Back to Portfolio"
          >
            <span className="cc-back-arrow" aria-hidden="true">←</span>
            <span>Portfolio</span>
          </button>

          <div className="cc-nav-meta">
            <span className="cc-pill">04</span>
            <span className="cc-count-badge">
              {String(videos.length).padStart(2, '0')} VIDEOS
            </span>
          </div>
        </div>
      </header>

      {/* Minimal Editorial Header */}
      <section className="cc-header-section">
        <div className="cc-container cc-header-row">
          <div>
            <span className="cc-header-caption">CONTENT CREATION</span>
            <h1 className="cc-title">Videos</h1>
            <p className="cc-description">
              A simple collection of my edits, reels, and short-form video work.
            </p>
          </div>

          <a
            href={INSTAGRAM_PROFILE.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cc-ig-link-btn"
          >
            <InstagramIcon size={15} />
            <span>{INSTAGRAM_PROFILE.handle}</span>
            <span className="cc-ig-link-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      {/* Clean Videos Grid */}
      <main className="cc-gallery-section" aria-label="Content creation videos">
        <div className="cc-container">
          {videos.length > 0 ? (
            <div className="cc-videos-grid">
              {videos.map((video, idx) => (
                <article
                  key={video.id}
                  className="cc-video-card"
                  onClick={() => setSelectedIndex(idx)}
                  onMouseEnter={handlePreviewStart}
                  onMouseLeave={handlePreviewStop}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedIndex(idx);
                    }
                  }}
                  aria-label={`Watch ${video.title}`}
                >
                  <div className="cc-video-frame">
                    <video
                      src={video.url}
                      className="cc-video-el"
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                    <span className="cc-play-pill" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="7 4 20 12 7 20 7 4" />
                      </svg>
                    </span>
                  </div>

                  <div className="cc-video-meta">
                    <h2 className="cc-video-title">{video.title}</h2>
                    <span className="cc-video-index">{video.number}</span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="cc-empty-box">
              <div className="cc-empty-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="5" width="14" height="14" rx="2.5" />
                  <polygon points="17 10 22 7 22 17 17 14" />
                </svg>
              </div>
              <p className="cc-empty-title">No videos uploaded yet</p>
              <p className="cc-empty-sub">
                Add your <code>.mp4</code>, <code>.mov</code>, or <code>.webm</code> files to{' '}
                <code>frontend/src/assets/content creation/</code> and they will appear right here.
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="cc-footer">
        <div className="cc-container cc-footer-inner">
          <span className="cc-footer-text">
            © {new Date().getFullYear()} Aayush Shrestha • Crafted with precision &amp; clarity
          </span>
          <button
            type="button"
            className="cc-footer-back-link"
            onClick={onBackToPortfolio}
          >
            ← Return to main portfolio
          </button>
        </div>
      </footer>

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          className="cc-modal-backdrop"
          onClick={handleCloseModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cc-modal-video-title"
        >
          <div className="cc-modal-shell" onClick={(e) => e.stopPropagation()}>
            <div className="cc-modal-topbar">
              <div className="cc-modal-meta">
                <span className="cc-modal-index">{activeVideo.number}</span>
                <h2 id="cc-modal-video-title" className="cc-modal-title">
                  {activeVideo.title}
                </h2>
              </div>

              <button
                type="button"
                className="cc-modal-close"
                onClick={handleCloseModal}
                aria-label="Close video player (ESC)"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="cc-modal-stage">
              <video
                key={activeVideo.id}
                src={activeVideo.url}
                className="cc-modal-video"
                controls
                autoPlay
                playsInline
                loop
              />
            </div>

            {videos.length > 1 && (
              <div className="cc-modal-nav">
                <button
                  type="button"
                  className="cc-modal-nav-btn"
                  onClick={handlePrevVideo}
                >
                  ← Previous
                </button>
                <span className="cc-modal-counter">
                  {String(selectedIndex + 1).padStart(2, '0')} / {String(videos.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  className="cc-modal-nav-btn"
                  onClick={handleNextVideo}
                >
                  Next →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
