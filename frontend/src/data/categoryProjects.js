// ─── Portfolio Category Pages & Project Listings ─────────────────────────────
import myKitchenImg from '../assets/uiuxfolder/mykithcen/my kitchen.png';
import myKitchenHeroImg from '../assets/my-kitchen/01-hero-landing.jpg';
import myKitchenRecipesImg from '../assets/my-kitchen/02-top-choices-and-search.jpg';
import myKitchenPlannerImg from '../assets/my-kitchen/03-meal-planner.jpg';
import myKitchenLoginImg from '../assets/my-kitchen/04-login-auth.jpg';
import myKitchenFlowsImg from '../assets/my-kitchen/05-figma-user-flows.jpg';
import pixelPatternImg from '../assets/pixel-pattern/pixel-pattern-illustration.jpg';
import khanaBanamAndroidImg from '../assets/khana-banam/khana-banam-app.jpg';
import gadiKhojLandingImg from '../assets/gadi-khoj/gadi-khoj-landing.jpg';
import gadiKhojVehiclesImg from '../assets/gadi-khoj/gadi-khoj-vehicles.jpg';
import gadiKhojBookingImg from '../assets/gadi-khoj/gadi-khoj-booking.jpg';
import autoVaultLandingImg from '../assets/autovault/01-landing-and-vehicles.jpg';
import autoVault2faImg from '../assets/autovault/02-totp-2fa.png';
import autoVaultAuditImg from '../assets/autovault/03-audit-logs.jpg';
import autoVaultDashboardImg from '../assets/autovault/04-admin-dashboard.jpg';
import gadiKhojAppHomeImg from '../assets/gadi-khoj-app/01-home-feed.jpg';
import gadiKhojAppBookingImg from '../assets/gadi-khoj-app/02-booking-details.jpg';
import gadiKhojAppAuthImg from '../assets/gadi-khoj-app/03-auth-screens.jpg';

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
import remoteRallyImg from '../assets/remote-rally/remote-rally-rig.jpg';

