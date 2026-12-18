// ─── UI/UX Project Archive Data ─────────────────────────────────────────────
// Real design assets sourced exclusively from src/assets/uiuxfolder/

import myKitchenImg from '../assets/uiuxfolder/mykithcen/my kitchen.png';
import consultancyImg from '../assets/uiuxfolder/consultancy/Design.png';
import wheelerImg from '../assets/uiuxfolder/Wheeler/Group 333.png';
import fitnessImg1 from '../assets/uiuxfolder/FitnessAPP/Frame 7.png';
import fitnessImg2 from '../assets/uiuxfolder/FitnessAPP/Frame 8.png';
import khanaBanamWebImg from '../assets/uiuxfolder/KhanaBanam/Frame 34.png';
import khanaBanamAppImg from '../assets/uiuxfolder/KhanaBanamAPP/Group 336.png';
import everestTravelImg from '../assets/uiuxfolder/everestTravel/Group 335 (1).png';
import sajiloOnboardingImg from '../assets/uiuxfolder/sajiloGaadi/01-onboarding.jpg';
import sajiloProfileFlowsImg from '../assets/uiuxfolder/sajiloGaadi/02-profile-and-flows.jpg';
import sajiloLandscapeFlowsImg from '../assets/uiuxfolder/sajiloGaadi/03-landscape-flows.png';
import sajiloOverviewImg from '../assets/uiuxfolder/sajiloGaadi/04-system-overview.jpg';

export const uiuxProjects = [
  {
    id: 'my-kitchen',
    title: 'My Kitchen',
    category: 'UI/UX Design',
    subCategory: 'Culinary Platform & Recipe Discovery',
    role: 'UI/UX Designer',
    tools: 'Figma',
    year: '2025',
    description:
      'A digital cooking companion and culinary discovery experience prioritizing ingredient-first exploration, clean editorial layout, and tactile kitchen preparation workflows.',
    cover: null, // Supports dedicated archive preview image (e.g. "/images/projects/mykitchen-cover.webp")
    images: [
      {
        url: myKitchenImg,
        alt: 'My Kitchen Platform Design',
        caption: 'Primary Design Overview',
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
];
