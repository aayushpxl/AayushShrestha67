import React, { useEffect, useState } from 'react';
import './ReelUp.css';
import PlayingCardDeck from '../../components/PlayingCardDeck/PlayingCardDeck';
import InterestsCarousel from '../../components/InterestsCarousel/InterestsCarousel';
import CreativeContactButton from '../../components/CreativeContact/CreativeContactButton';
import StayInTouchForm from '../../components/CreativeContact/StayInTouchForm';
import { CONTACT_EMAIL } from '../../config/contact';
// import { MusicPlayer } from '../../components/ui/music-player';
import avatarOguz from '../../assets/avatar-oguz.png';

// 4 Minimal Editorial Portfolio Categories
const CATEGORY_CARDS = [
  {
    id: 'uiux',
    number: '01',
    kicker: 'DESIGN',
    title: 'UI/UX & Product Design',
    description: 'Designing interfaces and creating thoughtful digital experiences.',
    subcategories: ['UI Design', 'UX Research', 'Wireframing', 'Prototyping', 'Product Design'],
  },
  {
    id: 'web',
    number: '02',
    kicker: 'ENGINEERING',
    title: 'Web & Full-Stack Development',
    description: 'Building websites, applications, and functional digital products.',
    subcategories: ['Frontend', 'Backend', 'Full-Stack', 'React', 'Node.js'],
  },
  {
    id: 'ai',
    number: '03',
    kicker: 'INTELLIGENCE',
    title: 'AI & Machine Learning',
    description: 'Exploring ideas through artificial intelligence and experimental projects.',
    subcategories: ['Machine Learning', 'Computer Vision', 'AI Applications', 'Prototypes'],
  },
  {
    id: 'visuals',
    number: '04',
    kicker: 'VISUALS',
    title: 'Content & Visual Creation',
    description: 'Creating visual stories, digital content, and creative experiments.',
    subcategories: ['Photography', 'Video Editing', 'Content Creation', 'Visual Storytelling'],
  },
];

