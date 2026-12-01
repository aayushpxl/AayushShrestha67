import React, { useState } from 'react';
import motionGraphic from '../assets/6916112_Motion_Graphics_Motion_Graphic_1280x720.mp4';
import './NewLu.css';

export default function NewLu() {
  const [activeTab, setActiveTab] = useState('uiux');
  const [macDisplayMode, setMacDisplayMode] = useState('illustration'); // 'illustration' | 'video'
  const [projectBlockers, setProjectBlockers] = useState([
    { id: 'khanahanam', name: 'KhanaBanam App', limit: '12 Screens • Delivery UI', percent: 85, color: '#F97316', active: true },
    { id: 'fitness', name: 'Fitness iOS App', limit: '7 Screens • Health Metrics', percent: 70, color: '#3B82F6', active: true },
    { id: 'everest', name: 'Everest Travel', limit: '6 Screens • Booking Web', percent: 60, color: '#10B981', active: true },
    { id: 'consultancy', name: 'Consultancy CRM', limit: '8 Screens • SaaS Analytics', percent: 50, color: '#8B5CF6', active: true },
  ]);

  const toggleProject = (id) => {
    setProjectBlockers((prev) =>
      prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p))
    );
  };

  return (
    <section className="new-lu-section" id="new-lu" aria-label="Aayush Portfolio Showcase">
      <div className="new-lu-wrapper">
        
        {/* ── Sub-Navigation / Brand Header ── */}
        <header className="new-lu-nav">
          <div className="new-lu-nav-inner">
            {/* Logo */}
            <a href="#new-lu" className="new-lu-brand">
              <svg className="new-lu-raccoon-logo" width="30" height="30" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="14" fill="#9381FF" />
                <path d="M7 8L11 13L6 14L7 8Z" fill="#5E50D0" />
                <path d="M25 8L21 13L26 14L25 8Z" fill="#5E50D0" />
                <path d="M8 9.5L10.5 13L7.5 13.5L8 9.5Z" fill="#FFAAA6" />
                <path d="M24 9.5L21.5 13L24.5 13.5L24 9.5Z" fill="#FFAAA6" />
                <ellipse cx="16" cy="18" rx="11" ry="8.5" fill="#473A9E" />
                <ellipse cx="11.5" cy="17.5" rx="3.5" ry="3.5" fill="#FFFFFF" />
                <ellipse cx="20.5" cy="17.5" rx="3.5" ry="3.5" fill="#FFFFFF" />
                <circle cx="12" cy="17.5" r="1.8" fill="#111111" />
                <circle cx="20" cy="17.5" r="1.8" fill="#111111" />
                <circle cx="12.6" cy="16.8" r="0.6" fill="#FFFFFF" />
                <circle cx="20.6" cy="16.8" r="0.6" fill="#FFFFFF" />
                <path d="M14 20C14 20 16 19.2 18 20C18 21.5 16 23 16 23C16 23 14 21.5 14 20Z" fill="#FFFFFF" />
                <ellipse cx="16" cy="20.8" rx="1.6" ry="1.1" fill="#111111" />
              </svg>
              <span className="new-lu-brand-text">Aayush Shrestha</span>
            </a>

            {/* Menu Links */}
            <nav className="new-lu-nav-links">
              <a
                href="#work"
                className={`new-lu-nav-link ${activeTab === 'uiux' ? 'is-active' : ''}`}
                onClick={(e) => { e.preventDefault(); setActiveTab('uiux'); }}
              >
                UI / UX
              </a>
              <a
                href="#about"
                className={`new-lu-nav-link ${activeTab === 'motion' ? 'is-active' : ''}`}
                onClick={(e) => { e.preventDefault(); setActiveTab('motion'); }}
              >
                Motion &amp; Video
              </a>
              <a
                href="#certificates"
                className={`new-lu-nav-link ${activeTab === 'credentials' ? 'is-active' : ''}`}
                onClick={(e) => { e.preventDefault(); setActiveTab('credentials'); }}
              >
                Credentials
              </a>
              <a
                href="#about"
                className={`new-lu-nav-link ${activeTab === 'about' ? 'is-active' : ''}`}
                onClick={(e) => { e.preventDefault(); setActiveTab('about'); }}
              >
                About Me
              </a>
            </nav>

            {/* CTA Contact Button */}
            <div className="new-lu-nav-cta-wrapper">
              <a href="#contact" className="new-lu-btn-pill new-lu-btn-cyan">
                <span>Let's Talk</span>
                <span className="new-lu-arrow-icon" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </header>

        {/* ── Hero Section (Editorial Content from Home Page) ── */}
        <section className="new-lu-hero">
          <div className="new-lu-hero-content">
            
            {/* Pill Tag */}
            <div className="new-lu-tag-pill">
              <span className="new-lu-tag-dot" />
              <span>Hello, I'm Aayush</span>
            </div>

            {/* Giant Punchy Headline from Home Page */}
            <h1 className="new-lu-hero-heading">
              I make the thing you see,<br />
              the shot you remember.
            </h1>

            {/* Subtitle from Home Page */}
            <p className="new-lu-hero-sub">
              Designing digital experiences, visual systems, and things that make sense.
              Working at the intersection of interaction design, motion, and front-end engineering.
            </p>

            {/* Hero CTA Buttons */}
            <div className="new-lu-hero-actions">
              <a href="#work" className="new-lu-btn-pill new-lu-btn-cyan new-lu-btn-lg">
                <span>View Selected Work</span>
                <span className="new-lu-arrow-icon" aria-hidden="true">→</span>
              </a>
              <a href="#contact" className="new-lu-btn-pill new-lu-btn-outline new-lu-btn-lg">
                <span>Get in Touch</span>
              </a>
            </div>

            {/* Screen switcher toggle for the Mac laptop */}
            <div className="new-lu-display-toggle-row">
              <span className="new-lu-toggle-label">Mac Screen:</span>
              <button
                type="button"
                className={`new-lu-toggle-pill ${macDisplayMode === 'illustration' ? 'is-active' : ''}`}
                onClick={() => setMacDisplayMode('illustration')}
              >
                Design Studio
              </button>
              <button
                type="button"
                className={`new-lu-toggle-pill ${macDisplayMode === 'video' ? 'is-active' : ''}`}
                onClick={() => setMacDisplayMode('video')}
              >
                Motion Graphic
              </button>
            </div>
          </div>

          {/* ── Dual Device Showcase: Mac Laptop + iPhone Side-by-Side ── */}
          <div className="new-lu-dual-devices-stage">
            
            {/* 1. Left Device: Realistic MacBook Pro Laptop */}
            <div className="new-lu-macbook-wrapper">
              <div className="new-lu-macbook-shell">
                
                {/* Top Lid / Screen Frame */}
                <div className="new-lu-mac-display-frame">
                  
                  {/* Top Notch Camera */}
                  <div className="new-lu-mac-notch">
                    <div className="new-lu-mac-camera-lens" />
                  </div>

                  {/* Mac Screen Display Content */}
                  <div className="new-lu-mac-screen">
                    {macDisplayMode === 'video' ? (
                      <video
                        src={motionGraphic}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="new-lu-mac-video-player"
                      />
                    ) : (
                      /* Exact Design Studio Artwork from Reference Image */
                      <div className="new-lu-mac-artwork-canvas">
                        <svg className="new-lu-studio-svg" viewBox="0 0 520 330" fill="none">
                          {/* Warm pastel pink/lavender canvas background */}
                          <rect width="520" height="330" fill="#FCE7F3" rx="4" />
                          
                          {/* Floating playful background squiggles & stars */}
                          <path d="M 40 80 Q 55 70, 70 80 T 100 80" stroke="#F472B6" strokeWidth="2.5" fill="none" opacity="0.6" strokeLinecap="round" />
                          <path d="M 420 60 Q 435 50, 450 60 T 480 60" stroke="#F472B6" strokeWidth="2.5" fill="none" opacity="0.6" strokeLinecap="round" />
                          <path d="M 380 270 Q 400 260, 420 270 T 460 270" stroke="#F472B6" strokeWidth="2" fill="none" opacity="0.5" strokeLinecap="round" />
                          
                          {/* Floating decorative crosses and dots */}
                          <text x="60" y="190" fill="#EC4899" fontSize="20" fontWeight="bold" opacity="0.6">+</text>
                          <text x="440" y="160" fill="#EC4899" fontSize="18" fontWeight="bold" opacity="0.6">+</text>
                          <circle cx="90" cy="130" r="5" fill="#8B5CF6" opacity="0.7" />
                          <circle cx="430" cy="210" r="4" fill="#3B82F6" opacity="0.7" />

                          {/* Center White Sticker Plaque */}
                          <g filter="url(#stickerGlow)">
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

                          {/* Desktop Monitor Screen Housing */}
                          <rect x="175" y="60" width="170" height="115" rx="8" fill="#0F172A" />
                          <rect x="180" y="65" width="160" height="105" rx="6" fill="#1E1B4B" />

                          {/* Shapes inside Monitor Screen */}
                          {/* Bright Golden Sun */}
                          <circle cx="230" cy="115" r="22" fill="#FBBF24" />
                          
                          {/* Magenta / Pink Triangle with Center White Cross */}
                          <polygon points="268,78 296,126 240,126" fill="#F43F5E" />
                          <text x="268" y="116" fill="#FFFFFF" fontSize="17" fontWeight="bold" textAnchor="middle">+</text>

                          {/* Cyan Organic Pill / Bean Shape */}
                          <path
                            d="M 265 142 C 275 132, 305 130, 302 148 C 300 162, 275 160, 265 142 Z"
                            fill="#67E8F9"
                          />

                          {/* Blue accent sphere */}
                          <circle cx="218" cy="138" r="6" fill="#6366F1" />

                          {/* Foreground UI Window / Drawing Tablet */}
                          <g transform="translate(135, 130) rotate(-6)">
                            {/* Tablet Outer Shell with Drop Shadow */}
                            <rect x="0" y="0" width="162" height="118" rx="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
                            
                            {/* Lilac Top Header Bar with window controls */}
                            <path d="M 0 10 C 0 4.5, 4.5 0, 10 0 L 152 0 C 157.5 0, 162 4.5, 162 10 L 162 26 L 0 26 Z" fill="#818CF8" />
                            <rect x="12" y="8" width="10" height="10" rx="3" fill="#FFFFFF" opacity="0.9" />
                            <rect x="28" y="8" width="10" height="10" rx="3" fill="#FFFFFF" opacity="0.9" />

                            {/* Canvas drawing surface with center registration cross */}
                            <rect x="8" y="32" width="146" height="78" rx="6" fill="#FFF1F2" />
                            <text x="81" y="78" fill="#94A3B8" fontSize="22" fontWeight="300" textAnchor="middle">+</text>
                          </g>

                          {/* Digital Stylus Pen resting across the drawing surface */}
                          <g transform="translate(255, 190) rotate(42)">
                            {/* Pen Body */}
                            <rect x="-7" y="-45" width="14" height="85" rx="5" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
                            {/* Grip Section */}
                            <rect x="-6" y="5" width="12" height="25" rx="2" fill="#334155" />
                            {/* Rocker Buttons */}
                            <rect x="-2" y="-12" width="4" height="14" rx="2" fill="#CBD5E1" />
                            {/* Pen Nib Cone */}
                            <polygon points="-5,40 5,40 0,55" fill="#1E293B" />
                            <circle cx="0" cy="54" r="1.5" fill="#94A3B8" />
                          </g>

                          <defs>
                            <filter id="stickerGlow" x="90" y="0" width="340" height="340">
                              <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#F472B6" floodOpacity="0.18" />
                            </filter>
                          </defs>
                        </svg>
                      </div>
                    )}
                  </div>
                </div>

                {/* MacBook Bottom Base / Keyboard Deck */}
                <div className="new-lu-mac-base">
                  <div className="new-lu-mac-notch-lip" />
                </div>
              </div>
            </div>

            {/* 2. Right Device: iPhone Mockup with Glowing Aura, Raccoons & Meadow */}
            <div className="new-lu-iphone-wrapper">
              
              {/* Electric Cyan Wavy Fluid Aura Background */}
              <div className="new-lu-aura-blob">
                <svg viewBox="0 0 500 500" className="new-lu-aura-svg">
                  <defs>
                    <radialGradient id="auraGlow" cx="50%" cy="45%" r="50%">
                      <stop offset="0%" stopColor="#22e3e3" stopOpacity="0.95" />
                      <stop offset="55%" stopColor="#1dd3d3" stopOpacity="0.85" />
                      <stop offset="85%" stopColor="#14b8a6" stopOpacity="0.75" />
                      <stop offset="100%" stopColor="#0d9488" stopOpacity="0.5" />
                    </radialGradient>
                    <filter id="auraGlowBlur" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="8" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>
                  <path
                    d="M410 210 C440 280, 420 370, 350 410 C280 450, 190 440, 130 390 C70 340, 60 250, 90 180 C120 110, 200 60, 290 70 C380 80, 380 140, 410 210 Z"
                    fill="url(#auraGlow)"
                    filter="url(#auraGlowBlur)"
                  />
                </svg>
              </div>

              {/* Standing iPhone Mockup */}
              <div className="new-lu-iphone-frame">
                {/* Dynamic Island */}
                <div className="new-lu-iphone-dynamic-island" />

                {/* iPhone Screen Content: Aayush's Creative Studio / App Showcase */}
                <div className="new-lu-iphone-screen">
                  
                  {/* Status Bar */}
                  <div className="new-lu-phone-status">
                    <span className="new-lu-status-time">9:41</span>
                    <div className="new-lu-status-icons">
                      <svg width="12" height="10" viewBox="0 0 16 12" fill="#111"><path d="M0 10h3v2H0zm4-3h3v5H4zm4-3h3v8H8zm4-4h3v12h-3z"/></svg>
                      <svg width="14" height="10" viewBox="0 0 24 18" fill="#111"><path d="M12 3c-4.97 0-9.27 2.11-12 5.48l12 14.52 12-14.52c-2.73-3.37-7.03-5.48-12-5.48z"/></svg>
                      <svg width="18" height="9" viewBox="0 0 24 12" fill="#111"><rect x="1" y="1" width="19" height="10" rx="3" stroke="#111" strokeWidth="1.5" fill="none"/><rect x="3" y="3" width="13" height="6" rx="1.5" fill="#111"/><rect x="21" y="4" width="2" height="4" rx="1" fill="#111"/></svg>
                    </div>
                  </div>

                  {/* Hourglass Aura Circle */}
                  <div className="new-lu-phone-aura-circle">
                    <div className="new-lu-hourglass-glow">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 22h14"></path>
                        <path d="M5 2h14"></path>
                        <path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"></path>
                        <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"></path>
                      </svg>
                    </div>
                  </div>

                  {/* Screen Content: Focus on Great Design */}
                  <h3 className="new-lu-phone-title">Time to create!</h3>
                  <p className="new-lu-phone-msg">
                    Designed <strong>7 digital products</strong> &amp; visual systems with precision this quarter.
                  </p>

                  {/* Active Design App row */}
                  <div className="new-lu-phone-app-card">
                    <div className="new-lu-phone-app-icon new-lu-figma-badge">
                      <svg width="14" height="14" viewBox="0 0 38 57" fill="none">
                        <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
                        <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
                        <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
                        <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
                        <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
                      </svg>
                    </div>
                    <div className="new-lu-phone-app-details">
                      <div className="new-lu-phone-app-name-row">
                        <span>Figma Design</span>
                        <span className="new-lu-phone-app-time">Active</span>
                      </div>
                      <div className="new-lu-phone-progress-track">
                        <div className="new-lu-phone-progress-bar" style={{ width: '88%' }} />
                      </div>
                    </div>
                  </div>

                  {/* Primary Action Button */}
                  <a href="#work" className="new-lu-phone-action-btn">
                    Explore My Work
                  </a>

                  <a href="#about" className="new-lu-phone-close-btn">
                    Learn More
                  </a>
                </div>
              </div>

              {/* Left Raccoon Mascot holding mini phone */}
              <div className="new-lu-raccoon-left">
                <svg width="105" height="105" viewBox="0 0 140 140" fill="none">
                  <path d="M25 80C10 70 5 95 15 110C25 125 45 120 40 100C35 85 30 85 25 80Z" fill="#7C6CC7" />
                  <path d="M12 90C18 92 24 90 28 85" stroke="#372F70" strokeWidth="4" strokeLinecap="round" />
                  <path d="M16 102C23 105 32 101 36 96" stroke="#372F70" strokeWidth="4" strokeLinecap="round" />
                  <path d="M22 113C30 116 38 111 41 106" stroke="#372F70" strokeWidth="4" strokeLinecap="round" />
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

              {/* Right Raccoon Mascot jumping with app tiles */}
              <div className="new-lu-raccoon-right">
                <svg width="100" height="110" viewBox="0 0 140 150" fill="none">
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
                  {/* Floating Figma Icon */}
                  <rect x="18" y="32" width="22" height="22" rx="6" fill="#F97316" />
                  <text x="29" y="48" fill="#fff" fontSize="13" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">F</text>
                  {/* Floating React Icon */}
                  <rect x="98" y="32" width="22" height="22" rx="6" fill="#0EA5E9" />
                  <text x="109" y="48" fill="#fff" fontSize="13" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">⚛</text>
                </svg>
              </div>

              {/* Rolling Grass Hill */}
              <div className="new-lu-meadow-hill">
                <svg viewBox="0 0 500 80" preserveAspectRatio="none" className="new-lu-meadow-svg">
                  <path d="M0 45 C150 15, 320 20, 500 50 L500 80 L0 80 Z" fill="#86EFAC" />
                  <path d="M0 55 C180 30, 340 35, 500 65 L500 80 L0 80 Z" fill="#4ADE80" opacity="0.4" />
                  <path d="M120 38 L122 30 L125 38" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
                  <path d="M380 42 L383 34 L386 42" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
                  <path d="M260 36 L262 28 L265 36" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
            </div>

          </div>
        </section>

        {/* ── Capabilities, Tools & Certifications Strip ── */}
        <section className="new-lu-partners-strip" aria-label="Core Capabilities and Platform Expertise">
          <div className="new-lu-partner-item">
            <svg width="20" height="20" viewBox="0 0 38 57" fill="none">
              <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
              <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
              <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
              <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
              <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
            </svg>
            <span className="new-lu-partner-text">FIGMA SYSTEMS</span>
          </div>

          <div className="new-lu-partner-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="2" />
              <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z" opacity="0.3" />
              <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" />
              <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-30 12 12)" />
            </svg>
            <span className="new-lu-partner-text">REACT &amp; NEXT.JS</span>
          </div>

          <div className="new-lu-partner-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <path d="M8 21h8M12 17v4" />
            </svg>
            <span className="new-lu-partner-text">MOTION &amp; VFX</span>
          </div>

          <div className="new-lu-partner-item">
            <div className="new-lu-cert-badge-text">
              <span className="new-lu-cert-top">DATAQUEST</span>
              <span className="new-lu-cert-bottom">AI Data Analytics</span>
            </div>
          </div>

          <div className="new-lu-partner-item">
            <div className="new-lu-cert-badge-text">
              <span className="new-lu-cert-top">ANTHROPIC</span>
              <span className="new-lu-cert-bottom">AI Fluency</span>
            </div>
          </div>

          <div className="new-lu-partner-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
            <span className="new-lu-partner-text">VISUAL SYSTEMS</span>
          </div>

          <div className="new-lu-partner-item">
            <span className="new-lu-brand-tag">AAYUSH.DESIGN</span>
          </div>
        </section>

        {/* ── Editorial Header (Aayush's Design Philosophy) ── */}
        <section className="new-lu-how-header">
          <div className="new-lu-tag-pill">
            <span>Design Philosophy</span>
          </div>

          <h2 className="new-lu-section-heading">
            Crafting clarity vs<br />
            Mindless complexity.
          </h2>

          <p className="new-lu-section-desc">
            I believe great design is invisible: it removes friction, builds trust, and makes
            the complex feel obvious. Every interface, motion curve, and visual system is built
            with intention and purpose.
          </p>
        </section>

        {/* ── Bento Grid: 5 Rich Feature Cards with Aayush's Real Portfolio ── */}
        <div className="new-lu-bento-grid">
          
          {/* ══ CARD 1: UI/UX Selected Showcase (Left Tall Card) ══ */}
          <div className="new-lu-card new-lu-card-blockers">
            <div className="new-lu-card-header">
              <h3 className="new-lu-card-title">UI / UX Design</h3>
              <p className="new-lu-card-subtitle">
                Interactive mobile &amp; web applications designed with precision systems.
              </p>
            </div>

            {/* Inner Yellow Highlight Card */}
            <div className="new-lu-focus-banner">
              <div className="new-lu-focus-info">
                <span className="new-lu-focus-title">Featured Ecosystem</span>
                <span className="new-lu-focus-time">7 Production Case Studies</span>
                <div className="new-lu-focus-app-icons">
                  <div className="new-lu-mini-icon new-lu-mini-tiktok" title="KhanaBanam">
                    <span style={{ color: '#fff', fontSize: '10px', fontWeight: 800 }}>K</span>
                  </div>
                  <div className="new-lu-mini-icon new-lu-mini-yt" title="Fitness App">
                    <span style={{ color: '#fff', fontSize: '10px', fontWeight: 800 }}>F</span>
                  </div>
                  <div className="new-lu-mini-icon new-lu-mini-insta" title="Everest Travel">
                    <span style={{ color: '#fff', fontSize: '10px', fontWeight: 800 }}>E</span>
                  </div>
                </div>
              </div>

              {/* Hand Holding Device Graphic */}
              <div className="new-lu-hand-illustration">
                <svg width="68" height="68" viewBox="0 0 80 80" fill="none">
                  <rect x="28" y="10" width="34" height="52" rx="6" fill="#1E293B" />
                  <rect x="31" y="14" width="28" height="44" rx="4" fill="#F8FAFC" />
                  <circle cx="45" cy="12" r="1.5" fill="#64748B" />
                  <path d="M15 48 C20 40, 32 38, 38 42 C40 43, 40 46, 36 47 L28 49 C24 50, 24 54, 28 54 L40 52 C42 52, 43 55, 39 56 L30 58 C26 59, 27 63, 31 63 L41 62" stroke="#FDA4AF" strokeWidth="6" strokeLinecap="round" />
                  <ellipse cx="22" cy="64" rx="10" ry="12" fill="#FDA4AF" />
                </svg>
              </div>
            </div>

            {/* List of Aayush's Projects with Interactive Sliders */}
            <div className="new-lu-blockers-list">
              {projectBlockers.map((app) => (
                <div key={app.id} className="new-lu-blocker-row" onClick={() => toggleProject(app.id)}>
                  <div className="new-lu-blocker-info">
                    <div className="new-lu-blocker-icon-title">
                      <span className="new-lu-blocker-name">{app.name}</span>
                    </div>
                    <span className="new-lu-blocker-limit">{app.limit}</span>
                  </div>

                  <div className="new-lu-slider-row">
                    <div className="new-lu-slider-track">
                      <div
                        className="new-lu-slider-fill"
                        style={{
                          width: `${app.percent}%`,
                          background: app.active ? '#111111' : '#CBD5E1',
                        }}
                      />
                      <div
                        className="new-lu-slider-thumb"
                        style={{ left: `${app.percent}%` }}
                      />
                    </div>

                    <div className="new-lu-blocker-badge-right">
                      <div className="new-lu-app-logo-badge" style={{ background: app.color }}>
                        <span style={{ color: '#fff', fontSize: '11px', fontWeight: 800 }}>
                          {app.name.charAt(0)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ══ CARD 2: Certified AI & Engineering Mastery (Middle Top Card) ══ */}
          <div className="new-lu-card new-lu-card-coins">
            <div className="new-lu-card-header">
              <h3 className="new-lu-card-title">Certified Mastery</h3>
              <p className="new-lu-card-subtitle">
                Continuous mastery across AI frameworks, interaction design, and data.
              </p>
            </div>

            {/* Golden Achievement Token Stage with Raccoon Mascot */}
            <div className="new-lu-coins-stage">
              <svg width="220" height="180" viewBox="0 0 220 180" fill="none">
                <g transform="translate(85, 30)">
                  <path d="M-15 45 C-30 40 -35 55 -25 65 C-15 75 0 70 -5 55 Z" fill="#7C6CC7" />
                  <path d="M-28 50 C-22 52 -18 50 -15 46" stroke="#372F70" strokeWidth="3" strokeLinecap="round" />
                  <path d="M-22 60 C-16 62 -10 58 -8 54" stroke="#372F70" strokeWidth="3" strokeLinecap="round" />
                  <ellipse cx="25" cy="50" rx="26" ry="22" fill="#9887EE" />
                  <ellipse cx="25" cy="53" rx="16" ry="14" fill="#C5BAFA" />
                  <circle cx="28" cy="30" r="18" fill="#9887EE" />
                  <path d="M14 16 L20 28 L10 30 Z" fill="#6956C2" />
                  <path d="M42 16 L36 28 L46 30 Z" fill="#6956C2" />
                  <path d="M16 20 L20 27 L13 28 Z" fill="#FFB7B2" />
                  <path d="M40 20 L37 27 L43 28 Z" fill="#FFB7B2" />
                  <path d="M12 32 C12 26 44 26 44 32 C44 40 38 42 28 42 C18 42 12 40 12 32 Z" fill="#3D327B" />
                  <path d="M17 32 C19 35 22 35 24 32" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
                  <path d="M32 32 C34 35 37 35 39 32" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
                  <ellipse cx="28" cy="38" rx="4.5" ry="3.5" fill="#FFFFFF" />
                  <ellipse cx="28" cy="36.5" rx="1.8" ry="1.2" fill="#111111" />
                </g>

                {/* Big Golden Credential Medallion */}
                <g transform="translate(45, 80)">
                  <ellipse cx="25" cy="40" rx="26" ry="26" fill="#F59E0B" />
                  <ellipse cx="25" cy="40" rx="22" ry="22" fill="#FBBF24" />
                  <ellipse cx="25" cy="40" rx="18" ry="18" fill="#FDE047" />
                  <text x="25" y="46" fill="#B45309" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">AI</text>
                </g>

                {/* Stack of gold credential disks */}
                <g transform="translate(100, 105)">
                  <ellipse cx="40" cy="50" rx="42" ry="14" fill="#D97706" />
                  <ellipse cx="40" cy="46" rx="42" ry="14" fill="#F59E0B" />
                  <ellipse cx="40" cy="42" rx="38" ry="11" fill="#FBBF24" />
                  <ellipse cx="40" cy="38" rx="42" ry="14" fill="#D97706" />
                  <ellipse cx="40" cy="34" rx="42" ry="14" fill="#F59E0B" />
                  <ellipse cx="40" cy="30" rx="38" ry="11" fill="#FBBF24" />
                  <ellipse cx="40" cy="26" rx="42" ry="14" fill="#D97706" />
                  <ellipse cx="40" cy="22" rx="42" ry="14" fill="#F59E0B" />
                  <ellipse cx="40" cy="18" rx="38" ry="11" fill="#FBBF24" />
                  <ellipse cx="40" cy="14" rx="42" ry="14" fill="#D97706" />
                  <ellipse cx="40" cy="10" rx="42" ry="14" fill="#F59E0B" />
                  <ellipse cx="40" cy="6" rx="38" ry="11" fill="#FDE047" />
                  <ellipse cx="40" cy="6" rx="30" ry="8" fill="#FEF08A" />
                </g>

                {/* Sparkles */}
                <path d="M40 70 L42 65 L44 70 L49 72 L44 74 L42 79 L40 74 L35 72 Z" fill="#FDE047" />
                <path d="M190 95 L191 91 L193 95 L197 96 L193 97 L191 101 L190 97 L186 96 Z" fill="#FDE047" />
              </svg>
            </div>
          </div>

          {/* ══ CARD 3: Core Disciplines (Right Top Card) ══ */}
          <div className="new-lu-card new-lu-card-challenges">
            <div className="new-lu-card-header">
              <h3 className="new-lu-card-title">Disciplines</h3>
              <p className="new-lu-card-subtitle">
                From interaction design to high-impact motion and full-stack execution.
              </p>
            </div>

            {/* 3 Discipline Cards */}
            <div className="new-lu-challenges-row">
              
              {/* Discipline 1: UI / UX */}
              <div className="new-lu-challenge-item new-lu-challenge-purple">
                <div className="new-lu-challenge-top">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                </div>
                <div className="new-lu-challenge-bottom">
                  <span className="new-lu-challenge-tag">7 Projects</span>
                  <span className="new-lu-challenge-name">UI / UX</span>
                </div>
              </div>

              {/* Discipline 2: Motion Graphic */}
              <div className="new-lu-challenge-item new-lu-challenge-peach">
                <div className="new-lu-challenge-top">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
                <div className="new-lu-challenge-bottom">
                  <span className="new-lu-challenge-tag">9 Projects</span>
                  <span className="new-lu-challenge-name">Motion</span>
                </div>
              </div>

              {/* Discipline 3: Photography */}
              <div className="new-lu-challenge-item new-lu-challenge-cyan">
                <div className="new-lu-challenge-top">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                    <circle cx="12" cy="13" r="4" />
                  </svg>
                </div>
                <div className="new-lu-challenge-bottom">
                  <span className="new-lu-challenge-tag">24 Works</span>
                  <span className="new-lu-challenge-name">Visuals</span>
                </div>
              </div>

            </div>
          </div>

          {/* ══ CARD 4: Impact & Delivery (Middle Bottom Card) ══ */}
          <div className="new-lu-card new-lu-card-goals">
            <div className="new-lu-card-header">
              <h3 className="new-lu-card-title">Impact &amp; Delivery</h3>
              <p className="new-lu-card-subtitle">
                Clear outcomes delivered across web, mobile, and digital brands.
              </p>
            </div>

            <div className="new-lu-goals-box">
              <p className="new-lu-goals-stat-text">
                Shipped <strong>65+ digital products &amp; visual assets</strong> across design, motion &amp; code.
              </p>

              {/* Category Pills */}
              <div className="new-lu-goals-pills-row">
                <div className="new-lu-goal-pill new-lu-pill-blue">
                  <span className="new-lu-goal-emoji">🎨</span>
                  <span className="new-lu-goal-name">UI / UX</span>
                  <span className="new-lu-goal-hours">7 Works</span>
                </div>

                <div className="new-lu-goal-pill new-lu-pill-peach">
                  <span className="new-lu-goal-emoji">⚡</span>
                  <span className="new-lu-goal-name">Motion</span>
                  <span className="new-lu-goal-hours">9 Works</span>
                </div>

                <div className="new-lu-goal-pill new-lu-pill-green">
                  <span className="new-lu-goal-emoji">📸</span>
                  <span className="new-lu-goal-name">Visuals</span>
                  <span className="new-lu-goal-hours">24 Works</span>
                </div>
              </div>
            </div>
          </div>

          {/* ══ CARD 5: Client Collaboration (Right Bottom Card) ══ */}
          <div className="new-lu-card new-lu-card-community">
            <div className="new-lu-card-header">
              <h3 className="new-lu-card-title">Collaboration</h3>
              <p className="new-lu-card-subtitle">
                Working with founders, creative directors, and cross-functional teams.
              </p>
            </div>

            {/* Collaborative Partners list */}
            <div className="new-lu-community-list">
              <div className="new-lu-community-row">
                <div className="new-lu-user-info">
                  <div className="new-lu-avatar-ring new-lu-avatar-1">
                    <span className="new-lu-avatar-init">P</span>
                  </div>
                  <span className="new-lu-user-name">Product Teams</span>
                </div>
                <span className="new-lu-user-time">Design Systems</span>
              </div>

              <div className="new-lu-community-row">
                <div className="new-lu-user-info">
                  <div className="new-lu-avatar-ring new-lu-avatar-2">
                    <span className="new-lu-avatar-init">F</span>
                  </div>
                  <span className="new-lu-user-name">Tech Founders</span>
                </div>
                <span className="new-lu-user-time">MVP Launch</span>
              </div>

              <div className="new-lu-community-row">
                <div className="new-lu-user-info">
                  <div className="new-lu-avatar-ring new-lu-avatar-3">
                    <span className="new-lu-avatar-init">A</span>
                  </div>
                  <span className="new-lu-user-name">Agencies</span>
                </div>
                <span className="new-lu-user-time">Motion &amp; 3D</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
