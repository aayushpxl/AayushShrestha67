// ─── UI/UX Project Archive Data ─────────────────────────────────────────────
// Real design assets sourced exclusively from src/assets/uiuxfolder/

import myKitchenImg from '../assets/uiuxfolder/mykithcen/my kitchen.jpg';
import myKitchenHeroImg from '../assets/my-kitchen/01-hero-landing.jpg';
import myKitchenRecipesImg from '../assets/my-kitchen/02-top-choices-and-search.jpg';
import myKitchenPlannerImg from '../assets/my-kitchen/03-meal-planner.jpg';
import myKitchenLoginImg from '../assets/my-kitchen/04-login-auth.jpg';
import myKitchenFlowsImg from '../assets/my-kitchen/05-figma-user-flows.jpg';
import consultancyImg from '../assets/uiuxfolder/consultancy/Design.jpg';
import wheelerImg from '../assets/uiuxfolder/Wheeler/Group 333.png';
import fitnessImg1 from '../assets/uiuxfolder/FitnessAPP/Frame 7.jpg';
import fitnessImg2 from '../assets/uiuxfolder/FitnessAPP/Frame 8.jpg';
import khanaBanamWebImg from '../assets/uiuxfolder/KhanaBanam/Frame 34.jpg';
import khanaBanamAppImg from '../assets/uiuxfolder/KhanaBanamAPP/Group 336.png';
import everestTravelImg from '../assets/uiuxfolder/everestTravel/Group 335 (1).png';
import sajiloOnboardingImg from '../assets/uiuxfolder/sajiloGaadi/01-onboarding.jpg';
import sajiloProfileFlowsImg from '../assets/uiuxfolder/sajiloGaadi/02-profile-and-flows.jpg';
import sajiloLandscapeFlowsImg from '../assets/uiuxfolder/sajiloGaadi/03-landscape-flows.png';
import sajiloOverviewImg from '../assets/uiuxfolder/sajiloGaadi/04-system-overview.jpg';
import leavenCoImg from '../assets/uiuxfolder/leavenco/leavenco-sneakers.png';
import yatraFeaturedImg from '../assets/uiuxfolder/yatra/01-featured-trips.jpg';
import yatraExploreImg from '../assets/uiuxfolder/yatra/02-explore-trips.jpg';
import yatraTrustedImg from '../assets/uiuxfolder/yatra/03-trusted-travelers.jpg';
import yatraExperiencesImg from '../assets/uiuxfolder/yatra/04-traveler-experiences.jpg';
import yatraOverviewImg from '../assets/uiuxfolder/yatra/05-figma-screens-overview.jpg';
import nikeAirMaxPosterImg from '../assets/graphics/nike-air-max.jpg';
import burgerPointsPosterImg from '../assets/graphics/burger-points.jpg';
import kobeLakersPosterImg from '../assets/graphics/kobe-lakers.jpg';
import lionelMessiPosterImg from '../assets/graphics/lionel-messi.jpg';
import typographyAnatomyImg from '../assets/graphics/typography.png';
import typographyRepeatImg from '../assets/graphics/typography1.png';
import post1Img from '../assets/posts/1-design-decisions.jpg';
import post2Img from '../assets/posts/2-what-users-care-about.jpg';
import post3Img from '../assets/posts/3-cool-vs-easy-to-use.jpg';
import post4Img from '../assets/posts/4-typography-shapes-experience.jpg';

