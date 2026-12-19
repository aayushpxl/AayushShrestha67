import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AGENCY_PROFILE,
  CONTENT_CREATION_VIDEOS,
  INSTAGRAM_PROFILE,
} from '../data/contentCreation';
import ThemeSwitcher from '../components/ThemeSwitcher/ThemeSwitcher';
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

function VolumeIcon({ muted }) {
  if (muted) {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <line x1="23" y1="9" x2="17" y2="15" />
        <line x1="17" y1="9" x2="23" y2="15" />
      </svg>
    );
  }
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}

export default function ContentCreationPage({
  selectedVideoId = null,
  onSelectVideo,
  onCloseVideo,
  onBackToPortfolio,
}) {
  const videos = CONTENT_CREATION_VIDEOS;
  const resolvedStartIndex = selectedVideoId
    ? videos.findIndex((v) => v.id === selectedVideoId || v.number === selectedVideoId)
    : -1;
  const playerStartIndex = resolvedStartIndex !== -1 ? resolvedStartIndex : null;

  const [activeSlideIndex, setActiveSlideIndex] = useState(() =>
    playerStartIndex !== null ? playerStartIndex : 0
  );
  const [isMuted, setIsMuted] = useState(false);
  const [pausedSlideIndex, setPausedSlideIndex] = useState(null);

  const feedRef = useRef(null);
  const slideVideoRefs = useRef(new Map());

  const isPlayerOpen = playerStartIndex !== null && videos.length > 0;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const openFeedAt = useCallback(
    (idx) => {
      const target = videos[idx];
      if (!target) return;
      setPausedSlideIndex(null);
      setActiveSlideIndex(idx);
      onSelectVideo?.(target.id);
    },
    [videos, onSelectVideo]
  );

  const closeFeed = useCallback(() => {
    slideVideoRefs.current.forEach((vid) => {
      vid?.pause();
    });
    setPausedSlideIndex(null);
    onCloseVideo?.();
  }, [onCloseVideo]);

  const scrollToSlide = useCallback(
    (targetIdx) => {
      if (!feedRef.current || videos.length === 0) return;
      const bounded = Math.max(0, Math.min(videos.length - 1, targetIdx));
      const slideEl = feedRef.current.querySelector(`[data-slide-index="${bounded}"]`);
      slideEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [videos.length]
  );

  // Jump cleanly to the clicked slide and observe snap visibility for auto-play
  useEffect(() => {
    if (playerStartIndex === null || !feedRef.current) return undefined;

    const container = feedRef.current;
    const initialSlide = container.querySelector(`[data-slide-index="${playerStartIndex}"]`);
    if (initialSlide) {
      initialSlide.scrollIntoView({ behavior: 'instant', block: 'start' });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.65) {
            const idx = Number(entry.target.getAttribute('data-slide-index'));
            if (!Number.isNaN(idx)) {
              setActiveSlideIndex(idx);
              setPausedSlideIndex(null);
            }
          }
        }
      },
      { root: container, threshold: [0.65] }
    );

    const slides = container.querySelectorAll('[data-slide-index]');
    slides.forEach((slide) => observer.observe(slide));

    return () => observer.disconnect();
  }, [playerStartIndex]);

  // Play only the currently snapped active reel; pause all others
  useEffect(() => {
    if (!isPlayerOpen) return;

    slideVideoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      if (idx === activeSlideIndex && pausedSlideIndex !== idx) {
        vid.muted = isMuted;
        const playPromise = vid.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            vid.muted = true;
            setIsMuted(true);
            vid.play().catch(() => {});
          });
        }
      } else {
        vid.pause();
      }
    });
  }, [isPlayerOpen, activeSlideIndex, pausedSlideIndex, isMuted]);

  // Keyboard shortcuts (ESC to close/back, Up/Down arrows inside feed)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (isPlayerOpen) {
          closeFeed();
        } else if (onBackToPortfolio) {
          onBackToPortfolio();
        }
      } else if (isPlayerOpen) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          e.preventDefault();
          scrollToSlide(activeSlideIndex + 1);
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          e.preventDefault();
          scrollToSlide(activeSlideIndex - 1);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPlayerOpen, activeSlideIndex, closeFeed, scrollToSlide, onBackToPortfolio]);

  useEffect(() => {
    document.body.style.overflow = isPlayerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isPlayerOpen]);

  const handleToggleSlidePlay = (idx) => {
    const vid = slideVideoRefs.current.get(idx);
    if (!vid) return;

    if (vid.paused) {
      setPausedSlideIndex(null);
      vid.play().catch(() => {});
    } else {
      vid.pause();
      setPausedSlideIndex(idx);
    }
  };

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
      if (vid.poster && vid.played.length > 0) {
        vid.load();
      } else {
        vid.currentTime = 0;
      }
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
            <ThemeSwitcher variant="navbar" />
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
              A collection of my video edits &amp; reels on {INSTAGRAM_PROFILE.handle}, plus client ads and content marketing through my agency {AGENCY_PROFILE.handle}.
            </p>
          </div>

          <div className="cc-ig-cta-group">
            <span className="cc-ig-cta-note">{INSTAGRAM_PROFILE.inviteMessage}</span>
            <div className="cc-ig-links-row">
              <a
                href={INSTAGRAM_PROFILE.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cc-ig-link-btn"
                aria-label={`Visit ${INSTAGRAM_PROFILE.handle} on Instagram`}
              >
                <InstagramIcon size={15} />
                <span>{INSTAGRAM_PROFILE.handle}</span>
                <span className="cc-ig-link-arrow" aria-hidden="true">↗</span>
              </a>

              <a
                href={AGENCY_PROFILE.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cc-ig-link-btn cc-ig-link-agency"
                aria-label={`Visit ${AGENCY_PROFILE.handle} agency on Instagram (${AGENCY_PROFILE.description})`}
                title={AGENCY_PROFILE.description}
              >
                <InstagramIcon size={15} />
                <span>{AGENCY_PROFILE.handle}</span>
                <span className="cc-ig-agency-chip">{AGENCY_PROFILE.label}</span>
                <span className="cc-ig-link-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Videos Grid (4-col desktop, TikTok 9:16 3-col mobile) */}
      <main className="cc-gallery-section" aria-label="Content creation videos">
        <div className="cc-gallery-container">
          {videos.length > 0 ? (
            <div className="cc-videos-grid">
              {videos.map((video, idx) => (
                <article
                  key={video.id}
                  className="cc-video-card"
                  onClick={() => openFeedAt(idx)}
                  onMouseEnter={handlePreviewStart}
                  onMouseLeave={handlePreviewStop}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openFeedAt(idx);
                    }
                  }}
                  aria-label={`Watch ${video.title}`}
                >
                  <div className="cc-video-frame">
                    <video
                      src={video.url}
                      poster={video.poster}
                      className="cc-video-el"
                      muted
                      loop
                      playsInline
                      preload={video.poster ? 'none' : 'metadata'}
                    />
                    <span className="cc-play-pill" aria-hidden="true">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="7 4 20 12 7 20 7 4" />
                      </svg>
                    </span>
                    <div className="cc-mobile-overlay-meta" aria-hidden="true">
                      <span className="cc-mobile-card-title">{video.title}</span>
                    </div>
                  </div>

                  <div className="cc-video-meta">
                    <h2 className="cc-video-title">{video.title}</h2>
                    <span className="cc-video-index">{video.number}</span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="cc-empty-box cc-unavailable-box">
              <div className="cc-empty-icon" aria-hidden="true">
                <InstagramIcon size={22} />
              </div>
              <span className="cc-unavailable-badge">REELS ON INSTAGRAM</span>
              <h2 className="cc-empty-title">
                Videos can&apos;t load directly on this page right now
              </h2>
              <p className="cc-empty-sub">
                Due to large video file sizes, the reels couldn&apos;t be loaded directly here at the moment. Watch my personal edits on <strong>{INSTAGRAM_PROFILE.handle}</strong> or client ads &amp; content marketing on <strong>{AGENCY_PROFILE.handle}</strong>.
              </p>
              <div className="cc-unavailable-actions">
                <a
                  href={INSTAGRAM_PROFILE.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cc-unavailable-cta"
                >
                  <InstagramIcon size={16} />
                  <span>Watch on Instagram · {INSTAGRAM_PROFILE.handle}</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={AGENCY_PROFILE.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cc-unavailable-cta cc-unavailable-cta-secondary"
                >
                  <InstagramIcon size={16} />
                  <span>Agency · {AGENCY_PROFILE.handle}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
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

      {/* TikTok-Style Vertical Snap-Scroll Video Feed Overlay */}
      {isPlayerOpen && (
        <div
          className="cc-feed-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Vertical video reel player"
        >
          {/* Floating Top Bar */}
          <div className="cc-feed-topbar">
            <div className="cc-feed-top-left">
              <button
                type="button"
                className="cc-feed-icon-btn"
                onClick={closeFeed}
                aria-label="Close video feed (ESC)"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
              <span className="cc-feed-counter">
                {String(activeSlideIndex + 1).padStart(2, '0')} / {String(videos.length).padStart(2, '0')}
              </span>
            </div>

            <div className="cc-feed-top-right">
              <button
                type="button"
                className="cc-feed-icon-btn"
                onClick={() => setIsMuted((prev) => !prev)}
                aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
              >
                <VolumeIcon muted={isMuted} />
              </button>
              <a
                href={INSTAGRAM_PROFILE.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cc-feed-ig-pill"
              >
                <InstagramIcon size={14} />
                <span>{INSTAGRAM_PROFILE.handle}</span>
              </a>
            </div>
          </div>

          {/* Vertical Snap-Scroll Reels Scroller */}
          <div className="cc-feed-scroller" ref={feedRef}>
            {videos.map((video, idx) => {
              const shouldAttachStream = Math.abs(idx - activeSlideIndex) <= 1;
              const isManuallyPaused = pausedSlideIndex === idx;

              return (
                <section
                  key={video.id}
                  data-slide-index={idx}
                  className="cc-feed-slide"
                  aria-label={video.title}
                >
                  <div
                    className="cc-feed-stage"
                    onClick={() => handleToggleSlidePlay(idx)}
                  >
                    <video
                      ref={(el) => {
                        if (el) {
                          slideVideoRefs.current.set(idx, el);
                        } else {
                          slideVideoRefs.current.delete(idx);
                        }
                      }}
                      src={shouldAttachStream ? video.url : undefined}
                      poster={video.poster}
                      className="cc-feed-video"
                      muted={isMuted}
                      loop
                      playsInline
                      preload={idx === activeSlideIndex ? 'auto' : 'metadata'}
                    />

                    {isManuallyPaused && (
                      <span className="cc-feed-paused-badge" aria-hidden="true">
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                          <polygon points="7 4 20 12 7 20 7 4" />
                        </svg>
                      </span>
                    )}

                    <div className="cc-feed-caption-overlay">
                      <span className="cc-feed-slide-num">{video.number}</span>
                      <h2 className="cc-feed-slide-title">{video.title}</h2>
                      <p className="cc-feed-slide-hint">
                        Tap to pause · Scroll for next
                      </p>
                    </div>
                  </div>
                </section>
              );
            })}
          </div>

          {/* Desktop Vertical Navigation Controls */}
          {videos.length > 1 && (
            <div className="cc-feed-side-nav">
              <button
                type="button"
                className="cc-feed-step-btn"
                onClick={() => scrollToSlide(activeSlideIndex - 1)}
                disabled={activeSlideIndex === 0}
                aria-label="Previous video"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="18 15 12 9 6 15" />
                </svg>
              </button>
              <button
                type="button"
                className="cc-feed-step-btn"
                onClick={() => scrollToSlide(activeSlideIndex + 1)}
                disabled={activeSlideIndex === videos.length - 1}
                aria-label="Next video"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
