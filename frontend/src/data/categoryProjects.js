// ─── Portfolio Category Pages & Project Listings ─────────────────────────────
import myKitchenImg from '../assets/uiuxfolder/mykithcen/my kitchen.png';
import khanaBanamWebImg from '../assets/uiuxfolder/KhanaBanam/Frame 34.png';
import khanaBanamAppImg from '../assets/uiuxfolder/KhanaBanamAPP/Group 336.png';

import filmVideo from '../assets/6916112_Motion_Graphics_Motion_Graphic_1280x720.mp4';
import filmFrontImg from '../assets/3dimage/front.jpg';
import filmBackImg from '../assets/3dimage/back.jpg';

import photo1 from '../Landingcard/download (6).jpg';
import photo2 from '../Landingcard/download (4).jpg';
import photo3 from '../Landingcard/download (7).jpg';
import photo4 from '../Landingcard/download (8).jpg';
import photo5 from '../Landingcard/download (9).jpg';
import photo6 from '../Landingcard/download (5).jpg';
import photo7 from '../Landingcard/download (10).jpg';

import socialTile1 from '../assets/socials/tile1.jpg';
import socialTile2 from '../assets/socials/tile2.jpg';
import socialTile3 from '../assets/socials/tile3.jpg';
import socialTile4 from '../assets/socials/tile4.jpg';

import signLiveLandmarksImg from '../assets/sign-language/01-live-landmarks.jpg';
import signLiveRecognitionImg from '../assets/sign-language/02-live-recognition.jpg';
import signStudioDbImg from '../assets/sign-language/03-sign-studio-database.png';
import signDetectionSettingsImg from '../assets/sign-language/04-detection-settings.png';
import signRecordStudioImg from '../assets/sign-language/05-record-data-studio.png';
import signDataExplorerImg from '../assets/sign-language/06-data-explorer.png';