export const uiuxProjects = [
  {
    id: 'yatra',
    title: 'Yatra',
    statusTag: 'Currently working on',
    category: 'UI/UX Design',
    subCategory: 'Trekking Route Stays & Himalayan Journey Booking',
    role: 'UI/UX Designer',
    tools: 'Figma',
    year: '2026',
    figmaUrl: 'https://www.figma.com/design/AJFpeo37E70ZoCs2UeavgU/Untitled?node-id=0-1&t=yaN3nz5H1dS2OXtn-1',
    description:
      'Yatra is an ongoing UI/UX product designed to simplify booking stays, teahouses, and hotels directly along Nepal’s trekking routes and stopovers between trails. Built around real trail waypoints—such as Kathmandu to Namche to Everest Base Camp or Besisahar to Manang on the Annapurna Circuit—it connects trekkers with verified local partners, trail-by-trail filtering, transparent booking flows, and traveler stories.',
    highlightsTitle: 'Design Scope (In Progress)',
    highlights: [
      'Route-aware stay & trip discovery connecting trekking checkpoints like Namche, Manang, and Thorong La.',
      'Multi-facet filter sidebar for destination search, trip type, duration, budget, and trail difficulty.',
      'Multi-step booking flow paired with dedicated local agency & partner portal interfaces.',
      'Trust & storytelling modules including "Trusted by travelers" reviews and "Nepal, through their eyes."',
      'Full account management views for upcoming bookings, route stays, and saved treks.',
    ],
    cover: null,
    images: [
      {
        url: yatraFeaturedImg,
        alt: 'Yatra Featured Trips section highlighting Everest Base Camp and Annapurna Circuit routes with verified local agencies',
        caption: 'Featured Trips — Route Checkpoint Cards & Verified Local Partners',
      },
      {
        url: yatraExploreImg,
        alt: 'Yatra Explore All Trips page with destination, trip type, duration, price range, and difficulty filters',
        caption: 'Explore Trails & Stays — Multi-Facet Filtering & Paginated Discovery',
      },
      {
        url: yatraTrustedImg,
        alt: 'Yatra Trusted by travelers across every journey testimonial grid',
        caption: 'Social Proof — Traveler Reviews & Community Trust Wall',
      },
      {
        url: yatraExperiencesImg,
        alt: 'Yatra Nepal through their eyes traveler experiences showcase',
        caption: 'Traveler Experiences — Editorial Stories & Trail Visuals',
      },
      {
        url: yatraOverviewImg,
        alt: 'Yatra full Figma workspace across home, exploration, multi-step booking, agency portal, and user flows',
        caption: 'Full System Architecture — Home, Booking Steps, Agency & User Screens',
      },
    ],
  },
  {
    id: 'sajilo-gaadi',
    title: 'Sajilo Gaadi',
    category: 'UI/UX Design / Freelance Project',
    subCategory: 'Mobility & Transportation Platform',
    projectType: 'Freelance Project',
    role: 'UI/UX Designer',
    tools: 'Figma, Auto Layout',
    duration: 'July – September 2026',
    year: '2026',
    figmaUrl: 'https://www.figma.com/design/MUckJS5bS6xAklQm814Yij/SajiloGaadi?node-id=7-112&p=f&t=BT4rUiaqwjKO75cY-0',
    description:
      'Sajilo Gaadi is a mobility and transportation platform built to bring multiple transportation services into a single application. I worked on redesigning the existing interface to strengthen visual hierarchy, colour consistency, button styling, alignment, and overall visual direction across iPhone and iPad layouts.',
    highlightsTitle: 'Contributions',
    highlights: [
      'Redesigned core application interfaces for clearer user flows.',
      'Improved visual hierarchy, typography, spacing, and alignment.',
      'Refined colour consistency and reusable button components.',
      'Built structured responsive components using Figma Auto Layout.',
      'Designed dedicated layouts for both iPhone and iPad screens.',
      'Iterated and refined screens directly based on client feedback.',
    ],
    cover: null,
    images: [
      {
        url: sajiloOnboardingImg,
        alt: 'Sajilo Gaadi mobile onboarding screens',
        caption: 'Mobile Onboarding — Welcome, Easy Booking & Driven by Excellence',
      },
      {
        url: sajiloProfileFlowsImg,
        alt: 'Sajilo Gaadi profile, driver verification, ride history, saved places, and privacy screens',
        caption: 'User Profile, Driver Verification, Ride History & Security Flows',
      },
      {
        url: sajiloLandscapeFlowsImg,
        alt: 'Sajilo Gaadi iPad and tablet landscape interface screens',
        caption: 'Responsive Landscape & Tablet Flows (Figma Auto Layout)',
      },
      {
        url: sajiloOverviewImg,
        alt: 'Sajilo Gaadi complete Figma canvas across mobile, tablet, dark mode, and landscape layouts',
        caption: 'Complete Multi-Device Architecture — Mobile, TabletRatio & Landscape',
      },
    ],
  },
  {
    id: 'my-kitchen',
    title: 'My Kitchen',
    category: 'UI/UX Design',
    subCategory: 'Culinary Platform & Recipe Discovery',
    role: 'UI/UX Designer',
    tools: 'Figma',
    year: '2025',
    figmaUrl: 'https://www.figma.com/design/izShqYlJJmkao6TzsXTXSr/my-Kitchen?node-id=0-1&t=AKuDE74ukVAMiBFx-1',
    description:
      'A digital cooking companion and culinary discovery experience prioritizing ingredient-first exploration, clean editorial layout, and tactile kitchen preparation workflows.',
    cover: null, // Supports dedicated archive preview image (e.g. "/images/projects/mykitchen-cover.webp")
    images: [
      {
        url: myKitchenImg,
        alt: 'My Kitchen Platform Design',
        caption: 'Primary Design Overview',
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
    id: 'consultancy',
    title: 'Consultancy',
    category: 'UI/UX Design',
    subCategory: 'Corporate Strategy & Advisory Portal',
    role: 'UI/UX Designer',
    tools: 'Figma',
    year: '2024',
    description:
      'A modern corporate advisory portal designed for high-clarity service navigation, executive client onboarding, and direct advisory consultation scheduling.',
    cover: null, // Supports dedicated archive preview image
    images: [
      {
        url: consultancyImg,
        alt: 'Consultancy Corporate Portal Design',
        caption: 'Advisory Portal Layout & Service Architecture',
      },
    ],
  },
  {
    id: 'wheeler',
    title: 'Wheeler',
    category: 'UI/UX Design',
    subCategory: 'Doorstep Two Wheeler Servicing',
    role: 'UI/UX Designer',
    tools: 'Figma',
    year: '2025',
    description:
      'On-demand mobile motorcycle maintenance and roadside repair service booking interface designed for speed, mechanic tracking, and upfront transparent pricing.',
    cover: null, // Supports dedicated archive preview image
    images: [
      {
        url: wheelerImg,
        alt: 'Wheeler Two-Wheeler Servicing UI',
        caption: 'Mobile Service Booking & Checkout Interface',
      },
    ],
  },
  {
    id: 'fitness-app',
    title: 'Fitness App',
    category: 'UI/UX Design',
    subCategory: 'Activity & Workout Companion',
    role: 'UI/UX Designer',
    tools: 'Figma',
    year: '2025',
    description:
      'Comprehensive mobile fitness tracking application featuring structured training schedules, biometric progress monitoring, and intuitive habit formation routines.',
    cover: null, // Supports dedicated archive preview image
    images: [
      {
        url: fitnessImg1,
        alt: 'Fitness App Primary Training Flow',
        caption: 'Primary Workout & Activity Dashboard',
      },
      {
        url: fitnessImg2,
        alt: 'Fitness App Exercise Sequence and Progress View',
        caption: 'Exercise Breakdown & Metric Tracking',
      },
    ],
  },
  {
    id: 'khana-banam-web',
    title: 'Khana Banam',
    category: 'UI/UX Design',
    subCategory: 'Culinary Archive & Web Platform',
    role: 'UI/UX Designer',
    tools: 'Figma',
    year: '2024',
    description:
      'Editorial recipe platform and culinary guide celebrating authentic traditional cuisine with clear step breakdowns, preparation timers, and rich visual storytelling.',
    cover: null, // Supports dedicated archive preview image
    images: [
      {
        url: khanaBanamWebImg,
        alt: 'Khana Banam Web Interface',
        caption: 'Web Archive & Recipe Detail Experience',
      },
    ],
  },
  {
    id: 'khana-banam-app',
    title: 'Khana Banam Mobile',
    category: 'UI/UX Design',
    subCategory: 'Culinary Mobile Application',
    role: 'UI/UX Designer',
    tools: 'Figma',
    year: '2025',
    description:
      'Mobile culinary companion app with ingredient checklists, meal planning, step-by-step cooking timers, and visual recipe collections.',
    cover: null, // Supports dedicated archive preview image
    images: [
      {
        url: khanaBanamAppImg,
        alt: 'Khana Banam Mobile App Interface',
        caption: 'Mobile Recipe & Ingredient Checklist Screens',
      },
    ],
  },
  {
    id: 'everest-travel',
    title: 'Everest Travel',
    category: 'UI/UX Design',
    subCategory: 'Expedition & Tourism Platform',
    role: 'UI/UX Designer',
    tools: 'Figma',
    year: '2025',
    description:
      'High-altitude Himalayan trekking portal focused on route navigation, permit planning, expedition safety gear guides, and itinerary reservations.',
    cover: null, // Supports dedicated archive preview image
    images: [
      {
        url: everestTravelImg,
        alt: 'Everest Travel Expedition Portal',
        caption: 'Expedition Guide & Itinerary Booking Experience',
      },
    ],
  },
  {
    id: 'leaven-co',
    title: 'Leaven.co Sneakers Website',
    category: 'UI/UX Design',
    subCategory: 'Sneakers E-Commerce & Product Detail Experience',
    role: 'UI/UX Designer',
    tools: 'Figma',
    year: '2025',
    description:
      'High-end sneaker e-commerce experience designed to showcase curated footwear drops with topographic hero storytelling, interactive colorway tags, and a clean Product Detail Page (PDP).',
    cover: null,
    images: [
      {
        url: leavenCoImg,
        alt: 'Leaven.co Sneakers Website Landing Page and Product Detail Page design',
        caption: 'Landing Page Hero & Sneaker Product Detail Page (PDP)',
      },
    ],
  },
  {
    id: 'nike-air-max-poster',
    title: 'Nike Air Max — A Moment of Style',
    category: 'Graphics Designing',
    subCategory: 'Footwear Campaign & Sports Typography Poster',
    role: 'Graphic Designer',
    tools: 'Adobe Photoshop, Typography',
    year: '2025',
    description:
      'Bold campaign poster pairing layered outline and solid display typography with dynamic shoe depth masking and high-energy crimson contrast.',
    cover: null,
    images: [
      {
        url: nikeAirMaxPosterImg,
        alt: 'Nike Air Max Just Do It campaign poster graphic',
        caption: 'Nike Air Max — A Moment of Style Poster',
      },
    ],
  },
  {
    id: 'burger-points-poster',
    title: 'Burger Points',
    category: 'Graphics Designing',
    subCategory: 'Food Branding & Pop-Out Social Ad Graphic',
    role: 'Graphic Designer',
    tools: 'Adobe Photoshop, Photo Manipulation',
    year: '2025',
    description:
      'Exploded 3D burger composite breaking out of a mobile order confirmation frame, backed by distressed split typography and appetizing splash highlights.',
    cover: null,
    images: [
      {
        url: burgerPointsPosterImg,
        alt: 'Burger Points 3D mobile pop-out food poster',
        caption: 'Burger Points — Mobile Order Pop-Out Poster',
      },
    ],
  },
  {
    id: 'kobe-bryant-lakers',
    title: 'Kobe Bryant — Lakers',
    category: 'Graphics Designing',
    subCategory: 'NBA Sports Tribute & Editorial Poster',
    role: 'Graphic Designer',
    tools: 'Adobe Photoshop, Graphic Composition',
    year: '2025',
    description:
      'Energetic purple-and-gold Lakers tribute poster built around a sharp lightning diagonal, shadowed dunk silhouette, and vertical outlined team lettering.',
    cover: null,
    images: [
      {
        url: kobeLakersPosterImg,
        alt: 'Kobe Bryant Lakers NBA tribute poster',
        caption: 'Kobe Bryant #8 — Lakers Lightning Poster',
      },
    ],
  },
  {
    id: 'lionel-messi-poster',
    title: 'Lionel Messi',
    category: 'Graphics Designing',
    subCategory: 'Threshold Duotone & Minimal Editorial Poster',
    role: 'Graphic Designer',
    tools: 'Adobe Photoshop, Print Layout',
    year: '2025',
    description:
      'High-contrast ink-and-cream threshold portrait poster paired with bold vertical condensed typography and minimal Japanese goat character detailing.',
    cover: null,
    images: [
      {
        url: lionelMessiPosterImg,
        alt: 'Lionel Messi monochrome cream and navy tribute poster',
        caption: 'Lionel Messi — Little Boy from Rosario, Argentina',
      },
    ],
  },
  {
    id: 'typography-study',
    title: 'Typography',
    category: 'Graphics Designing',
    subCategory: 'Type Anatomy & Rhythmic Repetition Study',
    role: 'Graphic Designer',
    tools: 'Adobe Illustrator, Typography',
    year: '2025',
    description:
      'A two-part typographic exploration pairing classic serif anatomy callouts (Cap-Height, X-Height, Descender, Baseline) with rhythmic stacked wordmark compositions.',
    cover: null,
    images: [
      {
        url: typographyAnatomyImg,
        alt: 'Typography anatomy specimen poster showing Cap-Height, X-Height, Descender, and Baseline',
        caption: 'Part 01 — Typeface Anatomy & Color Block Specimen',
      },
      {
        url: typographyRepeatImg,
        alt: 'Typography stacked repetition poster on bright cyan background',
        caption: 'Part 02 — Rhythmic Wordmark Repetition Study',
      },
    ],
  },
  {
    id: 'post-design-decisions',
    title: 'Design Decisions Nobody Notices',
    category: 'Post',
    subCategory: 'UI/UX Research · Consistency & Feel',
    role: 'Design Research & Essay',
    tools: 'Figma, Visual Storytelling',
    year: '2026',
    captionParagraphs: [
      'Every project changes the way I look at design. The more screens I build, the less I chase “cool” ideas and the more I pay attention to consistency.',
      'Consistent spacing. Clear hierarchy. Predictable interactions. They’re not the first things people notice, but they’re often the reason an interface feels effortless. Users rarely remember individual design decisions. They remember how the experience made them feel.',
      'That’s the kind of design I’m always striving to create.',
    ],
    description:
      'Consistent spacing, clear hierarchy, and predictable interactions — why the invisible decisions behind a screen shape how an experience feels.',
    cover: null,
    images: [
      {
        url: post1Img,
        alt: 'Design Decisions Nobody Notices infographic featuring Sajilo mobile UI',
        caption: 'Post 01 — The details that quietly improve every interaction',
      },
    ],
  },
  {
    id: 'post-what-users-care-about',
    title: 'What Users Actually Care About',
    category: 'Post',
    subCategory: 'UX Mindset · Function Over Decoration',
    role: 'Design Research & Essay',
    tools: 'Figma, UX Breakdown',
    year: '2026',
    captionParagraphs: [
      'One of the biggest mindset shifts I’ve had while learning design was realizing that users don’t see products the same way designers do.',
      'As designers, we often notice the typography, spacing, colors, animations, and countless small details. Most users don’t. They care about whether they can complete a task quickly, find what they’re looking for, and move on without frustration.',
      'That doesn’t mean visual design isn’t important. It is. But I’ve learned that great design isn’t just about making things look good, it’s about making things work well.',
      'The best experiences often feel effortless because all the design decisions are working quietly in the background.',
    ],
    description:
      'Users don’t inspect gradients, shadows, or border radius — they care about booking quickly, saving time, and moving forward without confusion.',
    cover: null,
    images: [
      {
        url: post2Img,
        alt: 'They Care About What Your Design Helps Them Do — What Designers Obsess Over vs What Users Care About',
        caption: 'Post 02 — What designers obsess over vs. what users care about',
      },
    ],
  },
  {
    id: 'post-cool-vs-easy',
    title: 'Does This Look Cool? vs. Is This Easy To Use?',
    category: 'Post',
    subCategory: 'Design Evolution · Visual Noise to Clarity',
    role: 'Design Research & Essay',
    tools: 'Figma, Comparative Study',
    year: '2026',
    captionParagraphs: [
      'When I first started learning UI design, I thought the best designs were the ones that looked the most impressive. More colors. More effects. More shadows. More “wow”.',
      'Whenever I finished a screen, my first question was: “Does this look cool?” Now, my first question is: “Is this easy to use?”',
      'The more I learn about design, the more I realize that users rarely remember the gradients, animations, or visual effects. They remember whether something felt confusing or effortless.',
      'I’m still learning every day, but shifting my focus from decoration to usability completely changed the way I approach design.',
    ],
    description:
      'Shifting the core design question from decoration and visual noise to hierarchy, usability, accessibility, and clarity.',
    cover: null,
    images: [
      {
        url: post3Img,
        alt: 'Then: Does this look cool? vs Now: Is this easy to use? visual comparison',
        caption: 'Post 03 — From decoration to purpose',
      },
    ],
  },
  {
    id: 'post-typography-shapes-experience',
    title: 'Typography Shapes Experience',
    category: 'Post',
    subCategory: 'Design System 03 · Type Scales & Hierarchy',
    role: 'Design Research & Essay',
    tools: 'Figma, Type Systems (Inter + Poppins)',
    year: '2026',
    captionParagraphs: [
      'Typography is more than choosing a beautiful font. It creates hierarchy, improves readability, guides attention, and shapes how users experience a product.',
      'A good interface isn’t only designed visually, it’s designed to be read, scanned, and understood effortlessly.',
      'Exploring typography systems and understanding how type scales, spacing, and hierarchy work together to create consistency across digital experiences. Small details. Big impact.',
      'What typography pairings do you use most in product design?',
    ],
    description:
      'Exploring 8pt baseline spacing, 12px–48px type hierarchy, and Inter + Poppins font pairing for scannable product interfaces.',
    cover: null,
    images: [
      {
        url: post4Img,
        alt: 'Design System 03 — Typography Shapes Experience type scale and Inter + Poppins pairing sheet',
        caption: 'Post 04 — Type scale, baseline grid, and font pairing breakdown',
      },
    ],
  },
];
