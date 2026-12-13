import React, { Suspense, lazy, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import './ReelUp.css';
import PlayingCardDeck from '../../components/PlayingCardDeck/PlayingCardDeck';
import EducationJourney from '../../components/EducationJourney/EducationJourney';
import InterestsCarousel from '../../components/InterestsCarousel/InterestsCarousel';
import CreativeContactButton from '../../components/CreativeContact/CreativeContactButton';
import StayInTouchForm from '../../components/CreativeContact/StayInTouchForm';
import { Meteors } from '@/components/ui/meteors';
import { KineticText } from '@/components/ui/kinetic-text';
import { PointerHighlight } from '@/components/ui/pointer-highlight';
import { SwappingText } from '@/components/ui/swapping-text';
import { BlurText, RevealUp } from '@/components/ui/blur-text';
import { SpotlightCard } from '@/components/ui/spotlight-card';
import { CONTACT_EMAIL } from '../../config/contact';
import { AGENCY_PROFILE, INSTAGRAM_PROFILE } from '../../data/contentCreation';
import campingImg from '../../assets/interest/camping.jpg';
import trekkingImg from '../../assets/interest/trekking.jpg';
import fishingImg from '../../assets/interest/fishing.jpg';
import photographyImg from '../../assets/interest/photography.jpg';
import chessImg from '../../assets/interest/chess.jpg';
import collectingImg from '../../assets/interest/collectiongandexploring.jpg';
import filmmakingImg from '../../assets/interest/filmmaking.jpg';
import aayushAvatarImg from '../../assets/aayush-about-avatar.jpg';
import lanyardFrontImg from '../../assets/3dimage/front.jpg';
import lanyardBackImg from '../../assets/3dimage/back.jpg';

const Lanyard = lazy(() => import('../../components/Lanyard/Lanyard'));

class LanyardErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error('Lanyard 3D error:', error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}
// import { MusicPlayer } from '../../components/ui/music-player';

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
          <rect x="18" y="14" width="124" height="80" rx="6" fill="#f4f4f5" stroke="#a1a1aa" strokeWidth="1.2" />
          <rect x="18" y="14" width="124" height="14" rx="6" fill="#e4e4e7" />
          <line x1="18" y1="28" x2="142" y2="28" stroke="#a1a1aa" strokeWidth="1.1" />
          {/* Sidebar wireframe */}
          <line x1="48" y1="28" x2="48" y2="94" stroke="#d4d4d8" strokeWidth="1.1" />
          <line x1="25" y1="38" x2="41" y2="38" stroke="#71717a" strokeWidth="2" strokeLinecap="round" />
          <line x1="25" y1="46" x2="38" y2="46" stroke="#a1a1aa" strokeWidth="2" strokeLinecap="round" />
          <line x1="25" y1="54" x2="40" y2="54" stroke="#d4d4d8" strokeWidth="2" strokeLinecap="round" />
          {/* Wireframe placeholder block */}
          <rect x="56" y="36" width="38" height="28" rx="3" fill="#ffffff" stroke="#a1a1aa" strokeWidth="1.1" strokeDasharray="3 2" />
        </g>

        {/* Front miniature product interface */}
        <g className="svg-layer-front">
          {/* Subtle offset depth shadow */}
          <rect x="86" y="27" width="116" height="72" rx="7" fill="#09090b" fillOpacity="0.06" />
          <rect x="84" y="25" width="116" height="72" rx="7" fill="#ffffff" stroke="#09090b" strokeWidth="1.25" />

          {/* Header bar with active tab + user status dot */}
          <line x1="84" y1="40" x2="200" y2="40" stroke="#e4e4e7" strokeWidth="1.1" />
          <rect x="92" y="30" width="26" height="6" rx="2" fill="#e4e4e7" />
          <rect x="122" y="30" width="18" height="6" rx="2" fill="#f4f4f5" />
          <circle cx="189" cy="33" r="3" fill="#09090b" />

          {/* Highlighted UI card with selection handles */}
          <rect x="92" y="46" width="60" height="28" rx="4" fill="#fafafa" stroke="#09090b" strokeWidth="1.1" />
          <rect x="90" y="44" width="4" height="4" rx="0.8" fill="#ffffff" stroke="#09090b" strokeWidth="1" />
          <rect x="150" y="44" width="4" height="4" rx="0.8" fill="#ffffff" stroke="#09090b" strokeWidth="1" />
          <rect x="90" y="72" width="4" height="4" rx="0.8" fill="#ffffff" stroke="#09090b" strokeWidth="1" />
          <rect x="150" y="72" width="4" height="4" rx="0.8" fill="#ffffff" stroke="#09090b" strokeWidth="1" />
          <line x1="98" y1="54" x2="128" y2="54" stroke="#09090b" strokeWidth="2" strokeLinecap="round" />
          <line x1="98" y1="61" x2="142" y2="61" stroke="#71717a" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="98" y1="67" x2="122" y2="67" stroke="#a1a1aa" strokeWidth="1.8" strokeLinecap="round" />

          {/* Right control stack: active toggle + secondary button */}
          <rect x="160" y="46" width="32" height="12" rx="6" fill="#09090b" />
          <circle cx="186" cy="52" r="4" fill="#ffffff" />
          <rect x="160" y="63" width="32" height="11" rx="3" fill="#f4f4f5" stroke="#d4d4d8" strokeWidth="1" />

          {/* Bottom primary action row */}
          <rect x="92" y="81" width="44" height="10" rx="3" fill="#09090b" />
          <line x1="101" y1="86" x2="127" y2="86" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="142" y="81" width="50" height="10" rx="3" fill="#fafafa" stroke="#d4d4d8" strokeWidth="1" />
        </g>
      </svg>
    );
  }

  if (id === 'web') {
    return (
      <svg className="cat-svg cat-svg-web" viewBox="0 0 220 112" fill="none" aria-hidden="true">
        {/* Dark charcoal code editor / terminal window */}
        <g className="svg-layer-back">
          <rect x="16" y="13" width="136" height="84" rx="6" fill="#18181b" stroke="#27272a" strokeWidth="1.2" />
          {/* Terminal top bar */}
          <path d="M16 19C16 15.6863 18.6863 13 22 13H146C149.314 13 152 15.6863 152 19V27H16V19Z" fill="#09090b" />
          <line x1="16" y1="27" x2="152" y2="27" stroke="#27272a" strokeWidth="1" />
          <circle cx="25" cy="20" r="2" fill="#52525b" />
          <circle cx="32" cy="20" r="2" fill="#71717a" />
          <circle cx="39" cy="20" r="2" fill="#ffffff" />
          <rect x="50" y="17.5" width="34" height="5" rx="2.5" fill="#27272a" />

          {/* Monochrome syntax lines */}
          <line x1="25" y1="37" x2="39" y2="37" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          <line x1="44" y1="37" x2="72" y2="37" stroke="#a1a1aa" strokeWidth="2" strokeLinecap="round" />
          <line x1="77" y1="37" x2="94" y2="37" stroke="#52525b" strokeWidth="2" strokeLinecap="round" />

          <line x1="33" y1="47" x2="55" y2="47" stroke="#d4d4d8" strokeWidth="2" strokeLinecap="round" />
          <line x1="60" y1="47" x2="98" y2="47" stroke="#71717a" strokeWidth="2" strokeLinecap="round" />

          <line x1="33" y1="57" x2="49" y2="57" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          <line x1="54" y1="57" x2="86" y2="57" stroke="#a1a1aa" strokeWidth="2" strokeLinecap="round" />

          <line x1="33" y1="67" x2="66" y2="67" stroke="#d4d4d8" strokeWidth="2" strokeLinecap="round" />
          <line x1="71" y1="67" x2="90" y2="67" stroke="#52525b" strokeWidth="2" strokeLinecap="round" />

          <line x1="25" y1="77" x2="43" y2="77" stroke="#a1a1aa" strokeWidth="2" strokeLinecap="round" />
          <line x1="48" y1="77" x2="78" y2="77" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />

          {/* Mini terminal prompt indicator */}
          <path d="M25 87 L29 89.5 L25 92" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="33" y1="89.5" x2="56" y2="89.5" stroke="#71717a" strokeWidth="1.8" strokeLinecap="round" />
        </g>

        {/* Connected live browser preview */}
        <g className="svg-layer-front">
          <path d="M114 56 H125" stroke="#71717a" strokeWidth="1.3" strokeDasharray="3 2" />
          <rect x="123" y="34" width="82" height="63" rx="6" fill="#09090b" fillOpacity="0.06" />
          <rect x="121" y="32" width="82" height="63" rx="6" fill="#ffffff" stroke="#09090b" strokeWidth="1.25" />

          {/* Browser chrome */}
          <path d="M121 38C121 34.6863 123.686 32 127 32H197C200.314 32 203 34.6863 203 38V44H121V38Z" fill="#f4f4f5" />
          <line x1="121" y1="44" x2="203" y2="44" stroke="#e4e4e7" strokeWidth="1.1" />
          <circle cx="128" cy="38" r="2" fill="#09090b" />
          <rect x="135" y="35.5" width="44" height="5" rx="2.5" fill="#e4e4e7" />

          {/* Mini rendered web app UI */}
          <rect x="128" y="50" width="68" height="17" rx="3" fill="#fafafa" stroke="#d4d4d8" strokeWidth="1" />
          <rect x="133" y="55" width="26" height="4" rx="2" fill="#09090b" />
          <rect x="133" y="61" width="16" height="2.5" rx="1.25" fill="#71717a" />
          <rect x="174" y="54" width="16" height="9" rx="2" fill="#09090b" />

          <rect x="128" y="72" width="32" height="16" rx="3" fill="#fafafa" stroke="#d4d4d8" strokeWidth="1" />
          <rect x="164" y="72" width="32" height="16" rx="3" fill="#fafafa" stroke="#d4d4d8" strokeWidth="1" />
          <line x1="133" y1="78" x2="152" y2="78" stroke="#71717a" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="169" y1="78" x2="188" y2="78" stroke="#71717a" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (id === 'ai') {
    return (
      <svg className="cat-svg cat-svg-ai" viewBox="0 0 220 112" fill="none" aria-hidden="true">
        {/* Subtle geometric architecture frame */}
        <rect x="30" y="14" width="160" height="84" rx="10" stroke="#e4e4e7" strokeWidth="1" strokeDasharray="3 3" />

        {/* Monochrome neural connection lines */}
        <g className="svg-layer-back" strokeWidth="1.25">
          {/* Input to hidden */}
          <line x1="50" y1="30" x2="110" y2="26" stroke="#e4e4e7" />
          <line x1="50" y1="30" x2="110" y2="56" stroke="#a1a1aa" />
          <line x1="50" y1="30" x2="110" y2="86" stroke="#e4e4e7" />

          <line x1="50" y1="56" x2="110" y2="26" stroke="#d4d4d8" />
          <line x1="50" y1="56" x2="110" y2="56" stroke="#09090b" strokeWidth="1.45" />
          <line x1="50" y1="56" x2="110" y2="86" stroke="#d4d4d8" />

          <line x1="50" y1="82" x2="110" y2="26" stroke="#e4e4e7" />
          <line x1="50" y1="82" x2="110" y2="56" stroke="#a1a1aa" />
          <line x1="50" y1="82" x2="110" y2="86" stroke="#e4e4e7" />

          {/* Hidden to output */}
          <line x1="110" y1="26" x2="170" y2="42" stroke="#d4d4d8" />
          <line x1="110" y1="26" x2="170" y2="70" stroke="#e4e4e7" />
          <line x1="110" y1="56" x2="170" y2="42" stroke="#52525b" strokeWidth="1.35" />
          <line x1="110" y1="56" x2="170" y2="70" stroke="#09090b" strokeWidth="1.45" />
          <line x1="110" y1="86" x2="170" y2="42" stroke="#e4e4e7" />
          <line x1="110" y1="86" x2="170" y2="70" stroke="#a1a1aa" />
        </g>

        {/* Input & outer hidden nodes */}
        <g className="svg-layer-nodes">
          <circle cx="50" cy="30" r="5.5" fill="#f4f4f5" stroke="#52525b" strokeWidth="1.3" />
          <circle cx="50" cy="56" r="6" fill="#e4e4e7" stroke="#09090b" strokeWidth="1.4" />
          <circle cx="50" cy="82" r="5.5" fill="#f4f4f5" stroke="#52525b" strokeWidth="1.3" />

          <circle cx="110" cy="26" r="6" fill="#f4f4f5" stroke="#52525b" strokeWidth="1.3" />
          <circle cx="110" cy="86" r="6" fill="#f4f4f5" stroke="#52525b" strokeWidth="1.3" />
        </g>

        {/* Focal central node & output nodes */}
        <g className="svg-layer-front">
          {/* Central emphasized node */}
          <circle cx="110" cy="56" r="14" fill="#f4f4f5" stroke="#d4d4d8" strokeWidth="1.1" />
          <circle cx="110" cy="56" r="9" fill="#e4e4e7" stroke="#09090b" strokeWidth="1.3" />
          <circle cx="110" cy="56" r="4.5" fill="#09090b" />

          {/* Output nodes */}
          <rect x="161" y="33" width="18" height="18" rx="5" fill="#f4f4f5" stroke="#52525b" strokeWidth="1.25" />
          <circle cx="170" cy="42" r="3" fill="#52525b" />

          <rect x="161" y="61" width="18" height="18" rx="5" fill="#ffffff" stroke="#09090b" strokeWidth="1.3" />
          <circle cx="170" cy="70" r="3" fill="#09090b" />
        </g>
      </svg>
    );
  }

  return (
    <svg className="cat-svg cat-svg-visuals" viewBox="0 0 220 112" fill="none" aria-hidden="true">
      {/* Back filmstrip frame */}
      <g className="svg-layer-back">
        <rect x="24" y="13" width="112" height="68" rx="6" fill="#f4f4f5" stroke="#a1a1aa" strokeWidth="1.2" />
        <rect x="24" y="13" width="13" height="68" rx="4" fill="#e4e4e7" />
        <line x1="37" y1="13" x2="37" y2="81" stroke="#a1a1aa" strokeWidth="1" />
        <rect x="28" y="20" width="5" height="6" rx="1" fill="#ffffff" />
        <rect x="28" y="34" width="5" height="6" rx="1" fill="#ffffff" />
        <rect x="28" y="48" width="5" height="6" rx="1" fill="#ffffff" />
        <rect x="28" y="62" width="5" height="6" rx="1" fill="#ffffff" />
      </g>

      {/* Front layered media frame + timeline bar */}
      <g className="svg-layer-front">
        <rect x="74" y="19" width="118" height="64" rx="6" fill="#09090b" fillOpacity="0.06" />
        <rect x="72" y="17" width="118" height="64" rx="6" fill="#ffffff" stroke="#09090b" strokeWidth="1.25" />

        {/* Monochrome sky & mountain composition */}
        <rect x="78" y="23" width="106" height="52" rx="3.5" fill="#f4f4f5" />
        <circle cx="102" cy="39" r="8" fill="#ffffff" stroke="#18181b" strokeWidth="1.15" />
        {/* Layered horizon ridges */}
        <path d="M78 75 L108 50 L132 65 L154 46 L184 75 Z" fill="#d4d4d8" />
        <path d="M78 75 L116 58 L142 75 Z" fill="#a1a1aa" />
        <path d="M126 75 L156 51 L184 75 Z" fill="#27272a" fillOpacity="0.45" />

        {/* Compact video play badge */}
        <circle cx="171" cy="34" r="7" fill="#09090b" />
        <polygon points="169.5,31.2 174.5,34 169.5,36.8" fill="#ffffff" />

        {/* Minimal video-editing timeline strip below */}
        <rect x="24" y="88" width="166" height="12" rx="3.5" fill="#ffffff" stroke="#d4d4d8" strokeWidth="1.1" />
        <rect x="28" y="91" width="44" height="6" rx="1.5" fill="#e4e4e7" stroke="#a1a1aa" strokeWidth="0.8" />
        <rect x="75" y="91" width="56" height="6" rx="1.5" fill="#09090b" />
        <rect x="134" y="91" width="34" height="6" rx="1.5" fill="#d4d4d8" stroke="#71717a" strokeWidth="0.8" />
        {/* Playhead scrubber */}
        <line x1="108" y1="84" x2="108" y2="103" stroke="#09090b" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="108" cy="84" r="2" fill="#09090b" />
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
    image: campingImg,
  },
  {
    id: 'trekking',
    title: 'Trekking',
    description: 'I enjoy exploring new trails, finding new places, and occasionally questioning why I decided to walk that far.',
    highlights: ['Mountain trails', 'New places', 'Long walks'],
    image: trekkingImg,
  },
  {
    id: 'fishing',
    title: 'Fishing',
    description: 'Mostly waiting, occasionally catching something. Still a pretty good way to spend the day.',
    highlights: ['Fishing trips', 'Quiet moments', 'Patience required'],
    image: fishingImg,
  },
  {
    id: 'photography',
    title: 'Photography',
    description: "I'll stop for a good view, take way too many photos, and tell myself I'll organise them later.",
    highlights: ['Travel photography', 'Landscapes', 'Visual stories'],
    image: photographyImg,
  },
  {
    id: 'filmmaking',
    title: 'Filmmaking',
    description: 'Every good angle suddenly feels like an opening scene. Half my ideas start as a random shot in my head.',
    highlights: ['Storytelling', 'Editing & cuts', 'Absolute cinema'],
    image: filmmakingImg,
  },
  {
    id: 'chess',
    title: 'Chess',
    description: "I like thinking a few moves ahead. Doesn't mean those moves are always good.",
    highlights: ['Strategy', 'Problem solving', 'Checkmate (sometimes)'],
    image: chessImg,
  },
  {
    id: 'collecting-exploring',
    title: 'Collecting & Exploring',
    description: 'I find interesting things, get curious about random stuff, and somehow end up with another collection.',
    highlights: ['Collecting things', 'Random discoveries', 'Exploring interests'],
    image: collectingImg,
  },
];

const BRAND_ITEMS = [
  { id: 'nike', name: 'NIKE', className: 'brand-nike' },
  { id: 'osprey', name: 'OSPREY', className: 'brand-osprey' },
  { id: 'arcteryx', name: "ARC'TERYX", className: 'brand-arcteryx' },
  { id: 'mercedes', name: 'MERCEDES', className: 'brand-mercedes' },
  { id: 'patagonia', name: 'patagonia', className: 'brand-patagonia' },
  { id: 'bape', name: 'BAPE', className: 'brand-bape' },
  { id: 'rolls-royce', name: 'ROLLS-ROYCE', className: 'brand-rollsroyce' },
  { id: 'apple', name: 'Apple', className: 'brand-apple' },
  { id: 'us-polo-assn', name: 'U.S. POLO ASSN.', className: 'brand-polo' },
  { id: 'the-north-face', name: 'THE NORTH FACE', className: 'brand-tnf' },
];

function BrandLogoMark({ id }) {
  switch (id) {
    case 'nike':
      return (
        <svg className="brand-mark" width="22" height="12" viewBox="0 0 24 10" fill="currentColor" aria-hidden="true">
          <path d="M23.6 0.6C16.2 3.1 9.5 4.8 6.4 4.8c-1.8 0-2.6-.7-2.2-2.1.2-.8.7-1.7 1.3-2.5C2.5 2.1.2 4.7 0 6.8c-.1 1.7 1.2 2.8 3.5 2.8 2.1 0 5.3-.9 10.1-2.8L23.6.6Z" />
        </svg>
      );
    case 'osprey':
      return (
        <svg className="brand-mark" width="17" height="15" viewBox="0 0 24 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 15C6 9 11 5 22 3C18 8 15 12 12 16L9 13L4 17" />
        </svg>
      );
    case 'arcteryx':
      return (
        <svg className="brand-mark" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3C9.5 7 7.5 11.5 5 18M12 3C14.5 7 16.5 11.5 19 18M8 10L16 10M6.5 14L17.5 14" />
        </svg>
      );
    case 'mercedes':
      return (
        <svg className="brand-mark" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M12 2.5V12M12 12L4.2 17M12 12L19.8 17" />
        </svg>
      );
    case 'patagonia':
      return (
        <svg className="brand-mark" width="18" height="14" viewBox="0 0 24 18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 15L8 5L12 11L16.5 4L22 15H2Z" />
        </svg>
      );
    case 'bape':
      return (
        <svg className="brand-mark" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6L12 2Z" />
        </svg>
      );
    case 'rolls-royce':
      return (
        <span className="brand-rr-badge" aria-hidden="true">
          RR
        </span>
      );
    case 'apple':
      return (
        <svg className="brand-mark" width="15" height="17" viewBox="0 0 24 26" fill="currentColor" aria-hidden="true">
          <path d="M16.4 13.7c0-2.6 2.1-3.9 2.2-4-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2.1-.9-3.4-.9-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.5 1.3-.1 1.8-.8 3.4-.8 1.5 0 2 .8 3.4.8 1.4 0 2.3-1.2 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.8-1.1-2.8-3.8ZM13.8 5.9c.7-.9 1.2-2.1 1.1-3.3-1 .1-2.3.7-3 1.5-.6.7-1.2 2-1 3.1 1.2.1 2.2-.5 2.9-1.3Z" />
        </svg>
      );
    case 'us-polo-assn':
      return (
        <svg className="brand-mark" width="16" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2L19 5V11C19 16 16 19.5 12 22C8 19.5 5 16 5 11V5L12 2Z" />
          <path d="M8.5 15L15.5 7M15.5 15L8.5 7" />
        </svg>
      );
    case 'the-north-face':
      return (
        <svg className="brand-mark" width="18" height="14" viewBox="0 0 24 18" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
          <path d="M3 16A16 16 0 0 1 19 2" />
          <path d="M8 16A11 11 0 0 1 19 7" />
          <path d="M13 16A6 6 0 0 1 19 12" />
        </svg>
      );
    default:
      return null;
  }
}

const CV_FILE_URL = '/docs/Aayush_Shrestha_CV.pdf';
const CV_DOWNLOAD_NAME = 'Aayush_Shrestha_CV.pdf';

const HERO_QUOTES = [
  'I surely believe that ordinary people can create extraordinary things.',
];

const HERO_SUBTITLE_PHRASES = [
  'Designing interfaces,',
  'building websites,',
  'exploring new ideas,',
  'capturing moments & more',
  '– A little bit of everything I enjoy creating.',
];

const INTEREST_HEADING_WORDS = ['Interests', 'Hobbies', 'Passions'];

export default function ReelUp({ onOpenUIUXPage, onOpenCategory }) {
  const [isMarqueePaused, setIsMarqueePaused] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [showLanyard, setShowLanyard] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 981px)').matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 981px)');
    const handleChange = (e) => setShowLanyard(e.matches);
    mq.addEventListener?.('change', handleChange);
    return () => mq.removeEventListener?.('change', handleChange);
  }, []);

  useEffect(() => {
    if (HERO_QUOTES.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % HERO_QUOTES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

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
      window.location.assign(`/${id}`);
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
            <KineticText
              text="Aayush Shrestha"
              className="reelup-logo-kinetic"
            />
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
                href="#education"
                className="reelup-nav-link"
                onClick={(e) => scrollToSection(e, ['#education'])}
              >
                Education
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
            {/* Blog hidden for now
            <li>
              <a
                href="#journal"
                className="reelup-nav-link"
                onClick={(e) => scrollToSection(e, ['#journal', '.reelup-blog-section'])}
              >
                Journal
              </a>
            </li>
            */}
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
              href={CV_FILE_URL}
              download={CV_DOWNLOAD_NAME}
              className="reelup-btn-primary reelup-cv-btn"
              aria-label="Download Aayush Shrestha CV (PDF)"
            >
              <svg
                className="reelup-cv-icon"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>Download CV</span>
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
              href="#education"
              className="reelup-mobile-nav-link"
              onClick={(e) => scrollToSection(e, ['#education'])}
            >
              <span className="reelup-mobile-nav-left">
                <span className="reelup-mobile-nav-num">02</span>
                <span>Education</span>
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
                <span className="reelup-mobile-nav-num">03</span>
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
                <span className="reelup-mobile-nav-num">04</span>
                <span>About</span>
              </span>
              <span className="reelup-mobile-nav-arrow" aria-hidden="true">↗</span>
            </a>
          </li>
          {/* Blog hidden for now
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
          */}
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
            <BlurText text="Some Things I've Been" immediate delay={0.04} stagger={0.06} />
            <br />
            <BlurText text="Working On Lately" immediate delay={0.28} stagger={0.06} />
          </h1>

          {/* 2. Custom Playing-Card Deck Fan directly beneath the headline */}
          <PlayingCardDeck />

          {/* 3. Supporting Description underneath the cards — Masked Editorial Curtain Sweep */}
          <p className="reelup-hero-subtitle">
            {HERO_SUBTITLE_PHRASES.map((phrase, idx) => (
              <React.Fragment key={phrase}>
                <span className="inline-block overflow-hidden align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={{ y: '115%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.56,
                      delay: 0.38 + idx * 0.085,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {phrase}
                  </motion.span>
                </span>
                {idx < HERO_SUBTITLE_PHRASES.length - 1 ? ' ' : null}
              </React.Fragment>
            ))}
          </p>

          {/* 4. Two CTA Buttons underneath the description — Elastic Spring Pop-In */}
          <div className="reelup-hero-ctas">
            <motion.div
              initial={{ opacity: 0, scale: 0.84, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                type: 'spring',
                stiffness: 420,
                damping: 22,
                delay: 0.72,
              }}
            >
              <a
                href="#eco-products"
                className="reelup-btn-primary"
                onClick={(e) => scrollToSection(e, ['#work', '#eco-products'])}
              >
                Explore My Work
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.84, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                type: 'spring',
                stiffness: 420,
                damping: 22,
                delay: 0.82,
              }}
            >
              <CreativeContactButton
                href="#contact"
                label="Let's Talk"
                hoverLabel="Stay in Touch"
                variant="light"
                size="md"
                onClick={(e) => scrollToSection(e, ['#contact', '.reelup-footer'])}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. LOGO TICKER / BRAND MARQUEE
      ───────────────────────────────────────────────────────────── */}
      <div className="reelup-brands-note-outside">
        <div className="reelup-container">
          <div className="reelup-brands-note-wrap">
            <span className="reelup-brands-note">Nothing but the brand I like. eheh</span>
            <svg
              className="reelup-brands-arrow"
              width="22"
              height="18"
              viewBox="0 0 22 18"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 2.5C9.5 2.5 15 6.5 16.2 14.5M16.2 14.5L12.3 11.4M16.2 14.5L19.4 10.8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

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
            {[false, true].map((isDup) => (
              <div
                key={isDup ? 'dup' : 'main'}
                className="reelup-marquee-group"
                aria-hidden={isDup || undefined}
              >
                {BRAND_ITEMS.map((brand) => (
                  <span
                    key={isDup ? `${brand.id}-dup` : brand.id}
                    className={`reelup-brand-item ${brand.className}`}
                  >
                    <BrandLogoMark id={brand.id} />
                    <span>{brand.name}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. ABOUT / INTRO SECTION + INTERACTIVE 3D LANYARD ID CARD
      ───────────────────────────────────────────────────────────── */}
      <section id="about" className="oguz-intro-section">
        <div className="oguz-intro-container">
          <div className="oguz-about-grid">
            {/* Left Column: Portrait, Greeting, Headline, Bio & Quote */}
            <div className="oguz-about-content">
              {/* Portrait Avatar */}
              <div className="oguz-avatar-wrapper">
                <img
                  src={aayushAvatarImg}
                  alt="Aayush Shrestha"
                  className="oguz-avatar-img"
                />
              </div>

              {/* Friendly Greeting */}
              <div className="oguz-greeting">
                <span>Hi, I'm Aayush</span>
                <span className="oguz-greeting-emoji" role="img" aria-label="waving hand">👋</span>
              </div>

              {/* Large Bold Headline */}
              <h2 className="oguz-headline">
                <BlurText text="Designing" delay={0.02} />{' '}
                <span className="oguz-digital-wrapper">
                  <BlurText text="things," delay={0.08} />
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
                <BlurText text="building things, and" delay={0.14} />
                <br />
                <BlurText text="figuring things out." delay={0.28} />
              </h2>

              {/* Subtitle / Bio Description */}
              <RevealUp delay={0.22} y={14}>
                <p className="oguz-description">
                  I&apos;m a creative developer and designer in Nepal.<br />
                  I work across UI/UX, web, and visual experiments,<br />
                  photography, and new ideas.
                </p>
              </RevealUp>

              {/* Auto-Rotating Minimal Quote Line */}
              <p className="oguz-intro-quote" aria-live="polite">
                <span key={quoteIndex} className="oguz-intro-quote-text">
                  &ldquo;{HERO_QUOTES[quoteIndex]}&rdquo;
                </span>
              </p>
            </div>

            {/* Right Column: Interactive 3D Physics Lanyard ID Pass (Desktop only) */}
            {showLanyard && (
              <div className="oguz-lanyard-stage" aria-label="Interactive 3D ID Pass">
                <LanyardErrorBoundary>
                  <Suspense fallback={<div className="oguz-lanyard-loading" aria-hidden="true" />}>
                    <Lanyard
                      position={[0, 0, 14]}
                      gravity={[0, -40, 0]}
                      fov={20}
                      transparent={true}
                      lanyardWidth={1}
                      wrapperClassName="oguz-lanyard-canvas"
                      wrapperStyle={{
                        position: 'absolute',
                        inset: 0,
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                      frontImage={lanyardFrontImg}
                      backImage={lanyardBackImg}
                    />
                  </Suspense>
                </LanyardErrorBoundary>
                <span className="oguz-lanyard-hint" aria-hidden="true">
                  Drag &amp; swing the ID card ↻
                </span>
              </div>
            )}
          </div>

          {/* Two-column Social Strip: Portfolio ("My Very Own") separated from Personal ("Find Me On") */}
          <div className="oguz-socials-strip">
            <div className="oguz-social-group" aria-label="My Very Own">
              <span className="oguz-my-own-title">My Very Own</span>
              <div className="oguz-my-own-links">
                <a
                  href={INSTAGRAM_PROFILE.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oguz-my-own-link"
                  aria-label={`Visit ${INSTAGRAM_PROFILE.handle} on Instagram`}
                >
                  <span className="oguz-link-left">
                    <svg
                      width="15"
                      height="15"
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
                    <span className="oguz-my-own-handle">{INSTAGRAM_PROFILE.handle}</span>
                  </span>
                  <span className="oguz-link-right">
                    <span className="oguz-agency-tag oguz-mobile-only-tag">Videos</span>
                    <span className="oguz-my-own-arrow" aria-hidden="true">↗</span>
                  </span>
                </a>

                <a
                  href={AGENCY_PROFILE.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oguz-my-own-link"
                  aria-label={`Visit ${AGENCY_PROFILE.handle} agency on Instagram (${AGENCY_PROFILE.description})`}
                  title={AGENCY_PROFILE.description}
                >
                  <span className="oguz-link-left">
                    <svg
                      width="15"
                      height="15"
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
                    <span className="oguz-my-own-handle">{AGENCY_PROFILE.handle}</span>
                  </span>
                  <span className="oguz-link-right">
                    <span className="oguz-agency-tag">{AGENCY_PROFILE.label}</span>
                    <span className="oguz-my-own-arrow" aria-hidden="true">↗</span>
                  </span>
                </a>
              </div>
            </div>

            <span className="oguz-socials-divider" aria-hidden="true" />

            <div className="oguz-social-group" aria-label="Find me on personal socials">
              <span className="oguz-my-own-title">Find Me On</span>
              <div className="oguz-personal-links">
                <a
                  href="https://www.instagram.com/aayushpxl/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oguz-personal-link"
                  aria-label="Follow @aayushpxl on Instagram"
                >
                  <svg
                    width="15"
                    height="15"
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
                  <span>@aayushpxl</span>
                  <span className="oguz-my-own-arrow" aria-hidden="true">↗</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/aayush-shrestha12/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oguz-personal-link"
                  aria-label="Connect with Aayush Shrestha on LinkedIn"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                  <span>LinkedIn</span>
                  <span className="oguz-my-own-arrow" aria-hidden="true">↗</span>
                </a>

                <a
                  href="https://www.behance.net/aayushstha"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oguz-personal-link"
                  aria-label="View Aayush Shrestha on Behance"
                >
                  <svg
                    width="16"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 7h5a2.5 2.5 0 0 1 0 5H3V7Z" />
                    <path d="M3 12h5.5a2.5 2.5 0 0 1 0 5H3v-5Z" />
                    <path d="M15 8h5" />
                    <path d="M14.5 13.5h6.5a3.25 3.25 0 1 0-.9 2.35" />
                  </svg>
                  <span>Behance</span>
                  <span className="oguz-my-own-arrow" aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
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
                <span className="eco-title-light">
                  <BlurText text="A Collection of Things" delay={0.02} />
                </span>
                <br />
                <span className="eco-title-bold">
                  <BlurText text="I've Designed," delay={0.18} />
                </span>{' '}
                <span className="eco-title-light">
                  <BlurText text="Built, and Created" delay={0.28} />
                </span>
              </h2>
            </div>
          </div>

          {/* 4 Minimal Editorial Category Cards */}
          <div className="creative-exhibition-grid">
            {CATEGORY_CARDS.map((card, cardIdx) => (
              <SpotlightCard
                as="a"
                key={card.id}
                index={cardIdx}
                href={`/${card.id}`}
                className="editorial-cat-card"
                spotlightColor="rgba(9, 9, 11, 0.065)"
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
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. EDUCATION JOURNEY SECTION
      ───────────────────────────────────────────────────────────── */}
      <section className="edu-section" id="education" aria-labelledby="education-heading">
        <div className="reelup-container">
          <div className="edu-header">
            <span className="reelup-section-badge">EDUCATION</span>
            <h2 id="education-heading" className="reelup-section-title">
              <span className="edu-title-muted">
                <BlurText text="Where I've" delay={0.02} />
              </span>{' '}
              <BlurText text="Studied" delay={0.14} />
            </h2>
          </div>

          <EducationJourney />
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. CERTIFICATIONS SECTION
      ───────────────────────────────────────────────────────────── */}
      <section className="reelup-benchmarks-section" id="certificates">
        <div className="reelup-container">
          <span className="reelup-section-badge">CERTIFICATIONS</span>
          <h2 className="reelup-section-title">
            <BlurText text="Learning, Growing &" />
            <br />
            <BlurText text="Building My Skills" delay={0.16} />
          </h2>

          <div className="reelup-shopify-pill">
            <span>A collection of courses and certifications I&apos;ve earned</span>
          </div>

          <div className="reelup-benchmarks-grid">
            <SpotlightCard
              as="a"
              index={0}
              spotlightColor="rgba(251, 146, 60, 0.14)"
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
            </SpotlightCard>

            <SpotlightCard
              as="a"
              index={1}
              spotlightColor="rgba(250, 204, 21, 0.16)"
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
            </SpotlightCard>

            <SpotlightCard
              as="a"
              index={2}
              spotlightColor="rgba(139, 92, 246, 0.14)"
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
            </SpotlightCard>

            <SpotlightCard
              as="a"
              index={3}
              spotlightColor="rgba(16, 185, 129, 0.14)"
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
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. PERSONAL INTERESTS CAROUSEL SECTION
      ───────────────────────────────────────────────────────────── */}
      <section className="reelup-testimonial-section">
        <div className="reelup-container">
          <span className="reelup-section-badge">INTERESTS</span>
          <h2 className="reelup-section-title">
            I&apos;ve Always Had a Lot<br />
            of{' '}
            <PointerHighlight
              rectangleClassName="bg-[#ede9fe]/85 border-[#7c3aed]/55 rounded-md"
              pointerClassName="text-[#7c3aed]"
              containerClassName="inline-block px-2 py-0.5 align-baseline"
            >
              <SwappingText
                text={INTEREST_HEADING_WORDS}
                direction="up"
                stagger={0.055}
                duration={2400}
              />
            </PointerHighlight>
          </h2>

          <InterestsCarousel items={PERSONAL_INTERESTS} />
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          7. EDITORIAL ILLUSTRATION BAND (Replaces Blog section while hidden)
      ───────────────────────────────────────────────────────────── */}
      <section className="reelup-illustration-band" aria-label="Creative studio illustration">
        <div className="reelup-container reelup-illustration-inner">
          <svg
            className="reelup-studio-svg"
            viewBox="0 0 420 180"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Soft monochrome backdrop shapes */}
            <circle cx="210" cy="92" r="68" fill="#f4f4f5" />
            <rect x="74" y="138" width="272" height="1.5" rx="0.75" fill="#e4e4e7" />

            {/* Left floating wireframe window */}
            <g>
              <rect x="64" y="42" width="96" height="66" rx="10" fill="#ffffff" stroke="#09090b" strokeWidth="1.6" />
              <line x1="64" y1="58" x2="160" y2="58" stroke="#e4e4e7" strokeWidth="1.4" />
              <circle cx="74" cy="50" r="2.2" fill="#09090b" />
              <circle cx="82" cy="50" r="2.2" fill="#a1a1aa" />
              <rect x="74" y="67" width="38" height="28" rx="4" fill="#f4f4f5" stroke="#d4d4d8" strokeWidth="1.2" />
              <line x1="120" y1="71" x2="148" y2="71" stroke="#09090b" strokeWidth="2" strokeLinecap="round" />
              <line x1="120" y1="80" x2="144" y2="80" stroke="#a1a1aa" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="120" y1="89" x2="138" y2="89" stroke="#d4d4d8" strokeWidth="1.8" strokeLinecap="round" />
            </g>

            {/* Center laptop & coffee desk scene */}
            <g>
              <rect x="148" y="64" width="124" height="74" rx="8" fill="#ffffff" stroke="#09090b" strokeWidth="1.8" />
              <rect x="156" y="72" width="108" height="58" rx="4" fill="#fafafa" stroke="#e4e4e7" strokeWidth="1.2" />
              {/* Play / mountain sketch inside screen */}
              <path d="M164 122 L192 94 L214 112 L234 90 L256 122 Z" fill="#e4e4e7" />
              <circle cx="182" cy="88" r="6" fill="#09090b" />
              <path d="M132 138 H288 L280 146 H140 L132 138 Z" fill="#09090b" />
            </g>

            {/* Right camera & sketchbook */}
            <g>
              <rect x="280" y="54" width="76" height="56" rx="10" fill="#ffffff" stroke="#09090b" strokeWidth="1.6" />
              <rect x="294" y="47" width="22" height="7" rx="3" fill="#09090b" />
              <circle cx="318" cy="82" r="14" fill="#fafafa" stroke="#09090b" strokeWidth="1.6" />
              <circle cx="318" cy="82" r="6" fill="#09090b" />
              <circle cx="342" cy="66" r="2.5" fill="#71717a" />
            </g>

            {/* Floating sparkles & pencil accent */}
            <path d="M210 20 L213 28 L221 31 L213 34 L210 42 L207 34 L199 31 L207 28 Z" fill="#09090b" />
            <circle cx="136" cy="28" r="3" fill="#a1a1aa" />
            <circle cx="290" cy="30" r="2.5" fill="#d4d4d8" />
          </svg>

          <p className="reelup-illustration-caption">
            Sketching interfaces, writing code &amp; capturing frames — new stories coming soon.
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          7. BLOG SECTION (Hidden for now — preserved for later use)
      ─────────────────────────────────────────────────────────────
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
      */}

      {/* ─────────────────────────────────────────────────────────────
          8. FOOTER
      ───────────────────────────────────────────────────────────── */}
      <footer id="contact" className="reelup-footer">
        <Meteors number={24} />
        <div className="reelup-container reelup-footer-inner">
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
                  <a href="#education" onClick={(e) => scrollToSection(e, ['#education'])}>Education</a>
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
                  <a href="/uiux" onClick={(e) => { e.preventDefault(); handleCardClick('uiux'); }}>
                    UI/UX &amp; Product Design
                  </a>
                </li>
                <li>
                  <a href="/web" onClick={(e) => { e.preventDefault(); handleCardClick('web'); }}>
                    Web &amp; Full-Stack
                  </a>
                </li>
                <li>
                  <a href="/ai" onClick={(e) => { e.preventDefault(); handleCardClick('ai'); }}>
                    AI &amp; Machine Learning
                  </a>
                </li>
                <li>
                  <a href="/visuals" onClick={(e) => { e.preventDefault(); handleCardClick('visuals'); }}>
                    Content &amp; Visuals
                  </a>
                </li>
              </ul>
            </div>

            <div className="reelup-footer-col reelup-footer-connect">
              <div className="reelup-footer-col-title">Connect</div>
              <ul className="reelup-footer-links reelup-footer-connect-links">
                <li>
                  <a href={CV_FILE_URL} download={CV_DOWNLOAD_NAME}>
                    Download CV ↓
                  </a>
                </li>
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
                  <a href="https://www.linkedin.com/in/aayush-shrestha12/" target="_blank" rel="noopener noreferrer">
                    LinkedIn ↗
                  </a>
                </li>
                <li>
                  <a href="https://www.behance.net/aayushstha" target="_blank" rel="noopener noreferrer">
                    Behance ↗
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
