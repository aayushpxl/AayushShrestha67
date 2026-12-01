import React, { useState } from 'react';
import motionGraphic from '../assets/6916112_Motion_Graphics_Motion_Graphic_1280x720.mp4';
import './Hero.css';

export default function Hero() {
  const [macDisplayMode, setMacDisplayMode] = useState('illustration'); // 'illustration' | 'video'

  return (
    <section className="hero-section" id="home" aria-label="Aayush Shrestha Portfolio Home">
      <div className="hero-container">
        
        {/* ── Top Editorial Content Block ── */}
        <div className="hero-content">
          {/* Eyebrow badge */}
          <div
            className="hero-tag-pill"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 16px',
              borderRadius: '9999px',
              border: '1px solid #111827',
              fontSize: '12.5px',
              fontWeight: 600,
              color: '#111827',
              letterSpacing: '-0.01em',
              marginBottom: '18px',
              background: '#ffffff',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
            }}
          >
            <span
              className="hero-tag-dot"
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                background: '#10b981',
                boxShadow: '0 0 0 2.5px rgba(16, 185, 129, 0.25)',
                display: 'inline-block',
              }}
            />
            <span>Hello, I'm Aayush</span>
          </div>

          {/* Editorial Headline */}
          <h1
            className="hero-title"
            style={{
              fontSize: 'clamp(32px, 4.4vw, 48px)',
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.035em',
              color: '#0f172a',
              margin: '0 0 16px 0',
              textAlign: 'center',
            }}
          >
            I make the thing you see,<br />
            the shot you remember.
          </h1>

          {/* Subtitle Descriptor */}
          <p
            className="hero-descriptor"
            style={{
              fontSize: '15.5px',
              lineHeight: 1.6,
              color: '#4b5563',
              margin: '0 auto 24px auto',
              maxWidth: '580px',
              textAlign: 'center',
            }}
          >
            Designing digital experiences, visual systems, and things that make sense.
            Working at the intersection of interaction design, motion, and front-end engineering.
          </p>

          {/* Action CTAs */}
          <div
            className="hero-actions"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '14px',
              marginBottom: '20px',
              flexWrap: 'wrap',
            }}
          >
            <a
              href="#work"
              className="hero-btn-cyan"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: '#27e2d6',
                color: '#042f2e',
                padding: '10px 24px',
                borderRadius: '9999px',
                fontWeight: 700,
                fontSize: '14px',
                textDecoration: 'none',
                boxShadow: '0 4px 14px rgba(39, 226, 214, 0.45)',
                transition: 'all 0.2s ease',
              }}
            >
              <span>View My Work</span>
              <span style={{ fontSize: '13px' }} aria-hidden="true">→</span>
            </a>
            <a
              href="#contact"
              className="hero-btn-outline"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                background: '#ffffff',
                color: '#0f172a',
                border: '1px solid #e2e8f0',
                padding: '10px 24px',
                borderRadius: '9999px',
                fontWeight: 600,
                fontSize: '14px',
                textDecoration: 'none',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
                transition: 'all 0.2s ease',
              }}
            >
              <span>Get in Touch</span>
            </a>
          </div>

          {/* Screen mode toggle for laptop */}
          <div
            className="hero-toggle-bar"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(0, 0, 0, 0.04)',
              padding: '4px',
              borderRadius: '9999px',
              border: '1px solid rgba(0, 0, 0, 0.05)',
              marginBottom: '30px',
            }}
          >
            <span
              style={{
                fontSize: '10.5px',
                fontWeight: 700,
                color: '#64748b',
                padding: '0 6px 0 10px',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              Mac Screen:
            </span>
            <button
              type="button"
              onClick={() => setMacDisplayMode('illustration')}
              style={{
                border: 'none',
                background: macDisplayMode === 'illustration' ? '#ffffff' : 'transparent',
                color: macDisplayMode === 'illustration' ? '#0f172a' : '#64748b',
                padding: '5px 14px',
                borderRadius: '9999px',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
                boxShadow: macDisplayMode === 'illustration' ? '0 2px 6px rgba(0, 0, 0, 0.08)' : 'none',
                transition: 'all 0.2s ease',
              }}
            >
              Design Studio
            </button>
            <button
              type="button"
              onClick={() => setMacDisplayMode('video')}
              style={{
                border: 'none',
                background: macDisplayMode === 'video' ? '#ffffff' : 'transparent',
                color: macDisplayMode === 'video' ? '#0f172a' : '#64748b',
                padding: '5px 14px',
                borderRadius: '9999px',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
                boxShadow: macDisplayMode === 'video' ? '0 2px 6px rgba(0, 0, 0, 0.08)' : 'none',
                transition: 'all 0.2s ease',
              }}
            >
              Motion Graphic
            </button>
          </div>
        </div>

        {/* ── Unified Blended Dual-Device Stage (Side by Side) ── */}
        <div className="hero-stage">
          
          {/* 1. Sweeping Unified Cyan Fluid Aura (Enveloping BOTH laptop and phone) */}
          <div className="hero-unified-aura">
            <svg viewBox="0 0 920 460" className="hero-aura-svg">
              <defs>
                <radialGradient id="heroUnifiedAuraGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#22e3e3" stopOpacity="0.85" />
                  <stop offset="45%" stopColor="#1dd3d3" stopOpacity="0.65" />
                  <stop offset="75%" stopColor="#14b8a6" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#0d9488" stopOpacity="0" />
                </radialGradient>
                <filter id="heroAuraBlur" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="20" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>
              <path
                d="M 120 220 
                   C 70 130, 200 50, 380 60 
                   C 540 70, 640 40, 780 100 
                   C 900 150, 910 270, 840 350 
                   C 770 420, 620 400, 500 380 
                   C 360 410, 180 420, 100 340 
                   C 50 280, 80 230, 120 220 Z"
                fill="url(#heroUnifiedAuraGrad)"
                filter="url(#heroAuraBlur)"
              />
            </svg>
          </div>

          {/* 2. Continuous Rolling Grass Hill Spanning Under BOTH Devices */}
          <div className="hero-meadow-strip">
            <svg viewBox="0 0 920 90" preserveAspectRatio="none" className="hero-meadow-svg">
              <path
                d="M 0 50 
                   C 180 24, 380 28, 560 46 
                   C 700 62, 800 38, 920 48 
                   L 920 90 L 0 90 Z"
                fill="#86EFAC"
              />
              <path
                d="M 0 62 
                   C 220 40, 440 44, 630 60 
                   C 750 70, 840 54, 920 62 
                   L 920 90 L 0 90 Z"
                fill="#4ADE80"
                opacity="0.45"
              />
              <path d="M 140 44 L 142 36 L 145 44" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
              <path d="M 290 38 L 292 30 L 295 38" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
              <path d="M 480 46 L 482 38 L 485 46" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
              <path d="M 700 50 L 702 42 L 705 50" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
              <path d="M 840 46 L 842 38 L 845 46" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>

          {/* 3. Mascots on the Meadow */}
          {/* Left Raccoon Mascot (sitting cutely on the grass by the laptop) */}
          <div className="hero-raccoon-left" aria-hidden="true">
            <svg width="80" height="80" viewBox="0 0 140 140" fill="none">
              <path d="M25 80C10 70 5 95 15 110C25 125 45 120 40 100C35 85 30 85 25 80Z" fill="#7C6CC7" />
              <path d="M12 90C18 92 24 90 28 85" stroke="#372F70" strokeWidth="4" strokeLinecap="round" />
              <path d="M16 102C23 105 32 101 36 96" stroke="#372F70" strokeWidth="4" strokeLinecap="round" />
              <ellipse cx="68" cy="92" rx="30" ry="32" fill="#9887EE" />
              <ellipse cx="68" cy="98" rx="20" ry="22" fill="#C5BAFA" />
              <ellipse cx="50" cy="124" rx="10" ry="6" fill="#6956C2" />
              <ellipse cx="86" cy="124" rx="10" ry="6" fill="#6956C2" />
              <circle cx="70" cy="52" r="26" fill="#9887EE" />
              <path d="M50 32L58 48L46 50Z" fill="#6956C2" />
              <path d="M90 32L82 48L94 50Z" fill="#6956C2" />
              <path d="M52 36L57 46L48 48Z" fill="#FFB7B2" />
              <path d="M88 36L83 46L92 48Z" fill="#FFB7B2" />
              <path d="M48 56C48 48 92 48 92 56C92 68 84 72 70 72C56 72 48 68 48 56Z" fill="#3D327B" />
              <ellipse cx="58" cy="56" rx="6" ry="6.5" fill="#FFFFFF" />
              <ellipse cx="82" cy="56" rx="6" ry="6.5" fill="#FFFFFF" />
              <circle cx="59" cy="56" r="3.2" fill="#111111" />
              <circle cx="81" cy="56" r="3.2" fill="#111111" />
              <circle cx="60" cy="54.5" r="1.1" fill="#FFFFFF" />
              <circle cx="82" cy="54.5" r="1.1" fill="#FFFFFF" />
              <ellipse cx="70" cy="65" rx="7" ry="5.5" fill="#FFFFFF" />
              <ellipse cx="70" cy="63" rx="2.5" ry="1.8" fill="#111111" />
              <path d="M68 67C69 68 71 68 72 67" stroke="#111111" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M52 82C58 80 65 84 66 90" stroke="#7C6CC7" strokeWidth="6" strokeLinecap="round" />
              <path d="M88 82C82 80 75 84 74 90" stroke="#7C6CC7" strokeWidth="6" strokeLinecap="round" />
              <rect x="63" y="78" width="14" height="22" rx="3" fill="#111111" />
              <rect x="65" y="80" width="10" height="18" rx="2" fill="#22D3EE" />
            </svg>
          </div>

          {/* Right Raccoon Mascot (jumping on the grass by the phone) */}
          <div className="hero-raccoon-right" aria-hidden="true">
            <svg width="80" height="90" viewBox="0 0 140 150" fill="none">
              <path d="M105 85C125 75 135 100 125 115C115 130 95 125 100 105C105 90 108 88 105 85Z" fill="#7C6CC7" />
              <path d="M125 93C119 96 112 94 107 88" stroke="#372F70" strokeWidth="4" strokeLinecap="round" />
              <path d="M120 106C113 109 104 105 101 100" stroke="#372F70" strokeWidth="4" strokeLinecap="round" />
              <ellipse cx="68" cy="100" rx="28" ry="30" fill="#9887EE" />
              <ellipse cx="68" cy="104" rx="18" ry="20" fill="#C5BAFA" />
              <ellipse cx="48" cy="132" rx="9" ry="6" fill="#6956C2" transform="rotate(-15 48 132)" />
              <ellipse cx="88" cy="132" rx="9" ry="6" fill="#6956C2" transform="rotate(15 88 132)" />
              <circle cx="68" cy="62" r="25" fill="#9887EE" />
              <path d="M49 42L57 58L45 60Z" fill="#6956C2" />
              <path d="M87 42L79 58L91 60Z" fill="#6956C2" />
              <path d="M51 46L56 56L47 58Z" fill="#FFB7B2" />
              <path d="M85 46L80 56L89 58Z" fill="#FFB7B2" />
              <path d="M47 65C47 57 89 57 89 65C89 77 82 81 68 81C54 81 47 77 47 65Z" fill="#3D327B" />
              <ellipse cx="57" cy="65" rx="6" ry="6.5" fill="#FFFFFF" />
              <ellipse cx="79" cy="65" rx="6" ry="6.5" fill="#FFFFFF" />
              <circle cx="58" cy="65" r="3.2" fill="#111111" />
              <circle cx="78" cy="65" r="3.2" fill="#111111" />
              <circle cx="59" cy="63.5" r="1.1" fill="#FFFFFF" />
              <circle cx="79" cy="63.5" r="1.1" fill="#FFFFFF" />
              <ellipse cx="68" cy="74" rx="6.5" ry="5.5" fill="#FFFFFF" />
              <ellipse cx="68" cy="72" rx="2.5" ry="1.8" fill="#111111" />
              <path d="M64 76C66 79 70 79 72 76" stroke="#111111" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M46 95C38 85 35 65 30 50" stroke="#7C6CC7" strokeWidth="6" strokeLinecap="round" />
              <path d="M90 95C98 85 101 65 106 50" stroke="#7C6CC7" strokeWidth="6" strokeLinecap="round" />
              <rect x="18" y="32" width="22" height="22" rx="6" fill="#F97316" />
              <text x="29" y="48" fill="#fff" fontSize="13" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">F</text>
              <rect x="98" y="32" width="22" height="22" rx="6" fill="#0EA5E9" />
              <text x="109" y="48" fill="#fff" fontSize="13" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">⚛</text>
            </svg>
          </div>

          {/* 4. Dual Devices Sitting Side by Side */}
          <div className="hero-devices-row">
            
            {/* Left Device: MacBook Pro */}
            <div className="hero-laptop-box">
              <div className="hero-laptop-shell">
                
                {/* Display Lid Frame */}
                <div className="hero-laptop-lid">
                  <div className="hero-laptop-notch">
                    <div className="hero-laptop-camera" />
                  </div>

                  {/* Display Screen Canvas */}
                  <div className="hero-laptop-screen">
                    {macDisplayMode === 'video' ? (
                      <video
                        src={motionGraphic}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="hero-laptop-video"
                      />
                    ) : (
                      /* Exact Design Studio Artwork from Reference Image */
                      <div className="hero-laptop-artwork">
                        <svg className="hero-studio-svg" viewBox="0 0 520 330" fill="none">
                          <rect width="520" height="330" fill="#FCE7F3" rx="4" />
                          
                          {/* Floating squiggles & stars */}
                          <path d="M 40 80 Q 55 70, 70 80 T 100 80" stroke="#F472B6" strokeWidth="2.5" fill="none" opacity="0.6" strokeLinecap="round" />
                          <path d="M 420 60 Q 435 50, 450 60 T 480 60" stroke="#F472B6" strokeWidth="2.5" fill="none" opacity="0.6" strokeLinecap="round" />
                          <path d="M 380 270 Q 400 260, 420 270 T 460 270" stroke="#F472B6" strokeWidth="2" fill="none" opacity="0.5" strokeLinecap="round" />
                          
                          <text x="60" y="190" fill="#EC4899" fontSize="20" fontWeight="bold" opacity="0.6">+</text>
                          <text x="440" y="160" fill="#EC4899" fontSize="18" fontWeight="bold" opacity="0.6">+</text>
                          <circle cx="90" cy="130" r="5" fill="#8B5CF6" opacity="0.7" />
                          <circle cx="430" cy="210" r="4" fill="#3B82F6" opacity="0.7" />

                          {/* Center White Sticker Plaque */}
                          <g filter="url(#heroStickerGlow)">
                            <path
                              d="M 120 45 C 120 25, 400 25, 400 45 L 400 275 C 400 295, 120 295, 120 275 Z"
                              fill="#FFFFFF"
                            />
                          </g>

                          {/* Top Arch Backdrop for Monitor */}
                          <path
                            d="M 135 60 C 135 38, 385 38, 385 60 L 385 240 L 135 240 Z"
                            fill="#F3E8FF"
                          />

                          {/* Monitor Stand */}
                          <rect x="250" y="185" width="20" height="42" rx="2" fill="#0F172A" />
                          <ellipse cx="260" cy="227" rx="34" ry="7" fill="#0F172A" />

                          {/* Desktop Monitor Housing */}
                          <rect x="175" y="60" width="170" height="115" rx="8" fill="#0F172A" />
                          <rect x="180" y="65" width="160" height="105" rx="6" fill="#1E1B4B" />

                          {/* Shapes inside Monitor */}
                          <circle cx="230" cy="115" r="22" fill="#FBBF24" />
                          <polygon points="268,78 296,126 240,126" fill="#F43F5E" />
                          <text x="268" y="116" fill="#FFFFFF" fontSize="17" fontWeight="bold" textAnchor="middle">+</text>

                          <path
                            d="M 265 142 C 275 132, 305 130, 302 148 C 300 162, 275 160, 265 142 Z"
                            fill="#67E8F9"
                          />
                          <circle cx="218" cy="138" r="6" fill="#6366F1" />

                          {/* UI Drawing Tablet Window */}
                          <g transform="translate(135, 130) rotate(-6)">
                            <rect x="0" y="0" width="162" height="118" rx="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
                            <path d="M 0 10 C 0 4.5, 4.5 0, 10 0 L 152 0 C 157.5 0, 162 4.5, 162 10 L 162 26 L 0 26 Z" fill="#818CF8" />
                            <rect x="12" y="8" width="10" height="10" rx="3" fill="#FFFFFF" opacity="0.9" />
                            <rect x="28" y="8" width="10" height="10" rx="3" fill="#FFFFFF" opacity="0.9" />
                            <rect x="8" y="32" width="146" height="78" rx="6" fill="#FFF1F2" />
                            <text x="81" y="78" fill="#94A3B8" fontSize="22" fontWeight="300" textAnchor="middle">+</text>
                          </g>

                          {/* Digital Stylus Pen */}
                          <g transform="translate(255, 190) rotate(42)">
                            <rect x="-7" y="-45" width="14" height="85" rx="5" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
                            <rect x="-6" y="5" width="12" height="25" rx="2" fill="#334155" />
                            <rect x="-2" y="-12" width="4" height="14" rx="2" fill="#CBD5E1" />
                            <polygon points="-5,40 5,40 0,55" fill="#1E293B" />
                            <circle cx="0" cy="54" r="1.5" fill="#94A3B8" />
                          </g>

                          <defs>
                            <filter id="heroStickerGlow" x="90" y="0" width="340" height="340">
                              <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#F472B6" floodOpacity="0.18" />
                            </filter>
                          </defs>
                        </svg>
                      </div>
                    )}
                  </div>
                </div>

                {/* MacBook Aluminum Base */}
                <div className="hero-laptop-base">
                  <div className="hero-laptop-notch-lip" />
                </div>
              </div>
            </div>

            {/* Right Device: iPhone */}
            <div className="hero-phone-box">
              <div className="hero-phone-frame">
                {/* Dynamic Island */}
                <div className="hero-phone-dynamic-island" />

                {/* iPhone Screen Content */}
                <div className="hero-phone-screen">
                  
                  {/* Status Bar */}
                  <div className="hero-phone-status">
                    <span className="hero-status-time">9:41</span>
                    <div className="hero-status-icons">
                      <svg width="11" height="9" viewBox="0 0 16 12" fill="#111"><path d="M0 10h3v2H0zm4-3h3v5H4zm4-3h3v8H8zm4-4h3v12h-3z"/></svg>
                      <svg width="12" height="9" viewBox="0 0 24 18" fill="#111"><path d="M12 3c-4.97 0-9.27 2.11-12 5.48l12 14.52 12-14.52c-2.73-3.37-7.03-5.48-12-5.48z"/></svg>
                      <svg width="16" height="8" viewBox="0 0 24 12" fill="#111"><rect x="1" y="1" width="19" height="10" rx="3" stroke="#111" strokeWidth="1.5" fill="none"/><rect x="3" y="3" width="13" height="6" rx="1.5" fill="#111"/><rect x="21" y="4" width="2" height="4" rx="1" fill="#111"/></svg>
                    </div>
                  </div>

                  {/* Hourglass Aura Circle */}
                  <div className="hero-phone-aura-circle">
                    <div className="hero-hourglass-glow">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 22h14"></path>
                        <path d="M5 2h14"></path>
                        <path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"></path>
                        <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"></path>
                      </svg>
                    </div>
                  </div>

                  <h3 className="hero-phone-heading">Time to create!</h3>
                  <p className="hero-phone-sub">
                    Designed <strong>7 digital products</strong> &amp; visual systems with precision this quarter.
                  </p>

                  {/* Active Design App row */}
                  <div className="hero-phone-app-card">
                    <div className="hero-phone-app-icon hero-figma-badge">
                      <svg width="13" height="13" viewBox="0 0 38 57" fill="none">
                        <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
                        <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
                        <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
                        <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
                        <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
                      </svg>
                    </div>
                    <div className="hero-phone-app-details">
                      <div className="hero-phone-app-name-row">
                        <span>Figma Design</span>
                        <span className="hero-phone-app-time">Active</span>
                      </div>
                      <div className="hero-phone-progress-track">
                        <div className="hero-phone-progress-bar" style={{ width: '88%' }} />
                      </div>
                    </div>
                  </div>

                  <a href="#work" className="hero-phone-action-btn">
                    Explore My Work
                  </a>

                  <a href="#about" className="hero-phone-close-btn">
                    Learn More
                  </a>
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* ── Capabilities, Tools & Certifications Strip ── */}
        <div className="hero-strip" aria-label="Core Capabilities and Platform Expertise">
          <div className="hero-strip-item">
            <svg width="18" height="18" viewBox="0 0 38 57" fill="none">
              <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
              <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
              <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
              <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
              <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
            </svg>
            <span>FIGMA SYSTEMS</span>
          </div>

          <div className="hero-strip-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="2" />
              <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" />
              <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-30 12 12)" />
            </svg>
            <span>REACT &amp; NEXT.JS</span>
          </div>

          <div className="hero-strip-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <path d="M8 21h8M12 17v4" />
            </svg>
            <span>MOTION &amp; VFX</span>
          </div>

          <div className="hero-strip-item">
            <div className="hero-cert-text">
              <span className="hero-cert-top">DATAQUEST</span>
              <span className="hero-cert-sub">AI Analytics</span>
            </div>
          </div>

          <div className="hero-strip-item">
            <div className="hero-cert-text">
              <span className="hero-cert-top">ANTHROPIC</span>
              <span className="hero-cert-sub">AI Fluency</span>
            </div>
          </div>

          <div className="hero-strip-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
            <span>VISUAL SYSTEMS</span>
          </div>

          <div className="hero-strip-item">
            <span className="hero-brand-code">AAYUSH.DESIGN</span>
          </div>
        </div>

      </div>
    </section>
  );
}
