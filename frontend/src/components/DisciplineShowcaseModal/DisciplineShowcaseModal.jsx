import React, { useState, useEffect, useCallback } from 'react';
import './DisciplineShowcaseModal.css';

// Photography assets
import photo1 from '../../Landingcard/download (6).jpg';
import photo2 from '../../Landingcard/download (4).jpg';
import photo3 from '../../Landingcard/download (7).jpg';
import photo4 from '../../Landingcard/download (8).jpg';
import photo5 from '../../Landingcard/download (9).jpg';
import photo6 from '../../Landingcard/download (5).jpg';
import photo7 from '../../Landingcard/download (10).jpg';

// Filmmaking assets
import filmVideo from '../../assets/6916112_Motion_Graphics_Motion_Graphic_1280x720.mp4';
import filmStill1 from '../../assets/3dimage/front.jpg';
import filmStill2 from '../../assets/3dimage/back.jpg';

// Content Creation assets
import contentTile1 from '../../assets/socials/tile1.jpg';
import contentTile2 from '../../assets/socials/tile2.jpg';
import contentTile3 from '../../assets/socials/tile3.jpg';
import contentTile4 from '../../assets/socials/tile4.jpg';

const PHOTO_COLLECTION = [
  { id: 1, src: photo1, title: 'Reflections in Motion', location: 'Urban Architecture', year: '2025' },
  { id: 2, src: photo2, title: 'Quiet Horizons', location: 'Golden Hour Coastline', year: '2025' },
  { id: 3, src: photo3, title: 'Shadows & Geometry', location: 'Minimalist Spaces', year: '2024' },
  { id: 4, src: photo4, title: 'Fleeting Streets', location: 'Documentary Series', year: '2024' },
  { id: 5, src: photo5, title: 'Atmosphere & Light', location: 'Natural Landscapes', year: '2025' },
  { id: 6, src: photo6, title: 'Analog Perspective', location: 'Street Photography', year: '2024' },
  { id: 7, src: photo7, title: 'Color Theory Study', location: 'Editorial Portraiture', year: '2025' },
];

const CONTENT_ITEMS = [
  { id: 1, src: contentTile1, title: 'Short-Form Narrative Experiment', tag: 'Reels & TikTok', stats: '120K+ Views' },
  { id: 2, src: contentTile2, title: 'Visual Rhythm & Typography', tag: 'Motion Design', stats: 'Editorial' },
  { id: 3, src: contentTile3, title: 'Creative Frame Sequencing', tag: 'Brand Content', stats: 'High Engagement' },
  { id: 4, src: contentTile4, title: 'Dynamic Transition Study', tag: 'Video Editing', stats: 'Sound Design' },
];

export default function DisciplineShowcaseModal({ type, onClose }) {
  const [photoIndex, setPhotoIndex] = useState(0);

  const handlePrevPhoto = useCallback(() => {
    setPhotoIndex((prev) => (prev - 1 + PHOTO_COLLECTION.length) % PHOTO_COLLECTION.length);
  }, []);

  const handleNextPhoto = useCallback(() => {
    setPhotoIndex((prev) => (prev + 1) % PHOTO_COLLECTION.length);
  }, []);

  useEffect(() => {
    if (!type) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (type === 'photo') {
        if (e.key === 'ArrowLeft') handlePrevPhoto();
        if (e.key === 'ArrowRight') handleNextPhoto();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [type, onClose, handlePrevPhoto, handleNextPhoto]);

  useEffect(() => {
    if (type) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [type]);

  if (!type || type === 'uiux') return null;

  return (
    <div className="discipline-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="discipline-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Top bar */}
        <header className="discipline-modal-topbar">
          <div className="discipline-modal-badge">
            <span className="discipline-pill">
              {type === 'film' && 'FILMMAKING & MOTION'}
              {type === 'photo' && 'PHOTOGRAPHY ARCHIVE'}
              {type === 'content' && 'CONTENT CREATION'}
            </span>
            <span className="discipline-meta-text">
              {type === 'film' && 'Cinematic Stills & Motion Reel'}
              {type === 'photo' && `${PHOTO_COLLECTION.length} Selected Photographs`}
              {type === 'content' && 'Social & Visual Storytelling'}
            </span>
          </div>

          <button
            type="button"
            className="discipline-close-btn"
            onClick={onClose}
            aria-label="Close modal (ESC)"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </header>

        {/* ── FILMMAKING CONTENT ── */}
        {type === 'film' && (
          <div className="discipline-film-content">
            <div className="discipline-film-player-wrap">
              <video
                src={filmVideo}
                className="discipline-film-video"
                controls
                autoPlay
                playsInline
                loop
                muted={false}
              />
            </div>

            <div className="discipline-film-info">
              <div className="discipline-film-text">
                <span className="discipline-kicker">FEATURED MOTION REEL</span>
                <h2>Behind the Frame — Visual Storytelling & Motion</h2>
                <p>
                  A study in pacing, kinetic framing, sound synchronization and visual dynamics. Moving imagery crafted to capture mood and provoke emotion.
                </p>
              </div>

              <div className="discipline-stills-row">
                <div className="discipline-still-item">
                  <img src={filmStill1} alt="3D scene still 1" />
                  <span>Scene 01 • Dynamic Perspective</span>
                </div>
                <div className="discipline-still-item">
                  <img src={filmStill2} alt="3D scene still 2" />
                  <span>Scene 02 • Spatial Depth</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── PHOTOGRAPHY LIGHTBOX ── */}
        {type === 'photo' && (
          <div className="discipline-photo-content">
            <div className="discipline-photo-viewer">
              <button
                type="button"
                className="discipline-photo-nav-btn prev"
                onClick={handlePrevPhoto}
                aria-label="Previous photo"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              <div className="discipline-photo-stage">
                <img
                  src={PHOTO_COLLECTION[photoIndex].src}
                  alt={PHOTO_COLLECTION[photoIndex].title}
                  className="discipline-main-photo"
                />
              </div>

              <button
                type="button"
                className="discipline-photo-nav-btn next"
                onClick={handleNextPhoto}
                aria-label="Next photo"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>

            <div className="discipline-photo-meta-bar">
              <div className="discipline-photo-caption">
                <h3>{PHOTO_COLLECTION[photoIndex].title}</h3>
                <span>{PHOTO_COLLECTION[photoIndex].location} • {PHOTO_COLLECTION[photoIndex].year}</span>
              </div>
              <div className="discipline-photo-index">
                <span>{String(photoIndex + 1).padStart(2, '0')}</span>
                <span className="sep">/</span>
                <span>{String(PHOTO_COLLECTION.length).padStart(2, '0')}</span>
              </div>
            </div>
          </div>
        )}

        {/* ── CONTENT CREATION ── */}
        {type === 'content' && (
          <div className="discipline-content-grid-view">
            <div className="discipline-content-header">
              <span className="discipline-kicker">EDITORIAL EXPERIMENTS</span>
              <h2>Made for the Scroll — Creative Edits & Socials</h2>
              <p>Short-form vertical video, editorial hooks, and audience engagement architectures designed for high retention.</p>
            </div>

            <div className="discipline-content-cards">
              {CONTENT_ITEMS.map((item) => (
                <div key={item.id} className="discipline-content-card">
                  <div className="discipline-content-thumb">
                    <img src={item.src} alt={item.title} />
                    <span className="discipline-content-tag">{item.tag}</span>
                  </div>
                  <div className="discipline-content-details">
                    <h4>{item.title}</h4>
                    <span className="discipline-content-stat">{item.stats}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