function CategoryIllustration({ id }) {
  if (id === 'uiux') {
    return (
      <svg className="cat-svg cat-svg-uiux" viewBox="0 0 220 112" fill="none" aria-hidden="true">
        {/* Back wireframe / canvas panel */}
        <g className="svg-layer-back">
          <rect x="18" y="14" width="124" height="80" rx="6" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.2" />
          <rect x="18" y="14" width="124" height="14" rx="6" fill="#dbeafe" />
          <line x1="18" y1="28" x2="142" y2="28" stroke="#93c5fd" strokeWidth="1.1" />
          {/* Sidebar wireframe */}
          <line x1="48" y1="28" x2="48" y2="94" stroke="#bfdbfe" strokeWidth="1.1" />
          <line x1="25" y1="38" x2="41" y2="38" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round" />
          <line x1="25" y1="46" x2="38" y2="46" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
          <line x1="25" y1="54" x2="40" y2="54" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
          {/* Wireframe placeholder block */}
          <rect x="56" y="36" width="38" height="28" rx="3" fill="#ffffff" stroke="#93c5fd" strokeWidth="1.1" strokeDasharray="3 2" />
        </g>

        {/* Front miniature product interface */}
        <g className="svg-layer-front">
          {/* Subtle offset depth shadow */}
          <rect x="86" y="27" width="116" height="72" rx="7" fill="#0f172a" fillOpacity="0.05" />
          <rect x="84" y="25" width="116" height="72" rx="7" fill="#ffffff" stroke="#1e293b" strokeWidth="1.25" />

          {/* Header bar with active tab + user status dot */}
          <line x1="84" y1="40" x2="200" y2="40" stroke="#e2e8f0" strokeWidth="1.1" />
          <rect x="92" y="30" width="26" height="6" rx="2" fill="#dbeafe" />
          <rect x="122" y="30" width="18" height="6" rx="2" fill="#f1f5f9" />
          <circle cx="189" cy="33" r="3" fill="#2563eb" />

          {/* Highlighted UI card with selection handles */}
          <rect x="92" y="46" width="60" height="28" rx="4" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.1" />
          <rect x="90" y="44" width="4" height="4" rx="0.8" fill="#ffffff" stroke="#2563eb" strokeWidth="1" />
          <rect x="150" y="44" width="4" height="4" rx="0.8" fill="#ffffff" stroke="#2563eb" strokeWidth="1" />
          <rect x="90" y="72" width="4" height="4" rx="0.8" fill="#ffffff" stroke="#2563eb" strokeWidth="1" />
          <rect x="150" y="72" width="4" height="4" rx="0.8" fill="#ffffff" stroke="#2563eb" strokeWidth="1" />
          <line x1="98" y1="54" x2="128" y2="54" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" />
          <line x1="98" y1="61" x2="142" y2="61" stroke="#93c5fd" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="98" y1="67" x2="122" y2="67" stroke="#bfdbfe" strokeWidth="1.8" strokeLinecap="round" />

          {/* Right control stack: active toggle + blue CTA button */}
          <rect x="160" y="46" width="32" height="12" rx="6" fill="#2563eb" />
          <circle cx="186" cy="52" r="4" fill="#ffffff" />
          <rect x="160" y="63" width="32" height="11" rx="3" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1" />

          {/* Bottom primary action row */}
          <rect x="92" y="81" width="44" height="10" rx="3" fill="#2563eb" />
          <line x1="101" y1="86" x2="127" y2="86" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="142" y="81" width="50" height="10" rx="3" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
        </g>
      </svg>
    );
  }

  if (id === 'web') {
    return (
      <svg className="cat-svg cat-svg-web" viewBox="0 0 220 112" fill="none" aria-hidden="true">
        {/* Dark charcoal code editor / terminal window */}
        <g className="svg-layer-back">
          <rect x="16" y="13" width="136" height="84" rx="6" fill="#18181b" stroke="#334155" strokeWidth="1.2" />
          {/* Terminal top bar */}
          <path d="M16 19C16 15.6863 18.6863 13 22 13H146C149.314 13 152 15.6863 152 19V27H16V19Z" fill="#0f172a" />
          <line x1="16" y1="27" x2="152" y2="27" stroke="#334155" strokeWidth="1" />
          <circle cx="25" cy="20" r="2" fill="#475569" />
          <circle cx="32" cy="20" r="2" fill="#64748b" />
          <circle cx="39" cy="20" r="2" fill="#38bdf8" />
          <rect x="50" y="17.5" width="34" height="5" rx="2.5" fill="#1e293b" />

          {/* Syntax-highlighted code lines (blue, cyan, muted violet, slate) */}
          <line x1="25" y1="37" x2="39" y2="37" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" />
          <line x1="44" y1="37" x2="72" y2="37" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
          <line x1="77" y1="37" x2="94" y2="37" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />

          <line x1="33" y1="47" x2="55" y2="47" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
          <line x1="60" y1="47" x2="98" y2="47" stroke="#e2e8f0" strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" />

          <line x1="33" y1="57" x2="49" y2="57" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
          <line x1="54" y1="57" x2="86" y2="57" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" />

          <line x1="33" y1="67" x2="66" y2="67" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
          <line x1="71" y1="67" x2="90" y2="67" stroke="#475569" strokeWidth="2" strokeLinecap="round" />

          <line x1="25" y1="77" x2="43" y2="77" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" />
          <line x1="48" y1="77" x2="78" y2="77" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />

          {/* Mini terminal prompt indicator */}
          <path d="M25 87 L29 89.5 L25 92" stroke="#38bdf8" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="33" y1="89.5" x2="56" y2="89.5" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" />
        </g>

        {/* Connected live browser preview */}
        <g className="svg-layer-front">
          <path d="M114 56 H125" stroke="#38bdf8" strokeWidth="1.3" strokeDasharray="3 2" />
          <rect x="123" y="34" width="82" height="63" rx="6" fill="#0f172a" fillOpacity="0.06" />
          <rect x="121" y="32" width="82" height="63" rx="6" fill="#ffffff" stroke="#1e293b" strokeWidth="1.25" />

          {/* Browser chrome */}
          <path d="M121 38C121 34.6863 123.686 32 127 32H197C200.314 32 203 34.6863 203 38V44H121V38Z" fill="#eff6ff" />
          <line x1="121" y1="44" x2="203" y2="44" stroke="#dbeafe" strokeWidth="1.1" />
          <circle cx="128" cy="38" r="2" fill="#2563eb" />
          <rect x="135" y="35.5" width="44" height="5" rx="2.5" fill="#dbeafe" />

          {/* Mini rendered web app UI */}
          <rect x="128" y="50" width="68" height="17" rx="3" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1" />
          <rect x="133" y="55" width="26" height="4" rx="2" fill="#2563eb" />
          <rect x="133" y="61" width="16" height="2.5" rx="1.25" fill="#60a5fa" />
          <rect x="174" y="54" width="16" height="9" rx="2" fill="#2563eb" />

          <rect x="128" y="72" width="32" height="16" rx="3" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
          <rect x="164" y="72" width="32" height="16" rx="3" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
          <line x1="133" y1="78" x2="152" y2="78" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="169" y1="78" x2="188" y2="78" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (id === 'ai') {
    return (
      <svg className="cat-svg cat-svg-ai" viewBox="0 0 220 112" fill="none" aria-hidden="true">
        {/* Subtle geometric architecture frame */}
        <rect x="30" y="14" width="160" height="84" rx="10" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3 3" />

        {/* Pale blue & muted indigo neural connection lines */}
        <g className="svg-layer-back" strokeWidth="1.25">
          {/* Input to hidden */}
          <line x1="50" y1="30" x2="110" y2="26" stroke="#dbeafe" />
          <line x1="50" y1="30" x2="110" y2="56" stroke="#93c5fd" />
          <line x1="50" y1="30" x2="110" y2="86" stroke="#e2e8f0" />

          <line x1="50" y1="56" x2="110" y2="26" stroke="#c7d2fe" />
          <line x1="50" y1="56" x2="110" y2="56" stroke="#2563eb" strokeWidth="1.45" />
          <line x1="50" y1="56" x2="110" y2="86" stroke="#c7d2fe" />

          <line x1="50" y1="82" x2="110" y2="26" stroke="#e2e8f0" />
          <line x1="50" y1="82" x2="110" y2="56" stroke="#93c5fd" />
          <line x1="50" y1="82" x2="110" y2="86" stroke="#dbeafe" />

          {/* Hidden to output */}
          <line x1="110" y1="26" x2="170" y2="42" stroke="#c7d2fe" />
          <line x1="110" y1="26" x2="170" y2="70" stroke="#e2e8f0" />
          <line x1="110" y1="56" x2="170" y2="42" stroke="#6366f1" strokeWidth="1.35" />
          <line x1="110" y1="56" x2="170" y2="70" stroke="#2563eb" strokeWidth="1.45" />
          <line x1="110" y1="86" x2="170" y2="42" stroke="#e2e8f0" />
          <line x1="110" y1="86" x2="170" y2="70" stroke="#93c5fd" />
        </g>

        {/* Input & outer hidden nodes */}
        <g className="svg-layer-nodes">
          <circle cx="50" cy="30" r="5.5" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.3" />
          <circle cx="50" cy="56" r="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.4" />
          <circle cx="50" cy="82" r="5.5" fill="#eef2ff" stroke="#6366f1" strokeWidth="1.3" />

          <circle cx="110" cy="26" r="6" fill="#eef2ff" stroke="#6366f1" strokeWidth="1.3" />
          <circle cx="110" cy="86" r="6" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.3" />
        </g>

        {/* Focal central node & output nodes */}
        <g className="svg-layer-front">
          {/* Central emphasized node */}
          <circle cx="110" cy="56" r="14" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.1" />
          <circle cx="110" cy="56" r="9" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.3" />
          <circle cx="110" cy="56" r="4.5" fill="#2563eb" />

          {/* Output nodes (muted violet-indigo & blue) */}
          <rect x="161" y="33" width="18" height="18" rx="5" fill="#f5f3ff" stroke="#8b5cf6" strokeWidth="1.25" />
          <circle cx="170" cy="42" r="3" fill="#6366f1" />

          <rect x="161" y="61" width="18" height="18" rx="5" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.3" />
          <circle cx="170" cy="70" r="3" fill="#2563eb" />
        </g>
      </svg>
    );
  }

  return (
    <svg className="cat-svg cat-svg-visuals" viewBox="0 0 220 112" fill="none" aria-hidden="true">
      {/* Back filmstrip frame */}
      <g className="svg-layer-back">
        <rect x="24" y="13" width="112" height="68" rx="6" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.2" />
        <rect x="24" y="13" width="13" height="68" rx="4" fill="#dbeafe" />
        <line x1="37" y1="13" x2="37" y2="81" stroke="#93c5fd" strokeWidth="1" />
        <rect x="28" y="20" width="5" height="6" rx="1" fill="#ffffff" />
        <rect x="28" y="34" width="5" height="6" rx="1" fill="#ffffff" />
        <rect x="28" y="48" width="5" height="6" rx="1" fill="#ffffff" />
        <rect x="28" y="62" width="5" height="6" rx="1" fill="#ffffff" />
      </g>

      {/* Front layered media frame + timeline bar */}
      <g className="svg-layer-front">
        <rect x="74" y="19" width="118" height="64" rx="6" fill="#0f172a" fillOpacity="0.05" />
        <rect x="72" y="17" width="118" height="64" rx="6" fill="#ffffff" stroke="#1e293b" strokeWidth="1.25" />

        {/* Sky & composition scene */}
        <rect x="78" y="23" width="106" height="52" rx="3.5" fill="#eff6ff" />
        {/* Restrained warm amber sun / focal accent */}
        <circle cx="102" cy="39" r="8" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.15" />
        {/* Layered horizon ridges */}
        <path d="M78 75 L108 50 L132 65 L154 46 L184 75 Z" fill="#dbeafe" />
        <path d="M78 75 L116 58 L142 75 Z" fill="#93c5fd" />
        <path d="M126 75 L156 51 L184 75 Z" fill="#64748b" fillOpacity="0.35" />

        {/* Compact video play badge */}
        <circle cx="171" cy="34" r="7" fill="#2563eb" />
        <polygon points="169.5,31.2 174.5,34 169.5,36.8" fill="#ffffff" />

        {/* Minimal video-editing timeline strip below */}
        <rect x="24" y="88" width="166" height="12" rx="3.5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.1" />
        <rect x="28" y="91" width="44" height="6" rx="1.5" fill="#dbeafe" stroke="#93c5fd" strokeWidth="0.8" />
        <rect x="75" y="91" width="56" height="6" rx="1.5" fill="#2563eb" />
        <rect x="134" y="91" width="34" height="6" rx="1.5" fill="#fef3c7" stroke="#f59e0b" strokeWidth="0.8" />
        {/* Playhead scrubber */}
        <line x1="108" y1="84" x2="108" y2="103" stroke="#1e293b" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="108" cy="84" r="2" fill="#2563eb" />
      </g>
    </svg>
  );
}

// Queue playlist (preserved for when floating MusicPlayer is re-enabled)
/*
const MUSIC_QUEUE = [
  {
    id: '1',
    title: 'Starboy',
    artist: 'The Weeknd',
    album: 'Starboy',
    artwork: '/assets/images/music-player/cover.jpg',
    duration: 267,
    url: '/assets/audio/song.mp3',
  },
  {
    id: '2',
    title: 'Believer',
    artist: 'Imagine Dragons',
    album: 'Evolve',
    artwork: '/assets/images/music-player/cover2.jpg',
    duration: 190,
    url: '/assets/audio/song2.mp3',
  },
];
*/

const PERSONAL_INTERESTS = [
  {
    id: 'camping',
    title: 'Camping',
    description: 'Somehow, sleeping outside and calling it a holiday makes perfect sense to me.',
    highlights: ['Tents & campfires', 'Outdoor stays', 'Getting away'],
  },
  {
    id: 'trekking',
    title: 'Trekking',
    description: 'I enjoy exploring new trails, finding new places, and occasionally questioning why I decided to walk that far.',
    highlights: ['Mountain trails', 'New places', 'Long walks'],
  },
  {
    id: 'fishing',
    title: 'Fishing',
    description: 'Mostly waiting, occasionally catching something. Still a pretty good way to spend the day.',
    highlights: ['Fishing trips', 'Quiet moments', 'Patience required'],
  },
  {
    id: 'photography',
    title: 'Photography',
    description: "I'll stop for a good view, take way too many photos, and tell myself I'll organise them later.",
    highlights: ['Travel photography', 'Landscapes', 'Visual stories'],
  },
  {
    id: 'chess',
    title: 'Chess',
    description: "I like thinking a few moves ahead. Doesn't mean those moves are always good.",
    highlights: ['Strategy', 'Problem solving', 'Checkmate (sometimes)'],
  },
  {
    id: 'collecting-exploring',
    title: 'Collecting & Exploring',
    description: 'I find interesting things, get curious about random stuff, and somehow end up with another collection.',
    highlights: ['Collecting things', 'Random discoveries', 'Exploring interests'],
  },
];

const BRAND_ITEMS = [
  { name: 'HEIRESS', className: 'brand-heiress' },
  { name: 'TOZO', className: 'brand-tozo' },
  { name: 'HELL BABES', className: 'brand-hellbabes' },
  { name: 'cocokind', className: 'brand-cocokind' },
  { name: 'Oxyfresh', className: 'brand-oxyfresh' },
  { name: 'DOT & KEY', className: 'brand-dotkey' },
  { name: 'Shyaway', className: 'brand-shyaway' },
  { name: 'AMAZING LACE', className: 'brand-amazinglace' },
];

export default function ReelUp({ onOpenUIUXPage, onOpenCategory }) {
  const [isMarqueePaused, setIsMarqueePaused] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMobileMenuOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const handleCardClick = (id) => {
    if (onOpenCategory) {
      onOpenCategory(id);
    } else if (id === 'uiux' && onOpenUIUXPage) {
      onOpenUIUXPage();
    } else {
      window.location.assign(`#${id}`);
    }
  };

  const scrollToSection = (e, selectors) => {
    if (e) e.preventDefault();
    setIsMobileMenuOpen(false);
    for (const selector of selectors) {
      const target = document.querySelector(selector);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
  };

  return (
    <div className="reelup-page">
      {/* ─────────────────────────────────────────────────────────────
          TOP-RIGHT FLOATING MUSIC PLAYER (Hidden for now as requested)
      ───────────────────────────────────────────────────────────── */}
      {/* 
      <aside className="reelup-music-player-anchor" aria-label="Music Player Widget">
        <div className="reelup-music-player-wrapper">
          <MusicPlayer
            currentTrack={MUSIC_QUEUE[0]}
            queue={MUSIC_QUEUE}
            currentIndex={0}
            autoPlay={false}
            initialCollapsed={false}
            className="w-full"
          />
        </div>
      </aside>
      */}

      {/* ─────────────────────────────────────────────────────────────
          1. NAVBAR
      ───────────────────────────────────────────────────────────── */}
      <nav className="reelup-navbar">
        <div className="reelup-container reelup-navbar-inner">
          <a
            href="#hero"
            className="reelup-logo"
            onClick={(e) => scrollToSection(e, ['#hero'])}
          >
            <div className="reelup-logo-icon">
              {/* Minimal Monogram Mark */}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 4L4 20h3.5l1.6-3.5h5.8L16.5 20H20L12 4z" fill="#ffffff" stroke="none" />
                <path d="M10.2 13.5L12 9.4l1.8 4.1h-3.6z" fill="#09090b" stroke="none" />
              </svg>
            </div>
            <span>Aayush Shrestha</span>
          </a>

          <ul className="reelup-nav-links">
            <li>
              <a
                href="#eco-products"
                className="reelup-nav-link"
                onClick={(e) => scrollToSection(e, ['#work', '#eco-products'])}
              >
                Work
              </a>
            </li>
            <li>
              <a
                href="#interest"
                className="reelup-nav-link"
                onClick={(e) => scrollToSection(e, ['#interest', '.reelup-testimonial-section'])}
              >
                Interest
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="reelup-nav-link"
                onClick={(e) => scrollToSection(e, ['#about', '.oguz-intro-section'])}
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#journal"
                className="reelup-nav-link"
                onClick={(e) => scrollToSection(e, ['#journal', '.reelup-blog-section'])}
              >
                Journal
              </a>
            </li>
          </ul>

          <div className="reelup-nav-actions">
            <button
              type="button"
              className="reelup-btn-link"
              onClick={(e) => scrollToSection(e, ['#contact', '.reelup-footer'])}
            >
              Let&apos;s Talk
            </button>
            <a
              href="#eco-products"
              className="reelup-btn-primary"
              onClick={(e) => scrollToSection(e, ['#work', '#eco-products'])}
            >
              Explore Work
            </a>
            <button
              type="button"
              className={`reelup-menu-toggle${isMobileMenuOpen ? ' is-open' : ''}`}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-side-nav"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            >
              {isMobileMenuOpen ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Compact Mobile Side Navigation Menu */}
      <div
        className={`reelup-mobile-backdrop${isMobileMenuOpen ? ' is-open' : ''}`}
        onClick={() => setIsMobileMenuOpen(false)}
        aria-hidden="true"
      />
      <aside
        id="mobile-side-nav"
        className={`reelup-mobile-drawer${isMobileMenuOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="reelup-mobile-drawer-head">
          <span className="reelup-mobile-drawer-kicker">NAVIGATE</span>
          <span className="reelup-mobile-drawer-pill">
            <span className="reelup-mobile-pill-dot" aria-hidden="true" />
            Portfolio
          </span>
        </div>

        <ul className="reelup-mobile-nav-list">
          <li>
            <a
              href="#eco-products"
              className="reelup-mobile-nav-link"
              onClick={(e) => scrollToSection(e, ['#work', '#eco-products'])}
            >
              <span className="reelup-mobile-nav-left">
                <span className="reelup-mobile-nav-num">01</span>
                <span>Work</span>
              </span>
              <span className="reelup-mobile-nav-arrow" aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a
              href="#interest"
              className="reelup-mobile-nav-link"
              onClick={(e) => scrollToSection(e, ['#interest', '.reelup-testimonial-section'])}
            >
              <span className="reelup-mobile-nav-left">
                <span className="reelup-mobile-nav-num">02</span>
                <span>Interest</span>
              </span>
              <span className="reelup-mobile-nav-arrow" aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="reelup-mobile-nav-link"
              onClick={(e) => scrollToSection(e, ['#about', '.oguz-intro-section'])}
            >
              <span className="reelup-mobile-nav-left">
                <span className="reelup-mobile-nav-num">03</span>
                <span>About</span>
              </span>
              <span className="reelup-mobile-nav-arrow" aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a
              href="#journal"
              className="reelup-mobile-nav-link"
              onClick={(e) => scrollToSection(e, ['#journal', '.reelup-blog-section'])}
            >
              <span className="reelup-mobile-nav-left">
                <span className="reelup-mobile-nav-num">04</span>
                <span>Journal</span>
              </span>
              <span className="reelup-mobile-nav-arrow" aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>

        <div className="reelup-mobile-drawer-actions">
          <button
            type="button"
            className="reelup-mobile-talk-btn"
            onClick={(e) => scrollToSection(e, ['#contact', '.reelup-footer'])}
          >
            <span>Let&apos;s Talk</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </aside>

      {/* ─────────────────────────────────────────────────────────────
          2. HERO SECTION
          Vertical Hierarchy: Headline → Overlapping Cards Arc → Description → CTA Buttons
      ───────────────────────────────────────────────────────────── */}
      <section id="hero" className="reelup-hero">
        <div className="reelup-container">
          {/* 1. Large Centered Headline at the top */}
          <h1 className="reelup-hero-title">
            Some Things I've Been<br />
            Working On Lately
          </h1>

          {/* 2. Custom Playing-Card Deck Fan directly beneath the headline */}
          <PlayingCardDeck />

          {/* 3. Supporting Description underneath the cards */}
          <p className="reelup-hero-subtitle">
            Designing interfaces, building websites, exploring new ideas, capturing moments &amp; more – A little bit of everything I enjoy creating.
          </p>

          {/* 4. Two CTA Buttons underneath the description */}
          <div className="reelup-hero-ctas">
            <a
              href="#eco-products"
              className="reelup-btn-primary"
              onClick={(e) => scrollToSection(e, ['#work', '#eco-products'])}
            >
              Explore My Work
            </a>
            <CreativeContactButton
              href="#contact"
              label="Let's Talk"
              hoverLabel="Stay in Touch"
              variant="light"
              size="md"
              onClick={(e) => scrollToSection(e, ['#contact', '.reelup-footer'])}
            />
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. LOGO TICKER / BRAND MARQUEE
      ───────────────────────────────────────────────────────────── */}
      <section className="reelup-brands-strip" aria-label="Featured brands">
        <div
          className="reelup-marquee-viewport"
          onTouchStart={() => setIsMarqueePaused(true)}
          onTouchEnd={() => setIsMarqueePaused(false)}
          onTouchCancel={() => setIsMarqueePaused(false)}
          onPointerDown={() => setIsMarqueePaused(true)}
          onPointerUp={() => setIsMarqueePaused(false)}
          onPointerCancel={() => setIsMarqueePaused(false)}
          onContextMenu={(e) => e.preventDefault()}
        >
          <div className={`reelup-marquee-track${isMarqueePaused ? ' is-paused' : ''}`}>
            <div className="reelup-marquee-group">
              {BRAND_ITEMS.map((brand) => (
                <span key={brand.name} className={`reelup-brand-item ${brand.className}`}>
                  {brand.name}
                </span>
              ))}
            </div>
            <div className="reelup-marquee-group" aria-hidden="true">
              {BRAND_ITEMS.map((brand) => (
                <span key={`${brand.name}-dup`} className={`reelup-brand-item ${brand.className}`}>
                  {brand.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. INTRO SECTION (Exact Recreation of Reference)
          Avatar → "Hi, I'm Oguz 🤘" → "Building digital products..." → Bio
      ───────────────────────────────────────────────────────────── */}
      <section className="oguz-intro-section">
        <div className="oguz-intro-container">
          {/* Avatar with soft blue circular backdrop */}
          <div className="oguz-avatar-wrapper">
            <img
              src={avatarOguz}
              alt="Oguz Avatar"
              className="oguz-avatar-img"
              loading="lazy"
            />
          </div>

          {/* Friendly Greeting */}
          <div className="oguz-greeting">
            <span>Hi, I'm Aayush</span>
            <span className="oguz-greeting-emoji" role="img" aria-label="waving hand">👋</span>
          </div>

          {/* Large Bold Headline */}
          <h2 className="oguz-headline">
            Designing{' '}
            <span className="oguz-digital-wrapper">
              things,
              <svg
                className="oguz-digital-underline"
                viewBox="0 0 100 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 11 C 30 2, 70 2, 98 9"
                  stroke="#bfe5f7"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <br />
            building things, and<br />
            figuring things out.
          </h2>

          {/* Subtitle / Bio Description */}
          <p className="oguz-description">
            I&apos;m a creative developer and designer in Nepal.<br />
            I work across UI/UX, web, and visual experiments,<br />
            photography, and new ideas.
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. SECTION: "Access to high- Quality, Eco-Friendly products and services"
      ───────────────────────────────────────────────────────────── */}
      <section className="eco-section" id="eco-products">
        <div className="eco-container">
          <div className="eco-header">
            <div className="eco-title-group">
              <h2 className="eco-headline">
                <span className="eco-title-light">A Collection of Things</span>
                <br />
                <span className="eco-title-bold">I&apos;ve Designed,</span>{' '}
                <span className="eco-title-light">Built,</span>
                <br />
                <span className="eco-title-light">and Created</span>
              </h2>
            </div>
          </div>

          {/* 4 Minimal Editorial Category Cards */}
          <div className="creative-exhibition-grid">
            {CATEGORY_CARDS.map((card) => (
              <a
                key={card.id}
                href={`#${card.id}`}
                className="editorial-cat-card"
                onClick={(e) => {
                  e.preventDefault();
                  handleCardClick(card.id);
                }}
                aria-label={`Explore ${card.title}`}
              >
                {/* 1. Category Number + Label + Subtle Arrow */}
                <div className="editorial-cat-top">
                  <div className="editorial-cat-meta">
                    <span className="editorial-cat-num">{card.number}</span>
                    <span className="editorial-cat-sep">—</span>
                    <span className="editorial-cat-kicker">{card.kicker}</span>
                  </div>
                  <span className="editorial-cat-arrow" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </span>
                </div>

                {/* 2. Compact Abstract Vector Illustration */}
                <div className="editorial-cat-illustration">
                  <CategoryIllustration id={card.id} />
                </div>

                {/* 3 & 4. Category Title + Short Description */}
                <div className="editorial-cat-body">
                  <h3 className="editorial-cat-title">{card.title}</h3>
                  <p className="editorial-cat-desc">{card.description}</p>
                </div>

                {/* 5. Understated Subcategory Text Labels */}
                <div className="editorial-cat-subs">
                  {card.subcategories.map((sub, idx) => (
                    <React.Fragment key={sub}>
                      <span className="editorial-cat-sub">{sub}</span>
                      {idx < card.subcategories.length - 1 && (
                        <span className="editorial-cat-dot" aria-hidden="true">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. CERTIFICATIONS SECTION
      ───────────────────────────────────────────────────────────── */}
      <section className="reelup-benchmarks-section" id="certificates">
        <div className="reelup-container">
          <span className="reelup-section-badge">CERTIFICATIONS</span>
          <h2 className="reelup-section-title">
            Learning, Growing &amp;<br />
            Building My Skills
          </h2>

          <div className="reelup-shopify-pill">
            <span>A collection of courses and certifications I&apos;ve earned</span>
          </div>

          <div className="reelup-benchmarks-grid">
            <a
              href="https://app.dataquest.io/view_cert/6H149P49GMEWKO4OXKHB"
              target="_blank"
              rel="noopener noreferrer"
              className="reelup-benchmark-card"
              aria-label="Using AI to Work with Data certificate issued by Dataquest"
            >
              <div className="reelup-benchmark-icon-dot dot-coral" />
              <div className="reelup-benchmark-value">Dataquest</div>
              <div className="reelup-benchmark-label">Using AI to Work with Data</div>
              <div className="reelup-benchmark-sub">
                Dataquest · Institute of Analytics • Jan 5, 2026 • ID: 6H149P49GMEWKO4OXKHB
              </div>
            </a>

            <a
              href="https://verify.skilljar.com/c/vvo8o2fo2jsk"
              target="_blank"
              rel="noopener noreferrer"
              className="reelup-benchmark-card"
              aria-label="AI Fluency: Framework & Foundations certificate issued by Anthropic Education"
            >
              <div className="reelup-benchmark-icon-dot dot-yellow" />
              <div className="reelup-benchmark-value">Anthropic</div>
              <div className="reelup-benchmark-label">AI Fluency: Framework &amp; Foundations</div>
              <div className="reelup-benchmark-sub">
                Anthropic Education • Mar 20, 2026 • ID: vvo8o2fo2jsk
              </div>
            </a>

            <a
              href="https://www.datacamp.com/statement-of-accomplishment/course/194dc12e3dad4e4b185f30c04916fa7345dc57d0?raw=1"
              target="_blank"
              rel="noopener noreferrer"
              className="reelup-benchmark-card"
              aria-label="Understanding Artificial Intelligence certificate issued by DataCamp"
            >
              <div className="reelup-benchmark-icon-dot dot-purple" />
              <div className="reelup-benchmark-value">DataCamp</div>
              <div className="reelup-benchmark-label">Understanding Artificial Intelligence</div>
              <div className="reelup-benchmark-sub">
                DataCamp • Jan 5, 2026 • Length: 2 Hours
              </div>
            </a>

            <a
              href="https://www.datacamp.com"
              target="_blank"
              rel="noopener noreferrer"
              className="reelup-benchmark-card"
              aria-label="Data Literacy Certification issued by DataCamp"
            >
              <div className="reelup-benchmark-icon-dot dot-green" />
              <div className="reelup-benchmark-value">DataCamp</div>
              <div className="reelup-benchmark-label">Data Literacy Certification</div>
              <div className="reelup-benchmark-sub">
                DataCamp • Mar 20, 2026 • ID: DL0037054925474
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. PERSONAL INTERESTS CAROUSEL SECTION
      ───────────────────────────────────────────────────────────── */}
      <section className="reelup-testimonial-section">
        <div className="reelup-container">
          <span className="reelup-section-badge">OUR CASE STUDIES</span>
          <h2 className="reelup-section-title">
            I've Always Had a Lot<br />
            of Interests
          </h2>

          <InterestsCarousel items={PERSONAL_INTERESTS} />
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          7. BLOG SECTION
      ───────────────────────────────────────────────────────────── */}
      <section className="reelup-blog-section">
        <div className="reelup-container">
          <span className="reelup-section-badge">OUR BLOG</span>
          <h2 className="reelup-section-title">
            The latest from our blog
          </h2>

          <div className="reelup-blog-grid">
            <article className="reelup-blog-card">
              <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80"
                alt="Webflow Blog Post"
                className="reelup-blog-img"
              />
              <div className="reelup-blog-content">
                <div className="reelup-blog-meta">MAY 15, 2024 • DESIGN</div>
                <h3 className="reelup-blog-title">Why We Love Webflow (And You Should, Too)</h3>
                <a href="#read-1" className="reelup-blog-link">
                  Read Story ↗
                </a>
              </div>
            </article>

            <article className="reelup-blog-card">
              <img
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80"
                alt="Web Design Advice"
                className="reelup-blog-img"
              />
              <div className="reelup-blog-content">
                <div className="reelup-blog-meta">MAY 10, 2024 • STRATEGY</div>
                <h3 className="reelup-blog-title">The Worst Advice We've Ever Heard About Web Design</h3>
                <a href="#read-2" className="reelup-blog-link">
                  Read Story ↗
                </a>
              </div>
            </article>

            <article className="reelup-blog-card">
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80"
                alt="Effective Web Design"
                className="reelup-blog-img"
              />
              <div className="reelup-blog-content">
                <div className="reelup-blog-meta">APR 28, 2024 • INSPIRATION</div>
                <h3 className="reelup-blog-title">5 Principles Of Effective Web Design</h3>
                <a href="#read-3" className="reelup-blog-link">
                  Read Story ↗
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          8. FOOTER
      ───────────────────────────────────────────────────────────── */}
      <footer id="contact" className="reelup-footer">
        <div className="reelup-container">
          <div className="reelup-footer-grid">
            <div className="reelup-footer-brand">
              <a
                href="#hero"
                className="reelup-logo reelup-footer-brand-logo"
                onClick={(e) => scrollToSection(e, ['#hero'])}
              >
                <div className="reelup-logo-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 4L4 20h3.5l1.6-3.5h5.8L16.5 20H20L12 4z" fill="#ffffff" stroke="none" />
                    <path d="M10.2 13.5L12 9.4l1.8 4.1h-3.6z" fill="#09090b" stroke="none" />
                  </svg>
                </div>
                <span>Aayush Shrestha</span>
              </a>
              <p className="reelup-footer-tagline">
                Designer &amp; creative developer crafting thoughtful interfaces, web apps, and visual stories.
              </p>

              <StayInTouchForm />

              <div className="reelup-footer-status">
                <span className="reelup-footer-status-dot" aria-hidden="true" />
                <span>Kathmandu, Nepal • Open to work</span>
              </div>
            </div>

            <div className="reelup-footer-col">
              <div className="reelup-footer-col-title">Navigation</div>
              <ul className="reelup-footer-links">
                <li>
                  <a href="#hero" onClick={(e) => scrollToSection(e, ['#hero'])}>Home</a>
                </li>
                <li>
                  <a href="#about" onClick={(e) => scrollToSection(e, ['.oguz-intro-section'])}>About</a>
                </li>
                <li>
                  <a href="#eco-products" onClick={(e) => scrollToSection(e, ['#eco-products'])}>Work</a>
                </li>
                <li>
                  <a href="#certificates" onClick={(e) => scrollToSection(e, ['#certificates'])}>Certifications</a>
                </li>
                <li>
                  <a href="#interests" onClick={(e) => scrollToSection(e, ['.reelup-testimonial-section'])}>Interests</a>
                </li>
              </ul>
            </div>

            <div className="reelup-footer-col">
              <div className="reelup-footer-col-title">Projects</div>
              <ul className="reelup-footer-links">
                <li>
                  <a href="#uiux" onClick={(e) => { e.preventDefault(); handleCardClick('uiux'); }}>
                    UI/UX &amp; Product Design
                  </a>
                </li>
                <li>
                  <a href="#web" onClick={(e) => { e.preventDefault(); handleCardClick('web'); }}>
                    Web &amp; Full-Stack
                  </a>
                </li>
                <li>
                  <a href="#ai" onClick={(e) => { e.preventDefault(); handleCardClick('ai'); }}>
                    AI &amp; Machine Learning
                  </a>
                </li>
                <li>
                  <a href="#visuals" onClick={(e) => { e.preventDefault(); handleCardClick('visuals'); }}>
                    Content &amp; Visuals
                  </a>
                </li>
              </ul>
            </div>

            <div className="reelup-footer-col reelup-footer-connect">
              <div className="reelup-footer-col-title">Connect</div>
              <ul className="reelup-footer-links reelup-footer-connect-links">
                <li>
                  <a href={`mailto:${CONTACT_EMAIL}`}>
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li>
                  <a href="https://github.com/aayushpxl" target="_blank" rel="noopener noreferrer">
                    GitHub ↗
                  </a>
                </li>
                <li>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                    LinkedIn ↗
                  </a>
                </li>
                <li>
                  <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer">
                    Dribbble ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="reelup-footer-bottom">
            <span>© {new Date().getFullYear()} Aayush Shrestha. All rights reserved.</span>
            <button
              type="button"
              className="reelup-footer-top-btn"
              onClick={(e) => scrollToSection(e, ['#hero'])}
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