export const CATEGORY_PAGE_DATA = {
  web: {
    id: 'web',
    number: '02',
    title: 'Web Design & Development',
    caption: 'DEVELOPMENT ARCHIVE',
    description:
      'Websites, full-stack applications, and security-focused academic projects exploring practical software engineering.',
    subcategories: ['Frontend', 'Backend', 'Full-Stack', 'Mobile', 'React', 'Node.js', 'Cybersecurity'],
    projects: [
      {
        id: 'my-kitchen',
        title: 'My Kitchen',
        category: 'Full-Stack · Web Development',
        subCategory: 'Interactive cooking companion with ingredient-first discovery, meal planning, and gamified habits.',
        tagline: 'Interactive cooking companion with ingredient-first discovery, meal planning, and gamified habits.',
        projectType: 'Academic Project',
        role: 'Full-Stack Developer & UI/UX Designer',
        metaCategory: 'MERN Stack · UX Usability',
        tools: 'React, Node.js, Express.js, MongoDB, Figma, Trello, GitHub',
        duration: 'Designing for Usability',
        year: '2025',
        tags: ['Frontend', 'Backend', 'Full-Stack', 'React', 'Node.js'],
        repoUrl: 'https://github.com/aayushpxl/My_Kitchen-frontend',
        backendRepoUrl: 'https://github.com/aayushpxl/mykitchen-backend',
        figmaUrl: 'https://www.figma.com/design/izShqYlJJmkao6TzsXTXSr/my-Kitchen?node-id=0-1&t=AKuDE74ukVAMiBFx-1',
        description:
          'My Kitchen is an interactive MERN cooking companion designed to bridge the gap between visual recipe platforms and practical home cooking. Built through end-to-end UX research and usability testing, it helps users discover recipes from available ingredients, swap missing items with substitutes, organize weekly meal plans with exportable grocery lists, and build daily cooking habits through streaks and challenges.',
        features: [
          {
            icon: 'utensils',
            title: 'Ingredient Search & Substitutions',
            description: 'Discover recipes by available ingredients, filter by meal or cuisine, adjust servings, and swap missing items.',
          },
          {
            icon: 'sliders',
            title: 'Meal Planner & Grocery Lists',
            description: 'Schedule weekly Breakfast, Lunch, and Dinner plans and export auto-generated shopping lists as PDF or TXT.',
          },
          {
            icon: 'check',
            title: 'Gamified Challenges & Streaks',
            description: 'Daily and weekly cooking challenges with progress tracking, streaks, points, leaderboards, and unlockable badges.',
          },
          {
            icon: 'server',
            title: 'Community & Admin Moderation',
            description: 'User-submitted recipes, ratings, and profiles backed by an Admin Panel for moderation, challenges, and analytics.',
          },
        ],
        learnings: [
          'Conducting end-to-end UX research with PACT analysis, paper Wizard-of-Oz prototypes, Figma mockups, and guerrilla usability testing across 7 participants.',
          'Applying Nielsen’s 10 Usability Heuristics and Laws of UX (Golden Path, Progressive Disclosure, Fitts’s & Hick’s Laws, Goal-Gradient effect).',
          'Building a full-stack MERN architecture with email-verified authentication, ingredient-based search, meal planning, gamification, and role-based admin moderation.',
          'Validating core user journeys through structured functional test cases covering authentication, ingredient search, substitutions, meal planning, and streaks.',
        ],
        images: [
          {
            url: myKitchenImg,
            alt: 'My Kitchen Web Interface',
            caption: 'My Kitchen — Recipe Discovery, Ingredient Search & Weekly Meal Planner',
          },
          {
            url: myKitchenHeroImg,
            alt: 'My Kitchen landing page with Taste the joy of homemade cooking hero section',
            caption: 'Landing Page — Smart Cooking Companion Hero & User Rating',
          },
          {
            url: myKitchenRecipesImg,
            alt: 'My Kitchen Top Choices recipe cards and ingredient-based search interface',
            caption: 'Recipe Discovery — Top Choices & Search by Name or Ingredients',
          },
          {
            url: myKitchenPlannerImg,
            alt: 'My Kitchen weekly meal planner organizing Breakfast, Lunch, and Dinner',
            caption: 'Meal Planner — Weekly Nutrition Schedule & Daily Meal Planning',
          },
          {
            url: myKitchenLoginImg,
            alt: 'My Kitchen login screen with email, password, and Google authentication',
            caption: 'Authentication — Master Your Kitchen Sign-In Flow',
          },
          {
            url: myKitchenFlowsImg,
            alt: 'My Kitchen full interactive Figma prototype flows connecting user journeys',
            caption: 'UX Prototype Architecture — End-to-End Interactive Figma User Flows',
          },
        ],
      },
      {
        id: 'gadi-khoj-website',
        title: 'Gadi Khoj (Website)',
        category: 'Full-Stack · Web Development',
        subCategory: 'Full-stack vehicle rental website for Nepal built with React, Node.js, Express, and MongoDB.',
        tagline: 'Full-stack vehicle rental website for Nepal built with React, Node.js, Express, and MongoDB.',
        projectType: 'Academic Project',
        role: 'Full-Stack Developer',
        metaCategory: 'MERN Stack · REST API',
        tools: 'React, React Router, TanStack Query, Context API, Axios, Tailwind CSS, Node.js, Express.js, MongoDB, Mongoose, JWT, Jest, Supertest',
        duration: 'ST6003CEM Web API Development',
        year: '2025',
        tags: ['Frontend', 'Backend', 'Full-Stack', 'React', 'Node.js'],
        repoUrl: 'https://github.com/stha9840/gadikhoj_web',
        backendRepoUrl: 'https://github.com/stha9840/gadikhoj_web_backend',
        description:
          'Gadi Khoj digitizes vehicle rentals in Nepal, replacing phone calls, walk-ins, and manual records with a transparent online platform. Customers can search and filter vehicles, compare prices, read reviews, save favourites, and book with automatic price calculation, while rental providers manage their fleet, bookings, users, and feedback from a central admin dashboard. The same REST API also powers the Gadi Khoj mobile app.',
        features: [
          {
            icon: 'sliders',
            title: 'Search, Filters & Booking',
            description: 'Find vehicles by type, brand, or location, then book with start and end dates, pickup and drop points, and live price totals.',
          },
          {
            icon: 'check',
            title: 'Reviews, Ratings & Favourites',
            description: 'Star ratings and written reviews, a saved-vehicles wishlist, detailed specs, and related-vehicle suggestions.',
          },
          {
            icon: 'server',
            title: 'Admin Dashboard',
            description: 'Booking summaries and users-vs-vehicles analytics, with full control over users, vehicle inventory, and booking details.',
          },
          {
            icon: 'shield',
            title: 'Secure, Tested REST API',
            description: 'Express MVC API with JWT role-based auth, Joi and Express Validator checks, and Jest + Supertest test suites.',
          },
        ],
        learnings: [
          'Designing a RESTful Express API on the MVC pattern with Mongoose models for users, vehicles, bookings, favourites, and reviews.',
          'Structuring a React SPA in four tiers (presentation, business logic, Axios data access, database) for clean, modular code.',
          'Managing global state with Context API and server state, caching, and syncing with TanStack Query.',
          'Securing routes with JWT role-based authorization and testing auth, booking, review, and saved-vehicle endpoints with Jest and Supertest.',
        ],
        images: [
          {
            url: gadiKhojLandingImg,
            alt: 'Gadi Khoj landing page with Rent a car with ease hero, location and date search, and premium brands',
            caption: 'Landing Page — Location & Date Search with Premium Brands',
          },
          {
            url: gadiKhojVehiclesImg,
            alt: 'Gadi Khoj available vehicles grid with ratings, specs, prices, and Rent Now buttons',
            caption: 'Available Vehicles — Ratings, Specs, Favourites & Type Filter',
          },
          {
            url: gadiKhojBookingImg,
            alt: 'Gadi Khoj booking modal with start date, end date, pickup and drop location fields',
            caption: 'Booking Flow — Dates, Pickup & Drop, and Live Total Price',
          },
        ],
      },
      {
        id: 'gadi-khoj-app',
        title: 'Gadi Khoj (App)',
        category: 'Mobile · App Development',
        subCategory: 'Flutter vehicle rental app built with Clean Architecture and BLoC, powered by the same Gadi Khoj REST API as the website.',
        tagline: 'Flutter vehicle rental app built with Clean Architecture and BLoC, powered by the same Gadi Khoj REST API as the website.',
        projectType: 'Academic Project',
        role: 'Mobile Developer',
        metaCategory: 'Clean Architecture · BLoC',
        tools: 'Flutter, Dart, BLoC, Dio, Hive, flutter_secure_storage, sensors_plus, Node.js, Express.js, MongoDB',
        duration: 'ST6002CEM Mobile App',
        year: '2025',
        tags: ['Mobile', 'Frontend', 'Backend'],
        repoUrl: 'https://github.com/stha9840/gadikhoj/tree/main',
        description:
          'Gadi Khoj (App) is the mobile companion to the Gadi Khoj website, sharing the same Node.js, Express, and MongoDB REST API. Built in Flutter on MVVM and Clean Architecture, it lets users search and filter vehicles, manage bookings, save favourites offline, and log in or out with a quick shake gesture.',
        features: [
          {
            icon: 'sliders',
            title: 'Search, Filters & Bookings',
            description: 'Browse vehicles by type and location, inspect specs, save favourites, and manage bookings on the go.',
          },
          {
            icon: 'layers',
            title: 'MVVM & Clean Architecture',
            description: 'Presentation, Domain, and Data layers powered by event-driven flutter_bloc state management.',
          },
          {
            icon: 'lock',
            title: 'Encrypted Cache & Sync',
            description: 'Dio calls to the shared Gadi Khoj API, with Hive offline caching and flutter_secure_storage tokens.',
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
          'Reusing one REST API across web and mobile clients, with Hive offline caching and secure token storage.',
          'Enhancing mobile ergonomics with sensors_plus accelerometer and gyroscope gestures.',
        ],
        images: [
          {
            url: gadiKhojAppHomeImg,
            alt: 'Gadi Khoj Flutter app home feed with location, vehicle type filters, and car listings',
            caption: 'Home Feed — Location Search, Vehicle Type Filters & Listings',
          },
          {
            url: gadiKhojAppBookingImg,
            alt: 'Gadi Khoj Flutter app booking details and update booking screens',
            caption: 'Booking Management — Confirmed Details & Trip Updates',
          },
          {
            url: gadiKhojAppAuthImg,
            alt: 'Gadi Khoj Flutter app create account and forgot password authentication screens',
            caption: 'Authentication — Registration & Password Reset Flows',
          },
        ],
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
        images: [
          {
            url: autoVaultLandingImg,
            alt: 'AutoVault landing page and available vehicles grid',
            caption: 'Storefront — Hero Showcase & Vehicle Rental Catalog',
          },
          {
            url: autoVault2faImg,
            alt: 'AutoVault two-factor TOTP QR code setup and 6-digit verification',
            caption: 'Two-Factor Authentication (TOTP) — QR Setup & Verification',
          },
          {
            url: autoVaultAuditImg,
            alt: 'AutoVault security activity and audit logs tracking login events and malicious payload detection',
            caption: 'Security Audit Logs — Event Filtering, IP Tracking & Threat Detection',
          },
          {
            url: autoVaultDashboardImg,
            alt: 'AutoVault admin dashboard with booking summary and users vs vehicles chart',
            caption: 'Admin Dashboard — Booking Analytics & Fleet Overview',
          },
        ],
      },
      {
        id: 'khana-banam',
        title: 'Khana Banam',
        category: 'Mobile · Android Development',
        subCategory: 'Native Android recipe companion built with Kotlin for discovering, bookmarking, and cooking Nepali and global dishes.',
        tagline: 'Native Android recipe companion built with Kotlin for discovering, bookmarking, and cooking Nepali and global dishes.',
        projectType: 'Academic Project',
        role: 'Android Developer',
        metaCategory: 'Kotlin · Native Android',
        tools: 'Kotlin, Android Studio, Android SDK, XML Layouts, Material Components, Figma',
        duration: 'ST5009CEM Software Development',
        year: '2024',
        tags: ['Mobile', 'Frontend'],
        repoUrl: 'https://github.com/SoftwaricaCollege/march-2024-mobile-application-development-stha9840',
        description:
          'Khana Banam is a native Android recipe application developed in Kotlin to make exploring traditional Nepali cuisines and everyday meals simple and enjoyable on mobile. Users can search recipes, browse featured regional highlights and popular dishes, inspect prep time, difficulty, ratings, and structured ingredient breakdowns, bookmark favorites, and manage their profile settings.',
        features: [
          {
            icon: 'utensils',
            title: 'Featured & Popular Recipes',
            description: 'Curated home feed highlighting regional cuisines like Newari dishes alongside popular recipes with ratings and difficulty badges.',
          },
          {
            icon: 'sliders',
            title: 'Search & Category Navigation',
            description: 'Instant recipe search paired with clean bottom-bar navigation across Home, Categories, Saved Bookmarks, and Profile.',
          },
          {
            icon: 'layers',
            title: 'Detailed Cooking Guides',
            description: 'Dedicated recipe view displaying hero dish imagery, cook time, star ratings, and grouped ingredient lists for step-by-step prep.',
          },
          {
            icon: 'smartphone',
            title: 'Profile & Account Controls',
            description: 'Native user profile screen with Edit Profile, Change Password, Settings, Help & Support, and secure Log-out flows.',
          },
        ],
        learnings: [
          'Developing a multi-screen native Android application from scratch using Kotlin and Android Studio.',
          'Structuring intuitive mobile navigation with bottom navigation bars, drawer menus, search, and bookmarking flows.',
          'Translating high-fidelity Figma mobile mockups into responsive Android layouts and reusable recipe cards.',
          'Implementing user profile management, authentication flows, and persistent recipe state on Android.',
        ],
        images: [
          {
            url: khanaBanamAndroidImg,
            alt: 'Khana Banam — Native Android Kotlin recipe app screens showing Home, Recipe Detail, and Profile',
            caption: 'Khana Banam — App Icon, Featured Recipe Feed, Ingredient Guide & Profile Screens',
          },
        ],
      },
      {
        id: 'pixel-pattern',
        title: 'Pixel Pattern',
        category: 'Full-Stack · Web Development',
        subCategory: 'High-definition wallpaper discovery and curation platform built with React, Spring Boot, and PostgreSQL.',
        tagline: 'High-definition wallpaper discovery and curation platform built with React, Spring Boot, and PostgreSQL.',
        projectType: 'Academic Project',
        role: 'Full-Stack Developer',
        metaCategory: 'React · Spring Boot · PostgreSQL',
        tools: 'React, Spring Boot, Java, PostgreSQL, Apache Maven, Bootstrap, JUnit, Figma',
        duration: 'ST5007CEM Web Development',
        year: '2024',
        tags: ['Frontend', 'Backend', 'Full-Stack', 'React'],
        repoUrl: 'https://github.com/stha9840/PixelPattern_frontend',
        backendRepoUrl: 'https://github.com/stha9840/PixelPattern_backend',
        description:
          'Pixel Pattern is a full-stack web application for browsing, filtering, and downloading high-definition wallpapers. Built with a React frontend, a Java Spring Boot REST API managed by Apache Maven, and a PostgreSQL relational database, it pairs one-click wallpaper downloads and curated category albums with a dedicated admin panel for content moderation and collection management.',
        features: [
          {
            icon: 'layers',
            title: 'Curated Gallery & Albums',
            description: 'Browse high-definition wallpapers by category (Cars, Vintage, Classic, Wallpaper), search keywords, and explore Most Downloaded picks.',
          },
          {
            icon: 'upload',
            title: 'One-Click Downloads & Auth',
            description: 'Responsive gallery experience with user sign-up, login, and instant one-click downloads across desktop and mobile.',
          },
          {
            icon: 'server',
            title: 'Spring Boot Admin Panel',
            description: 'RESTful backend powering admin workflows to upload or delete wallpapers, manage albums, oversee users, and moderate content.',
          },
          {
            icon: 'database',
            title: 'PostgreSQL & JUnit Testing',
            description: 'Normalized relational schema (albums, items, users, roles) backed by Spring Data JPA repositories and @DataJpaTest test suites.',
          },
        ],
        learnings: [
          'Connecting a React + Bootstrap client with a decoupled Java Spring Boot and Apache Maven REST API backend.',
          'Designing a relational PostgreSQL database schema with Spring Data JPA repositories, service layers, and controllers.',
          'Building end-to-end admin tooling for album management, wallpaper uploads, user oversight, and content moderation.',
          'Verifying data persistence and CRUD operations using automated JUnit 5 and Spring Boot @DataJpaTest tests.',
        ],
        images: [
          {
            url: pixelPatternImg,
            alt: 'Pixel Pattern — Dedicated editorial illustration showing curated wallpaper mosaic gallery',
            caption: 'Pixel Pattern — High-Definition Wallpaper Discovery & Curation Platform',
          },
        ],
      },
    ],
  },

  ai: {
    id: 'ai',
    number: '03',
    title: 'AI & Machine Learning',
    caption: 'APPLIED INTELLIGENCE ARCHIVE',
    description:
      'Academic systems, hardware prototypes, and software experiments exploring computer vision, sequential recognition, embedded IoT control, and AI-assisted workflows.',
    subcategories: ['Machine Learning', 'Computer Vision', 'IoT & Robotics', 'AI Applications', 'Prototypes'],
    projects: [
      {
        id: 'sign-language-detection',
        title: 'Sign Language Detection System',
        category: 'AI & Machine Learning',
        subCategory: 'Real-time assistive sign-to-text and voice translation built for privacy-first, low-resource devices.',
        tagline: 'Real-time assistive sign-to-text and voice translation built for privacy-first, low-resource devices.',
        projectType: 'Academic Research Project',
        role: 'AI/ML Developer',
        metaCategory: 'Computer Vision · Deep Learning',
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
        id: 'remote-rally-fpv',
        title: 'RemoteRally FPV',
        category: 'IoT · Embedded Robotics',
        subCategory: 'Immersive RC driving rig pairing a Logitech G29 cockpit with Raspberry Pi control and live FPV streaming.',
        tagline: 'Immersive RC driving rig pairing a Logitech G29 cockpit with Raspberry Pi control and live FPV streaming.',
        projectType: 'Enterprise Project',
        role: 'Embedded & Systems Developer',
        metaCategory: 'IoT · Real-Time Control',
        tools: 'Python, Raspberry Pi, Logitech G29, Servo Control, Live Video Streaming, Wireless Server, Telemetry Dashboard',
        duration: 'ST5010CEM Enterprise Project',
        year: '2025',
        tags: ['Prototypes', 'Computer Vision', 'IoT & Robotics'],
        description:
          'RemoteRally FPV transforms a physical RC rally truck into an immersive first-person driving simulator. A Logitech G29 racing wheel, pedals, and shifter interface through Python with an onboard Raspberry Pi over a custom wireless server—delivering proportional steering, smooth acceleration and braking, a hood-mounted live webcam stream, and a real-time speed and gear telemetry dashboard.',
        features: [
          {
            icon: 'sliders',
            title: 'Logitech G29 Cockpit Control',
            description: 'Maps real-time steering wheel, throttle, brake, and reverse inputs to responsive RC servo and motor commands via Python.',
          },
          {
            icon: 'cpu',
            title: 'Raspberry Pi Onboard Bridge',
            description: 'Serves as the embedded controller connecting wireless laptop commands directly to the RC car steering and drive hardware.',
          },
          {
            icon: 'video',
            title: 'Live FPV Video Streaming',
            description: 'Streams real-time first-person camera footage from the hood-mounted webcam straight to the driver monitor.',
          },
          {
            icon: 'gauge',
            title: 'Telemetry Dashboard & Server',
            description: 'Displays live speed and gear status over an IP/port wireless server tuned to minimize control and video latency.',
          },
        ],
        learnings: [
          'Integrating hardware and software with Python—calibrating servo steering, gradual throttle deceleration, braking, and reverse dynamics.',
          'Reducing wireless command latency, managing packet loss, and optimizing live video streaming between a laptop and Raspberry Pi.',
          'Configuring secure IP/port server communication for reliable real-time IoT data transmission across devices.',
          'Designing a modular embedded architecture ready for AI-based obstacle detection, GPS tracking, and semi-autonomous driving.',
        ],
        images: [
          {
            url: remoteRallyImg,
            alt: 'RemoteRally FPV — Blue RC rally truck with hood-mounted Logitech webcam and racing simulator cockpit',
            caption: 'RemoteRally FPV — Onboard FPV Camera Rig & Logitech G29 Driving Cockpit',
          },
        ],
      },
      {
        id: 'ai-video-clipping-app',
        title: 'AI Video Clipping Application',
        category: 'Personal Experiment (In Development)',
        subCategory: 'Local AI-assisted workflow that turns long-form YouTube videos into captioned vertical short-form clips.',
        tagline: 'Local AI-assisted workflow that turns long-form YouTube videos into captioned vertical short-form clips.',
        projectType: 'Personal Software Experiment',
        role: 'Creator & Developer',
        metaCategory: 'Computer Vision · Automation',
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
