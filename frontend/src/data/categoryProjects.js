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
        category: 'Mobile · Web Development',
        subCategory: 'Vehicle rental platform built with Flutter Clean Architecture, BLoC, and REST APIs.',
        tagline: 'Vehicle rental platform built with Flutter Clean Architecture, BLoC, and REST APIs.',
        projectType: 'Academic Project',
        role: 'Mobile & Full-Stack Developer',
        metaCategory: 'Clean Architecture · BLoC',
        tools: 'Flutter, BLoC, Dio, Hive, flutter_secure_storage, sensors_plus, Node.js, Express.js, MongoDB, React.js',
        duration: 'ST6002CEM Mobile App',
        year: '2025',
        tags: ['Frontend', 'Backend', 'Full-Stack', 'React', 'Node.js'],
        repoUrl: 'https://github.com/stha9840/gadikhoj/tree/main',
        demoUrl: 'https://youtu.be/fZD5oDQ9rwg',
        description:
          'Gadi Khoj centralizes vehicle rentals in Nepal into a streamlined mobile and web platform. Built on MVVM and Clean Architecture, it lets users search and filter vehicles, manage bookings, save favorites offline, and use shake gestures for quick login and logout.',
        features: [
          {
            icon: 'sliders',
            title: 'Search, Filters & Bookings',
            description: 'Browse vehicles by type and location, inspect specs, save favorites, and manage bookings.',
          },
          {
            icon: 'layers',
            title: 'MVVM & Clean Architecture',
            description: 'Presentation, Domain, and Data layers powered by event-driven flutter_bloc state management.',
          },
          {
            icon: 'lock',
            title: 'Encrypted Cache & Sync',
            description: 'Combines Dio REST calls with Hive offline caching and flutter_secure_storage tokens.',
          },
          {
            icon: 'smartphone',
            title: 'Shake-to-Auth Sensors',
            description: 'Uses sensors_plus accelerometer and gyroscope input for shake-to-login and logout gestures.',
          },
        ],
        learnings: [
          'Structuring scalable Flutter apps with MVVM and Clean Architecture (Presentation, Domain, Data).',
          'Decoupling UI and business logic cleanly using reactive BLoC state management.',
          'Integrating Dio REST APIs alongside Hive offline caching and flutter_secure_storage encryption.',
          'Enhancing mobile ergonomics with sensors_plus accelerometer and gyroscope gestures.',
        ],
        images: [],
      },
      {
        id: 'autovault',
        title: 'AutoVault',
        category: 'Cybersecurity · Web Development',
        subCategory: 'A secure vehicle rental platform built with security at its core.',
        tagline: 'A secure vehicle rental platform built with security at its core.',
        projectType: 'Academic Project',
        role: 'Full-Stack Developer',
        metaCategory: 'Cybersecurity',
        tools: 'React, Node.js, Express.js, MongoDB, JWT, bcrypt, TOTP, Multer, Winston',
        duration: 'ST6005CEM Security',
        year: '2026',
        tags: ['Full-Stack', 'React', 'Node.js', 'Cybersecurity'],
        repoUrl: 'https://github.com/aayushpxl/AutoVault',
        description:
          'AutoVault is a secure vehicle rental platform built around Security by Design. It protects user accounts, bookings, image uploads, and administrative actions against common web vulnerabilities.',
        features: [
          {
            icon: 'shield',
            title: 'Authentication & Security',
            description: 'Password hashing (bcrypt), brute-force lockouts, CAPTCHA, and 2FA.',
          },
          {
            icon: 'lock',
            title: 'Protected Sessions',
            description: 'JWT in HttpOnly cookies with logout blacklisting and role-based access.',
          },
          {
            icon: 'upload',
            title: 'Secure File Uploads',
            description: 'MIME validation, 10MB limits, UUID filenames, and double-extension blocking.',
          },
          {
            icon: 'log',
            title: 'Audit Logging',
            description: 'Structured Winston JSON logs with 90-day retention for security tracking.',
          },
        ],
        learnings: [
          'Understanding Security by Design in full-stack MERN applications.',
          'Implementing multi-layered authentication, 2FA, and role-based authorization.',
          'Identifying and mitigating common web vulnerabilities (XSS, injection, brute-force).',
          'Enforcing safe file upload validation and hardened session management.',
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
