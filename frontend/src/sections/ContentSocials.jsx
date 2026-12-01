import React from 'react';
import avatarImg from '../assets/socials/avatar.jpg';
import tile1Img from '../assets/socials/tile1.jpg';
import tile2Img from '../assets/socials/tile2.jpg';
import tile3Img from '../assets/socials/tile3.jpg';
import tile4Img from '../assets/socials/tile4.jpg';
import './ContentSocials.css';

const socialLinks = [
  {
    id: 'instagram',
    name: 'Instagram',
    url: '#',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
      </svg>
    ),
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    url: '#',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-5.2-1.74 2.89 2.89 0 0 1 2.31-2.22V8.2a6.34 6.34 0 0 0-5.11 6.22A6.34 6.34 0 0 0 10.7 20.76a6.34 6.34 0 0 0 6.34-6.34V9.32a8.3 8.3 0 0 0 4.55 1.34v-3.45a4.85 4.85 0 0 1-2-.52z"/>
      </svg>
    ),
  },
  {
    id: 'facebook',
    name: 'Facebook',
    url: '#',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
  },
];

const contentTiles = [
  {
    id: 'tile-1',
    image: tile1Img,
    alt: 'Visual post 1',
    platform: 'instagram',
    platformIcon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
      </svg>
    ),
  },
  {
    id: 'tile-2',
    image: tile2Img,
    alt: 'Visual post 2',
    platform: 'tiktok',
    platformIcon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-5.2-1.74 2.89 2.89 0 0 1 2.31-2.22V8.2a6.34 6.34 0 0 0-5.11 6.22A6.34 6.34 0 0 0 10.7 20.76a6.34 6.34 0 0 0 6.34-6.34V9.32a8.3 8.3 0 0 0 4.55 1.34v-3.45a4.85 4.85 0 0 1-2-.52z"/>
      </svg>
    ),
  },
  {
    id: 'tile-3',
    image: tile3Img,
    alt: 'Visual post 3',
    platform: 'facebook',
    platformIcon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
  },
  {
    id: 'tile-4',
    image: tile4Img,
    alt: 'Visual post 4',
    platform: 'instagram',
    platformIcon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
      </svg>
    ),
  },
];

export default function ContentSocials() {
  return (
    <section className="cs-section" id="socials" aria-label="Content and Socials">
      <div className="cs-container">
        {/* Section Eyebrow & Title */}
        <div className="cs-header">
          <span className="cs-eyebrow">CONTENT &amp; SOCIALS</span>
          <h2 className="cs-heading">Social feed &amp; visual stream.</h2>
        </div>

        {/* PART 1 — Profile Header */}
        <div className="cs-profile-header">
          <div className="cs-avatar-wrapper">
            <img
              src={avatarImg}
              alt="Profile Avatar"
              className="cs-avatar-img"
            />
          </div>

          <div className="cs-profile-info">
            <h3 className="cs-account-name">Aayush Shrestha</h3>
            <p className="cs-account-bio">
              Creative Director &amp; Visual Storyteller crafting digital experiences across platforms.
            </p>

            <div className="cs-social-links-row" aria-label="Social links">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  className={`cs-social-icon-link cs-social-icon-link--${social.id}`}
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* PART 2 — Condensed Content Grid */}
        <div className="cs-content-grid" aria-label="Content thumbnail grid">
          {contentTiles.map((tile) => (
            <div key={tile.id} className="cs-tile">
              <img
                src={tile.image}
                alt={tile.alt}
                className="cs-tile-img"
              />
              <div
                className={`cs-tile-platform-badge cs-tile-platform-badge--${tile.platform}`}
                aria-label={`Posted on ${tile.platform}`}
              >
                {tile.platformIcon}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