export const CATEGORY_PAGE_DATA = {
  web: {
    id: 'web',
    number: '02',
    title: 'Web Design & Development',
    caption: 'DEVELOPMENT ARCHIVE',
    description:
      'Websites, full-stack applications, and security-focused academic projects exploring practical software engineering.',
    subcategories: ['Frontend', 'Backend', 'Full-Stack', 'React', 'Node.js', 'Cybersecurity'],
    projects: [
      {
        id: 'my-kitchen-khana-banam',
        title: 'My Kitchen / Khana Banam',
        category: 'Full-Stack Development',
        subCategory: 'Recipe Discovery & Dynamic Ingredient Platform',
        projectType: 'Full-Stack Project',
        role: 'Full-Stack Developer',
        tools: 'React, JavaScript, Vite, CSS, Figma',
        duration: 'May 2025 – July 2026',
        year: '2025–2026',
        tags: ['Frontend', 'Full-Stack', 'React'],
        description:
          'My Kitchen is a recipe-focused platform built to make everyday cooking more flexible and convenient. Users can discover recipes, dynamically scale ingredient quantities for different serving sizes such as 1, 2, 10, or 12 people, and find ingredient alternatives when something is missing from the kitchen.',
        sections: [
          {
            heading: 'Key Features',
            items: [
              'Adjustable serving quantities: dynamically scales ingredient measurements for 1, 2, 10, or 12 people.',
              'Ingredient substitution: helps users explore practical alternatives when required recipe ingredients are unavailable.',
              'Recipe discovery: structured interface for browsing and viewing cooking recipes cleanly.',
            ],
          },
          {
            heading: 'Project Focus',
            items: [
              'Practical everyday problem-solving around home cooking.',
              'Dynamic ingredient quantity calculations.',
              'Recipe management and clear, user-friendly interface layout.',
              'End-to-end full-stack application development.',
            ],
          },
        ],
        images: [
          { url: myKitchenImg, alt: 'My Kitchen Web Interface', caption: 'My Kitchen — Recipe Discovery & Serving Overview' },
          { url: khanaBanamWebImg, alt: 'Khana Banam Web Platform', caption: 'Khana Banam — Web Recipe & Ingredient Layout' },
          { url: khanaBanamAppImg, alt: 'Khana Banam Mobile Companion', caption: 'Khana Banam — Mobile Ingredient Checklist View' },
        ],
      },
      {
        id: 'gadi-khoj',
        title: 'Gadi Khoj',
        category: 'Web & Mobile Development',
        subCategory: 'Vehicle Rental Platform for Nepal',
        projectType: 'Academic Project',
        role: 'Full-Stack Developer',
        tools: 'React.js, Node.js, Express.js, MongoDB, Flutter',
        duration: 'February – April 2025',
        year: '2025',
        tags: ['Frontend', 'Backend', 'Full-Stack', 'React', 'Node.js'],
        description:
          'Gadi Khoj is a vehicle rental platform designed for the Nepali market, focused on providing a digital platform to discover and manage vehicle rental services across both web and mobile applications.',
        sections: [
          {
            heading: 'My Contributions',
            items: [
              'Developed core web application functionality and user flows.',
              'Built backend REST API endpoints with Node.js and Express.js.',
              'Implemented user authentication and CRUD operations.',
              'Handled MongoDB database operations and schema workflows.',
              'Integrated frontend web and Flutter mobile clients with backend services.',
            ],
          },
          {
            heading: 'Technology Stack',
            items: [
              'React.js for the web frontend.',
              'Node.js and Express.js for the backend API layer.',
              'MongoDB for database storage and operations.',
              'Flutter for cross-platform mobile development.',
            ],
          },
        ],
        images: [],
      },
      {
        id: 'autovault',
        title: 'AutoVault',
        category: 'Cybersecurity & Web Development',
        subCategory: 'Cybersecurity and Ethical Hacking',
        projectType: 'Academic Project',
        role: 'Web & Security Developer',
        tools: 'Web Application Security, Access Control',
        duration: 'Academic Coursework',
        year: '2025',
        tags: ['Frontend', 'Backend', 'Full-Stack', 'Cybersecurity'],
        description:
          'AutoVault is a security-focused web application built as part of my Ethical Hacking and Cybersecurity coursework. The goal was to develop a web application with deliberate attention to access control, authentication, and protecting application resources against unauthorized access.',
        sections: [
          {
            heading: 'Project Focus',
            items: [
              'Web application security fundamentals applied directly during development.',
              'Authentication and access control to prevent unauthorized access.',
              'Protecting application resources and user access boundaries.',
              'Identifying and addressing potential security vulnerabilities using ethical hacking concepts.',
            ],
          },
        ],
        images: [],
      },
    ],
  },

  ai: {
    id: 'ai',
    number: '03',
    title: 'AI & Machine Learning',
    caption: 'APPLIED INTELLIGENCE ARCHIVE',
    description:
      'Academic systems and personal software experiments exploring computer vision, sequential recognition, and AI-assisted workflows.',
    subcategories: ['Machine Learning', 'Computer Vision', 'AI Applications', 'Prototypes'],
    projects: [
      {
        id: 'sign-language-detection',
        title: 'Sign Language Detection System',
        category: 'AI & Machine Learning',
        subCategory: 'Real-Time Sign-to-Text & Voice Translation',
        projectType: 'Academic Research Project',
        role: 'AI/ML Developer',
        tools: 'Python, OpenCV, MediaPipe, TensorFlow / TFLite, LSTM, gTTS',
        duration: '2025 – 2026',
        year: '2025–2026',
        tags: ['Machine Learning', 'Computer Vision', 'AI Applications'],
        documentUrl: '/docs/sign-language-translation-report.pdf',
        documentFileName: 'Sign-Language-Translation-System-Report.pdf',
        description:
          'A real-time assistive AI system that uses computer vision and deep learning to translate sign language gestures from a standard webcam into readable text and audible speech—designed specifically for accessible, privacy-first, low-resource use in Nepal.',
        sections: [
          {
            heading: 'What Was Used',
            items: [
              'OpenCV & MediaPipe Hands: Real-time hand, face, and pose landmark tracking via standard webcams without specialized hardware.',
              'TensorFlow / TFLite (CNN & LSTM): Sequential gesture classification trained with custom local datasets and data augmentation (brightness shifts, rotation, normalization).',
              'gTTS / pyttsx3 Voice Engine: Real-time text-to-speech synthesis supporting both English and Nepali communication output.',
              'Sign Studio Workspace: Custom interface for managing gesture classes (HELLO, HOW ARE YOU, I\'M FINE, ILOVEYOU, THANKS, YES), recording 30-frame sequences, and tuning live prediction sensitivity.',
            ],
          },
          {
            heading: 'Impact & Outcomes',
            items: [
              'Bridges daily communication barriers for deaf and hard-of-hearing individuals where human interpreters are unavailable.',
              'Runs smoothly on entry-level laptops and Android devices using privacy-preserving on-device processing (no cloud upload required).',
              'Shaped by usability testing at a Bhaktapur community school for hearing-impaired students—prioritizing a clean interface, bilingual support, and scalable deployment in schools, clinics, and public offices.',
            ],
          },
        ],
        images: [
          {
            url: signLiveLandmarksImg,
            alt: 'Real-time hand and face landmark tracking during sign language detection',
            caption: 'Live Webcam Landmark Tracking & Confidence Probabilities',
          },
          {
            url: signLiveRecognitionImg,
            alt: 'Sign Language Detection live recognition showing HELLO output',
            caption: 'Real-Time Sign Recognition Output & Supported Signs',
          },
          {
            url: signStudioDbImg,
            alt: 'Sign Studio gesture database management interface',
            caption: 'Sign Studio — Gesture Database & Class Management',
          },
          {
            url: signDetectionSettingsImg,
            alt: 'Detection settings panel showing motion sensitivity, audio feedback, and FPS',
            caption: 'Detection Settings, Audio Feedback & Live FPS Controls',
          },
          {
            url: signRecordStudioImg,
            alt: 'Data Studio recording interface for custom gesture collection',
            caption: 'Data Studio — Custom Gesture Sequence Recording',
          },
          {
            url: signDataExplorerImg,
            alt: 'Data Explorer sequence and frame visualization panel',
            caption: 'Data Explorer — Sequence & Frame Inspection',
          },
        ],
      },
      {
        id: 'ai-video-clipping-app',
        title: 'AI Video Clipping Application',
        category: 'Personal Experiment (In Development)',
        subCategory: 'Local AI Video Processing & Short-Form Automation',
        projectType: 'Personal Software Experiment',
        role: 'Creator & Developer',
        tools: 'Local Automation, Video Processing, Computer Vision',
        duration: 'In Development',
        year: '2026',
        tags: ['Computer Vision', 'AI Applications', 'Prototypes'],
        description:
          'A locally hosted AI-assisted video clipping application concept built as a personal experiment to turn long-form YouTube videos into short-form vertical clips for YouTube Shorts and Instagram Reels without relying on a hosted SaaS service.',
        sections: [
          {
            heading: 'Planned Functionality (In Development)',
            items: [
              'Import long-form YouTube videos directly from a video link.',
              'Identify potentially engaging sections to extract shorter clips.',
              'Automatically generate captions for short-form viewing.',
              'Convert landscape footage into vertical formats with active-speaker auto-cropping.',
              'Prepare exported clips ready for short-form social media platforms.',
            ],
          },
          {
            heading: 'Development Direction',
            items: [
              'Designed to run locally rather than as a publicly hosted web service.',
              'Focuses on combining video processing, automation, and computer vision.',
            ],
          },
        ],
        images: [],
      },
    ],
  },

  visuals: {
    id: 'visuals',
    number: '04',
    title: 'Content & Visual Creation',
    caption: 'VISUAL ARCHIVE',
    description:
      'Creating visual stories, photography series, short-form video edits, and creative storytelling experiments.',
    subcategories: ['Photography', 'Video Editing', 'Content Creation', 'Visual Storytelling'],
    projects: [
      {
        id: 'kinetic-motion-reel',
        title: 'Kinetic Visual Storytelling Reel',
        category: 'Video Editing',
        subCategory: 'Video Editing • Motion & Pacing',
        projectType: 'Visual Study',
        role: 'Director & Editor',
        tools: 'Premiere Pro, After Effects',
        duration: '2025',
        year: '2025',
        tags: ['Video Editing', 'Visual Storytelling'],
        video: filmVideo,
        description:
          'A visual study in rhythm, dynamic transitions, pacing, and motion graphics designed to hold attention across digital formats.',
        images: [
          { url: filmFrontImg, alt: 'Motion Reel Frame', caption: 'Primary Motion Graphics Sequence' },
          { url: filmBackImg, alt: 'Secondary Scene Frame', caption: 'Depth & Lighting Study' },
        ],
      },
      {
        id: 'urban-reflections-series',
        title: 'Reflections & Architecture',
        category: 'Photography',
        subCategory: 'Photography • Urban Visual Series',
        projectType: 'Photo Series',
        role: 'Photographer',
        tools: 'Digital Photography, Color Grading',
        duration: '2025',
        year: '2025',
        tags: ['Photography', 'Visual Storytelling'],
        description:
          'Architectural lines, quiet reflections, and candid natural light perspectives captured across everyday spaces.',
        images: [
          { url: photo1, alt: 'Reflections in Motion', caption: 'Study 01 — Reflections & Geometry' },
          { url: photo2, alt: 'Quiet Horizons', caption: 'Study 02 — Natural Horizon Light' },
          { url: photo3, alt: 'Minimalist Spaces', caption: 'Study 03 — Light & Shadow' },
        ],
      },
      {
        id: 'street-stories-series',
        title: 'Somewhere in Between',
        category: 'Photography',
        subCategory: 'Photography • Street & Documentary',
        projectType: 'Photo Series',
        role: 'Photographer',
        tools: 'Lightroom, Digital Photography',
        duration: '2024',
        year: '2024',
        tags: ['Photography', 'Visual Storytelling'],
        description:
          'A documentary series exploring fleeting street moments, atmospheric textures, and authentic everyday color palettes.',
        images: [
          { url: photo4, alt: 'Documentary Street Study', caption: 'Frame 01 — Street Perspective' },
          { url: photo5, alt: 'Landscape Atmosphere', caption: 'Frame 02 — Atmospheric Quiet' },
          { url: photo6, alt: 'Analog Street Study', caption: 'Frame 03 — Candid Moment' },
          { url: photo7, alt: 'Color Study', caption: 'Frame 04 — Warm Tone Portrait' },
        ],
      },
      {
        id: 'short-form-social-series',
        title: 'Made for the Scroll — Social Visuals',
        category: 'Content Creation',
        subCategory: 'Content Creation • Short-Form Direction',
        projectType: 'Content Series',
        role: 'Content Creator & Editor',
        tools: 'Reels, TikTok, Visual Direction',
        duration: '2025',
        year: '2025',
        tags: ['Content Creation', 'Video Editing', 'Visual Storytelling'],
        description:
          'Short-form visual narratives, hook framing, and high-retention social edits built for modern visual platforms.',
        images: [
          { url: socialTile1, alt: 'Social Visual Frame 1', caption: 'Short-Form Narrative Hook' },
          { url: socialTile2, alt: 'Social Visual Frame 2', caption: 'Visual Pacing & Composition' },
          { url: socialTile3, alt: 'Social Visual Frame 3', caption: 'Editorial Brand Storytelling' },
          { url: socialTile4, alt: 'Social Visual Frame 4', caption: 'Dynamic Sequence Cut' },
        ],
      },
    ],
  },
};
