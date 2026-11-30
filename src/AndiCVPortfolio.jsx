import React, { useState, useEffect, useRef } from 'react';
import {
  User,
  FileText,
  Eye,
  Newspaper,
  Send,
  ShoppingCart,
  Moon,
  Sun,
  Download,
  Code2,
  Music,
  Megaphone,
  Gamepad2,
  Briefcase,
  GraduationCap,
  Check,
  MapPin,
  Mail,
  Phone,
  CheckCircle2,
  X,
  Plus,
  Minus,
  Trash2,
  ExternalLink,
  Calendar,
  ArrowLeft,
  Palette,
  Sparkles,
  Award,
  Coffee,
  Globe,
  Sliders,
  EyeOff,
  LifeBuoy,
  LayoutGrid,
  ChevronRight,
  Star
} from 'lucide-react';

// ============================================================================
// DATA & CONSTANTS
// ============================================================================

const ACCENT_THEMES = [
  { name: 'Emerald Green', primary: '#78cc6d', gradientStart: '#50a3a2', gradientEnd: '#78cc6d' },
  { name: 'Ocean Cyan', primary: '#00b4d8', gradientStart: '#0077b6', gradientEnd: '#48cae4' },
  { name: 'Sunset Orange', primary: '#ff9800', gradientStart: '#e65100', gradientEnd: '#ffb74d' },
  { name: 'Royal Purple', primary: '#9b5de5', gradientStart: '#5a189a', gradientEnd: '#9b5de5' },
  { name: 'Coral Red', primary: '#ff5e5b', gradientStart: '#d90429', gradientEnd: '#ff758f' }
];

const ROLES = ['Blogger', 'Web Designer', 'Full-Stack Developer', 'Freelancer'];

const SERVICES_DATA = [
  {
    id: 'web',
    title: 'Web Development',
    description: 'Modern and mobile-ready website that will help you reach all of your marketing.',
    icon: Code2
  },
  {
    id: 'music',
    title: 'Music Writing',
    description: 'Music copying, writing, creating, transcription, arranging and composition services.',
    icon: Music
  },
  {
    id: 'ads',
    title: 'Advetising',
    description: 'Advertising services include television, radio, print, mail, and web apps.',
    icon: Megaphone
  },
  {
    id: 'game',
    title: 'Game Development',
    description: 'Developing memorable and unique mobile android, ios and video games.',
    icon: Gamepad2
  }
];

const PRICING_PLANS = [
  {
    name: 'Basic',
    price: '22',
    period: 'hour',
    popular: false,
    features: [
      { text: 'Web Development', included: true },
      { text: 'Advetising', included: true },
      { text: 'Game Development', included: true },
      { text: 'Music Writing', included: false },
      { text: 'Photography', included: false }
    ]
  },
  {
    name: 'Pro',
    price: '48',
    period: 'hour',
    popular: true,
    features: [
      { text: 'Web Development', included: true },
      { text: 'Advetising', included: true },
      { text: 'Game Development', included: true },
      { text: 'Music Writing', included: true },
      { text: 'Photography', included: true, badge: 'new' }
    ]
  }
];

const FUN_FACTS = [
  { icon: Music, label: '80 Albumes Listened' },
  { icon: Award, label: '15 Awards Won' },
  { icon: Coffee, label: '1 000 Cups of coffee' },
  { icon: Globe, label: '10 Countries Visited' }
];

const EXPERIENCE_LIST = [
  {
    period: '2013 - Present',
    active: true,
    role: 'IT Director',
    company: 'Facebook Inc.',
    description: 'Collaborate with creative and development teams on the execution of ideas.'
  },
  {
    period: '2011 - 2012',
    active: false,
    role: 'Front-end Developer',
    company: 'Google Inc.',
    description: 'Monitored technical aspects of the front-end delivery for several projects.'
  },
  {
    period: '2009 - 2010',
    active: false,
    role: 'Senior Developer',
    company: 'Abc Inc.',
    description: 'Optimize website performance using latest technology.'
  }
];

const EDUCATION_LIST = [
  {
    period: '2006 - 2008',
    active: false,
    degree: 'IT University',
    location: 'New York',
    description: "Bachelor's Degree in Computer Science ABC Technical Institute, Jefferson, Missouri"
  },
  {
    period: '2005 - 2006',
    active: false,
    degree: 'Programming Course',
    location: 'Paris',
    description: 'Coursework - Git, WordPress, Javascript, iOS, Android.'
  },
  {
    period: '2004 - 2005',
    active: false,
    degree: 'Web Design Course',
    location: 'London',
    description: 'Converted Photoshop layouts to web pages using HTML, CSS, and JavaScript'
  }
];

const DESIGN_SKILLS = [
  { name: 'Web Design', percent: 90 },
  { name: 'Write Music', percent: 65 },
  { name: 'Photoshop', percent: 75 },
  { name: 'Graphic Design', percent: 85 }
];

const LANGUAGE_SKILLS = [
  { name: 'English', level: 9 },
  { name: 'German', level: 6 },
  { name: 'Italian', level: 3 },
  { name: 'French', level: 7 }
];

const CODING_SKILLS = [
  { name: 'WordPress', percent: 90 },
  { name: 'PHP / MYSQL', percent: 75 },
  { name: 'Angular / JavaScript', percent: 85 },
  { name: 'HTML / CSS', percent: 95 }
];

const KNOWLEDGE_ITEMS = [
  'Website hosting',
  'iOS and android apps',
  'Create logo design',
  'Design for print',
  'Modern and mobile-ready',
  'Advertising services include',
  'Graphics and animations',
  'Search engine marketing'
];

const WORKS_ITEMS = [
  {
    id: 1,
    title: 'Motorcycle Helmet',
    category: 'Image',
    client: 'Envato',
    date: '2025',
    gradient: 'linear-gradient(135deg, #2b5876 0%, #4e4376 100%)',
    accentShape: 'helmet',
    description: 'High-contrast industrial product photography and digital retouching for custom carbon-fiber racing gear.'
  },
  {
    id: 2,
    title: 'Minimalism Shapes',
    category: 'Gallery',
    client: 'Studio Nord',
    date: '2025',
    gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
    accentShape: 'shapes',
    description: 'A curated series of 3D geometric compositions exploring balance, shadow, and architectural minimalism.'
  },
  {
    id: 3,
    title: 'Staircase Architecture',
    category: 'Content',
    client: 'ArchDaily',
    date: '2024',
    gradient: 'linear-gradient(135deg, #ee9ca7 0%, #ffdde1 100%)',
    accentShape: 'arch',
    description: 'Interactive editorial web experience showcasing contemporary spiral staircases across California.'
  },
  {
    id: 4,
    title: 'Mobile Application UI',
    category: 'Design',
    client: 'FinTech Labs',
    date: '2025',
    gradient: 'linear-gradient(135deg, #4568dc 0%, #b06ab3 100%)',
    accentShape: 'mobile',
    description: 'Complete design system and mobile prototype for a real-time personal wealth tracking application.'
  },
  {
    id: 5,
    title: 'Gereon Acoustic Session',
    category: 'Music',
    client: 'SoundCloud',
    date: '2024',
    gradient: 'linear-gradient(135deg, #f7971e 0%, #ffd200 100%)',
    accentShape: 'music',
    description: 'Original ambient piano and synth soundtrack produced and mastered for independent documentary film.'
  },
  {
    id: 6,
    title: 'Daylight Brand Identity',
    category: 'Content',
    client: 'Daylight Co.',
    date: '2025',
    gradient: 'linear-gradient(135deg, #56ab2f 0%, #a8e063 100%)',
    accentShape: 'brand',
    description: 'Full brand guidelines, custom typography pairing, and responsive WordPress flagship storefront.'
  }
];

const BLOG_POSTS = [
  {
    id: 1,
    date: 'April 28, 2025',
    category: 'Design',
    title: 'By spite about do of allow',
    excerpt: 'Exquisite cordially mr happiness of neglected distrusts. Boisterous impossible unaffected he me everything.',
    content: [
      'Exquisite cordially mr happiness of neglected distrusts. Boisterous impossible unaffected he me everything. Is fine loud deal an rent open give. Find upon and sent spot song son eyes. Do endeavor he differed carriage is learning my graceful.',
      'Modern web architecture requires an intentional balance between visual clarity and responsive performance. When designing personal brand interfaces like vCards, spatial hierarchy and micro-interactions guide the visitor effortlessly through your narrative.',
      'Feelings laughing at no wondered repeated provided finished. It acceptance thoroughly my advantages everything as. Are projecting inquietude affronting preference saw who.'
    ],
    gradient: 'linear-gradient(135deg, #43cea2 0%, #185a9d 100%)'
  },
  {
    id: 2,
    date: 'April 19, 2025',
    category: 'Code',
    title: 'Two Before Arrow Not Relied',
    excerpt: 'So striking at of to welcomed resolved. Northward by described up household therefore attention.',
    content: [
      'So striking at of to welcomed resolved. Northward by described up household therefore attention. Excellence decisively nay man yet impression for contrasted remarkably.',
      'Component-driven front-end engineering allows seamless state transitions, instant theme switching, and resilient layouts across every viewport size without sacrificing aesthetic polish.',
      'There wrapped ye gave off him to remove. Delightful six graceful sir men principles perfectly.'
    ],
    gradient: 'linear-gradient(135deg, #ff7e5f 0%, #feb47b 100%)'
  },
  {
    id: 3,
    date: 'March 30, 2025',
    category: 'Music',
    title: 'Designing Audio Interfaces for Web',
    excerpt: 'Exploring spatial soundscapes and minimalist controls for browser-based music production tools.',
    content: [
      'Crafting browser-based audio workflows blends Web Audio API precision with tactile visual feedback. Users expect zero-latency controls paired with clean, uncluttered visual meters.',
      'By reducing visual noise and emphasizing primary action states, creative tools stay out of the way of musical inspiration.'
    ],
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  {
    id: 4,
    date: 'March 12, 2025',
    category: 'Workflow',
    title: 'Mastering Minimalist Portfolio Systems',
    excerpt: 'How structured grid hairlines and focused typography elevate digital resumes above noisy templates.',
    content: [
      'A portfolio should act as a curated gallery rather than an overcrowded bulletin board. Subtle 1px dividers, generous whitespace, and a single vibrant accent color establish immediate trust.',
      'Keep your core value proposition visible above the fold and allow visitors to explore deeper case studies on demand.'
    ],
    gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)'
  }
];

const PRODUCTS_DATA = [
  {
    id: 101,
    title: 'AndiCV React UI Kit',
    category: 'Template',
    price: 29.0,
    rating: 5,
    gradient: 'linear-gradient(135deg, #50a3a2 0%, #78cc6d 100%)',
    description: 'Complete modular React & Tailwind CSS vCard system with dark mode and custom animations.'
  },
  {
    id: 102,
    title: 'Minimalist Icon Pack (400+)',
    category: 'Assets',
    price: 18.0,
    rating: 5,
    gradient: 'linear-gradient(135deg, #3a7bd5 0%, #00d2ff 100%)',
    description: 'Pixel-aligned 24px vector stroke icons crafted for modern SaaS and portfolio interfaces.'
  },
  {
    id: 103,
    title: 'Ambient Synth Loops Vol. 2',
    category: 'Audio',
    price: 24.0,
    rating: 4,
    gradient: 'linear-gradient(135deg, #834d9b 0%, #d04ed6 100%)',
    description: '45 royalty-free 24-bit WAV atmospheric stems and melodic loops for creators.'
  },
  {
    id: 104,
    title: 'Full-Stack Freelance Notion OS',
    category: 'Productivity',
    price: 19.0,
    rating: 5,
    gradient: 'linear-gradient(135deg, #f2994a 0%, #f2c94c 100%)',
    description: 'Client CRM, project sprint tracker, and automated invoice calculator for solo developers.'
  }
];

// ============================================================================
// CUSTOM SVG & SUB-COMPONENTS
// ============================================================================

/**
 * Custom SVG Portrait Illustration matching the studio portrait aesthetic
 * (clean light textured studio backdrop, glasses, heather-grey t-shirt, crossed arms)
 * Zero external image URLs so it renders crisply and reliably 100% of the time.
 */
const AndiPortraitGraphic = ({ accentColor }) => (
  <div className="relative w-full h-full overflow-hidden select-none bg-[#dfe4e8]">
    <svg
      viewBox="0 0 480 420"
      className="w-full h-full object-cover"
      preserveAspectRatio="xMidYMin slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="studioBackdrop" cx="50%" cy="38%" r="68%">
          <stop offset="0%" stopColor="#f3f5f7" />
          <stop offset="65%" stopColor="#dfe4e8" />
          <stop offset="100%" stopColor="#c9d1d8" />
        </radialGradient>
        <linearGradient id="shirtGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9aa8b4" />
          <stop offset="50%" stopColor="#7f8f9d" />
          <stop offset="100%" stopColor="#657584" />
        </linearGradient>
        <linearGradient id="shirtShadow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#5d6c7a" />
          <stop offset="100%" stopColor="#7b8b99" />
        </linearGradient>
        <linearGradient id="skinGrad" x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#e8b896" />
          <stop offset="60%" stopColor="#d79f79" />
          <stop offset="100%" stopColor="#be835d" />
        </linearGradient>
        <linearGradient id="skinShade" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c98e68" />
          <stop offset="100%" stopColor="#a96e4b" />
        </linearGradient>
        <linearGradient id="hairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#262930" />
          <stop offset="100%" stopColor="#121417" />
        </linearGradient>
        <filter id="softShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#1e293b" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Studio Wall Background with subtle plaster texture */}
      <rect width="480" height="420" fill="url(#studioBackdrop)" />
      <g opacity="0.18" fill="#94a3b8">
        <circle cx="85" cy="70" r="1.2" />
        <circle cx="140" cy="120" r="1" />
        <circle cx="380" cy="95" r="1.4" />
        <circle cx="410" cy="180" r="1" />
        <circle cx="65" cy="210" r="1.3" />
        <circle cx="340" cy="50" r="1" />
      </g>

      {/* Subtle studio rim light halo */}
      <ellipse cx="245" cy="165" rx="140" ry="145" fill="#ffffff" opacity="0.45" />

      {/* Torso & Shoulders (Heather Grey Crewneck T-Shirt) */}
      <g filter="url(#softShadow)">
        {/* Left & Right Shoulders */}
        <path
          d="M115 390 C112 315, 132 268, 178 252 L222 242 L286 245 C332 256, 358 295, 362 390 Z"
          fill="url(#shirtGrad)"
        />
        {/* Sleeve folds */}
        <path
          d="M142 292 C164 306, 178 332, 184 362"
          stroke="#5f6f7d"
          strokeWidth="3"
          fill="none"
          opacity="0.55"
        />
        <path
          d="M335 288 C316 306, 305 330, 300 358"
          stroke="#5f6f7d"
          strokeWidth="3"
          fill="none"
          opacity="0.55"
        />
        {/* Crewneck Collar */}
        <path
          d="M196 244 C216 276, 266 276, 286 244 C272 252, 214 252, 196 244 Z"
          fill="#5c6b79"
        />
        <path
          d="M193 245 C215 282, 268 282, 289 245"
          stroke="#8a99a7"
          strokeWidth="4.5"
          fill="none"
          strokeLinecap="round"
        />

        {/* Neck */}
        <path
          d="M214 196 L210 248 C228 266, 258 266, 272 246 L268 196 Z"
          fill="url(#skinShade)"
        />
        {/* Chin Shadow on Neck */}
        <path
          d="M214 198 C232 222, 256 222, 269 198 Z"
          fill="#8f5838"
          opacity="0.45"
        />

        {/* Crossed Arms Foreground */}
        {/* Back forearm */}
        <path
          d="M150 342 C188 326, 265 322, 336 336 C348 342, 352 374, 338 386 C272 394, 188 394, 146 382 C136 372, 138 348, 150 342 Z"
          fill="url(#skinShade)"
        />
        {/* Front forearm (crossed over) */}
        <path
          d="M144 334 C205 344, 282 340, 342 325 C354 330, 355 364, 340 375 C276 388, 196 386, 142 370 C132 360, 134 340, 144 334 Z"
          fill="url(#skinGrad)"
        />
        {/* Forearm muscle contour & watch/wrist detail */}
        <path
          d="M185 352 C226 358, 272 355, 314 345"
          stroke="#b37854"
          strokeWidth="2.5"
          fill="none"
          opacity="0.5"
          strokeLinecap="round"
        />
        {/* T-shirt lower torso under arms */}
        <path
          d="M152 374 L334 374 L342 420 L144 420 Z"
          fill="url(#shirtShadow)"
        />
      </g>

      {/* Head & Facial Features */}
      <g>
        {/* Ears */}
        <ellipse cx="195" cy="146" rx="8" ry="15" fill="#cf9570" />
        <ellipse cx="291" cy="146" rx="8" ry="15" fill="#c18762" />

        {/* Face Base */}
        <path
          d="M198 106 C198 76, 288 76, 288 106 L288 152 C288 186, 264 208, 244 208 C222 208, 198 186, 198 152 Z"
          fill="url(#skinGrad)"
        />

        {/* Subtle Beard / Goatee Stubble Shading */}
        <path
          d="M202 152 C204 184, 224 206, 244 206 C264 206, 284 184, 285 152 C281 174, 266 188, 244 188 C222 188, 206 174, 202 152 Z"
          fill="#4a372c"
          opacity="0.24"
        />
        {/* Mustache & Chin Beard */}
        <path
          d="M229 169 C237 165, 253 165, 261 169 C258 172, 232 172, 229 169 Z"
          fill="#2d221c"
          opacity="0.65"
        />
        <path
          d="M236 184 C241 186, 249 186, 254 184 C252 192, 238 192, 236 184 Z"
          fill="#2d221c"
          opacity="0.55"
        />

        {/* Hair (Textured Modern Crop) */}
        <path
          d="M195 128 C191 96, 202 68, 234 63 C258 59, 285 68, 291 92 C295 106, 293 122, 289 130 C287 108, 279 94, 264 91 C246 88, 222 93, 206 105 C201 112, 198 120, 195 128 Z"
          fill="url(#hairGrad)"
        />
        {/* Hair Volume Highlights */}
        <path
          d="M214 74 C234 65, 262 67, 278 78"
          stroke="#3b404b"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />

        {/* Eyebrows */}
        <path
          d="M213 124 C221 120, 231 121, 237 124"
          stroke="#1e1c1a"
          strokeWidth="3.4"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M253 124 C260 121, 270 120, 277 124"
          stroke="#1e1c1a"
          strokeWidth="3.4"
          fill="none"
          strokeLinecap="round"
        />

        {/* Eyes */}
        <ellipse cx="226" cy="135" rx="5.5" ry="3.2" fill="#ffffff" />
        <circle cx="227" cy="135" r="2.4" fill="#1f1b18" />
        <ellipse cx="264" cy="135" rx="5.5" ry="3.2" fill="#ffffff" />
        <circle cx="265" cy="135" r="2.4" fill="#1f1b18" />

        {/* Modern Rectangular Dark-Rim Glasses */}
        <g stroke="#18191c" strokeWidth="3.2" fill="rgba(255,255,255,0.12)">
          <rect x="208" y="125" width="33" height="20" rx="4" />
          <rect x="249" y="125" width="33" height="20" rx="4" />
        </g>
        {/* Glasses Bridge & Temple */}
        <path d="M241 133 L249 133" stroke="#18191c" strokeWidth="3.2" />
        <path d="M198 132 L208 133" stroke="#18191c" strokeWidth="2.8" />
        <path d="M282 133 L289 132" stroke="#18191c" strokeWidth="2.8" />
        {/* Subtle Glass Lens Glare */}
        <path d="M213 129 L221 141" stroke="#ffffff" strokeWidth="1.5" opacity="0.45" />
        <path d="M254 129 L262 141" stroke="#ffffff" strokeWidth="1.5" opacity="0.45" />

        {/* Nose */}
        <path
          d="M245 135 L248 154 C245 157, 240 157, 238 154"
          stroke="#a86d49"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />

        {/* Confident Slight Smile */}
        <path
          d="M232 174 C240 179, 251 179, 258 174"
          stroke="#7c4732"
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
        />
      </g>
    </svg>
  </div>
);

/**
 * Custom Social Icons matching the exact row in the screenshot:
 * Dribbble (Basketball globe), X (Twitter), GitHub, Spotify, LinkedIn
 */
const SocialIconRow = ({ darkMode, accentColor }) => {
  const iconClass = `w-4 h-4 transition-colors duration-200 cursor-pointer ${
    darkMode ? 'text-gray-300 hover:text-white' : 'text-[#323232]'
  }`;

  return (
    <div className="flex items-center justify-center gap-4 mt-3.5">
      {/* Dribbble */}
      <a
        href="#dribbble"
        onClick={(e) => e.preventDefault()}
        aria-label="Dribbble"
        className="p-1 transition-transform hover:-translate-y-0.5"
        style={{ color: undefined }}
      >
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
        </svg>
      </a>

      {/* X (Twitter) */}
      <a
        href="#x"
        onClick={(e) => e.preventDefault()}
        aria-label="X"
        className="p-1 transition-transform hover:-translate-y-0.5"
      >
        <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </a>

      {/* GitHub */}
      <a
        href="#github"
        onClick={(e) => e.preventDefault()}
        aria-label="GitHub"
        className="p-1 transition-transform hover:-translate-y-0.5"
      >
        <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      </a>

      {/* Spotify */}
      <a
        href="#spotify"
        onClick={(e) => e.preventDefault()}
        aria-label="Spotify"
        className="p-1 transition-transform hover:-translate-y-0.5"
      >
        <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424c-.18.295-.563.387-.857.207-2.35-1.434-5.305-1.76-8.786-.963-.335.077-.67-.133-.746-.469-.077-.336.132-.67.469-.746 3.809-.87 7.076-.496 9.713 1.115.293.18.386.563.207.856zm1.224-2.723c-.226.367-.706.482-1.072.257-2.687-1.652-6.785-2.131-9.965-1.166-.413.127-.848-.106-.973-.517-.125-.413.108-.848.52-.973 3.632-1.102 8.147-.568 11.234 1.328.366.226.48.707.256 1.071zm.105-2.835C14.692 8.95 9.375 8.775 6.297 9.71c-.493.15-1.016-.128-1.166-.62-.149-.493.129-1.016.621-1.166 3.532-1.073 9.404-.865 13.115 1.338.445.264.59.837.327 1.282-.264.443-.838.59-1.28.322z" />
        </svg>
      </a>

      {/* LinkedIn */}
      <a
        href="#linkedin"
        onClick={(e) => e.preventDefault()}
        aria-label="LinkedIn"
        className="p-1 transition-transform hover:-translate-y-0.5"
      >
        <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      </a>
    </div>
  );
};

/**
 * AndiCV Section Title with signature soft circular accent behind the first 1-2 letters
 * and crisp bottom hairline border.
 */
const SectionTitle = ({ highlight, rest, accentColor, darkMode }) => (
  <div
    className={`relative pb-4 mb-6 border-b ${
      darkMode ? 'border-[#33333d]' : 'border-[#eeeeee]'
    }`}
  >
    <h2
      className={`relative inline-block text-[20px] font-semibold tracking-tight z-10 ${
        darkMode ? 'text-white' : 'text-[#323232]'
      }`}
    >
      <span
        className="absolute -left-2.5 -top-0.5 w-8 h-8 rounded-full -z-10 opacity-25 transition-colors duration-300"
        style={{ backgroundColor: accentColor }}
      />
      <span style={{ color: accentColor }}>{highlight}</span>
      {rest}
    </h2>
  </div>
);

/**
 * Circular SVG Progress Ring for Coding Skills
 */
const CircularSkillRing = ({ name, percent, accentColor, darkMode }) => {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative w-24 h-24 flex items-center justify-center">
        <svg className="w-24 h-24 -rotate-90" viewBox="0 0 88 88">
          <circle
            cx="44"
            cy="44"
            r={radius}
            fill="none"
            stroke={darkMode ? '#353540' : '#eeeeee'}
            strokeWidth="6"
          />
          <circle
            cx="44"
            cy="44"
            r={radius}
            fill="none"
            stroke={accentColor}
            strokeWidth="6"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <span
          className={`absolute text-[15px] font-semibold ${
            darkMode ? 'text-white' : 'text-[#323232]'
          }`}
        >
          {percent}%
        </span>
      </div>
      <span
        className={`mt-2.5 text-[13px] font-medium ${
          darkMode ? 'text-gray-300' : 'text-[#646464]'
        }`}
      >
        {name}
      </span>
    </div>
  );
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Navigation & Theme State
  const [activeTab, setActiveTab] = useState('about');
  const [darkMode, setDarkMode] = useState(false);
  const [accentTheme, setAccentTheme] = useState(ACCENT_THEMES[0]);
  const [rtlMode, setRtlMode] = useState(false);

  // Typing Subtitle State
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState('Blogger');
  const [isDeleting, setIsDeleting] = useState(false);

  // Drawers, Modals & Notifications
  const [sideMenuOpen, setSideMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [selectedWork, setSelectedWork] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [workFilter, setWorkFilter] = useState('All');
  const [toastMessage, setToastMessage] = useState(null);

  // Cart State (Starts at 0 matching screenshot badge)
  const [cartItems, setCartItems] = useState([]);

  // Contact Form State
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const rightScrollRef = useRef(null);

  // Load Poppins Font dynamically
  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  // Typewriter cycling effect for subtitle under "Andhi Irawan"
  useEffect(() => {
    const currentFullRole = ROLES[roleIndex];
    const typingSpeed = isDeleting ? 45 : 95;

    const timer = setTimeout(() => {
      if (!isDeleting && displayedRole === currentFullRole) {
        setTimeout(() => setIsDeleting(true), 1800);
      } else if (isDeleting && displayedRole === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      } else {
        setDisplayedRole(
          isDeleting
            ? currentFullRole.substring(0, displayedRole.length - 1)
            : currentFullRole.substring(0, displayedRole.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedRole, isDeleting, roleIndex]);

  // Reset right panel scroll position on tab switch
  useEffect(() => {
    if (rightScrollRef.current) {
      rightScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setSelectedPost(null);
  }, [activeTab]);

  // Helper to show non-blocking toast notification
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  // Cart Actions
  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    triggerToast(`Added "${product.title}" to cart`);
  };

  const handleUpdateQty = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const totalCartPrice = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Download CV handler (generates clean printable/text CV download + modal)
  const handleDownloadCV = () => {
    setCvModalOpen(true);
  };

  const handleSaveCVFile = () => {
    const cvText = `ANDHI IRAWAN - WEB DESIGNER & FULL-STACK DEVELOPER
Location: Jakarta, Indonesia | Freelance: Available
Email: info@andhiirawan.my.id | Phone: +123 654 78900

SUMMARY
Web designer from Indonesia, Jakarta with rich experience in website design, full-stack architecture, WordPress and Magento development.

EXPERIENCE
- IT Director @ Facebook Inc. (2013 - Present)
- Front-end Developer @ Google Inc. (2011 - 2012)
- Senior Developer @ Abc Inc. (2009 - 2010)

EDUCATION
- Bachelor's Degree in Computer Science, IT University New York (2006 - 2008)
- Programming Course, Paris (2005 - 2006)
- Web Design Course, London (2004 - 2005)
`;
    const blob = new Blob([cvText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Andhi_Irawan_CV.txt';
    a.click();
    URL.revokeObjectURL(url);
    triggerToast('Andhi_Irawan_CV.txt downloaded!');
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      triggerToast('Please fill in all required fields.');
      return;
    }
    setContactSubmitted(true);
    triggerToast('Message sent successfully! Andi will reply shortly.');
    setContactForm({ name: '', email: '', message: '' });
  };

  // Theme-derived colors
  const accent = accentTheme.primary;
  const cardBg = darkMode ? 'bg-[#26262d]' : 'bg-white';
  const textPrimary = darkMode ? 'text-white' : 'text-[#323232]';
  const textSecondary = darkMode ? 'text-[#a2a2a8]' : 'text-[#646464]';
  const borderHairline = darkMode ? 'border-[#33333d]' : 'border-[#eeeeee]';

  const navItems = [
    { id: 'about', label: 'ABOUT', icon: User },
    { id: 'resume', label: 'RESUME', icon: FileText },
    { id: 'works', label: 'WORKS', icon: Eye },
    { id: 'blog', label: 'BLOG', icon: Newspaper },
    { id: 'contact', label: 'CONTACT', icon: Send },
    { id: 'products', label: 'PRODUCTS', icon: ShoppingCart }
  ];

  const filteredWorks =
    workFilter === 'All'
      ? WORKS_ITEMS
      : WORKS_ITEMS.filter((w) => w.category.toLowerCase() === workFilter.toLowerCase());

  return (
    <div
      dir={rtlMode ? 'rtl' : 'ltr'}
      style={{
        fontFamily: "'Poppins', sans-serif",
        background: `linear-gradient(135deg, ${accentTheme.gradientStart} 0%, ${accentTheme.gradientEnd} 100%)`
      }}
      className="relative min-h-screen w-full overflow-x-hidden flex items-center justify-center p-3 sm:p-6 lg:p-8 transition-all duration-500"
    >
      {/* Custom Styles for Slim Scrollbar & Floating Bubbles */}
      <style>{`
        .andicv-scroll::-webkit-scrollbar {
          width: 5px;
        }
        .andicv-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .andicv-scroll::-webkit-scrollbar-thumb {
          background: ${darkMode ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.16)'};
          border-radius: 9999px;
        }
        .andicv-scroll::-webkit-scrollbar-thumb:hover {
          background: ${accent};
        }
        @keyframes floatBubble {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-22px) scale(1.04); }
        }
        .bubble-1 { animation: floatBubble 9s ease-in-out infinite; }
        .bubble-2 { animation: floatBubble 12s ease-in-out infinite 2s; }
        .bubble-3 { animation: floatBubble 10s ease-in-out infinite 4s; }
        @keyframes panelFadeIn {
          from { opacity: 0; transform: translateX(10px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-panel {
          animation: panelFadeIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* Subtle Ambient Geometric Background Circles matching AndiCV stage */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="bubble-1 absolute -top-16 -left-16 w-72 h-72 rounded-full bg-white/10" />
        <div className="bubble-2 absolute top-1/4 right-12 w-48 h-48 rounded-full bg-white/10" />
        <div className="bubble-3 absolute -bottom-24 left-1/3 w-96 h-96 rounded-full bg-white/10" />
        <div className="bubble-1 absolute top-6 left-[51%] w-3.5 h-3.5 rounded-full bg-black/10" />
      </div>

      {/* ================================================================== */}
      {/* FLOATING RIGHT-EDGE QUICK CUSTOMIZER BAR (Matches Screenshot)      */}
      {/* ================================================================== */}
      <div
        className={`fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col shadow-xl rounded-l-md overflow-hidden border-l border-y ${
          darkMode ? 'bg-[#26262d] border-[#383844]' : 'bg-white border-gray-200'
        }`}
      >
        <button
          onClick={() => setDarkMode(!darkMode)}
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className={`w-10 h-10 flex items-center justify-center border-b transition-colors ${borderHairline} ${
            darkMode ? 'text-gray-200 hover:bg-[#32323c]' : 'text-[#323232] hover:bg-gray-50'
          }`}
        >
          <EyeOff className="w-4 h-4" />
        </button>
        <button
          onClick={() => setCustomizerOpen(!customizerOpen)}
          title="Theme Accent Colors"
          className={`w-10 h-10 flex items-center justify-center border-b transition-colors ${borderHairline} ${
            darkMode ? 'text-gray-200 hover:bg-[#32323c]' : 'text-[#323232] hover:bg-gray-50'
          }`}
        >
          <LifeBuoy className="w-4 h-4" />
        </button>
        <button
          onClick={() => setCartOpen(true)}
          title="Open Shopping Cart"
          className={`w-10 h-10 flex items-center justify-center border-b transition-colors ${borderHairline} ${
            darkMode ? 'text-gray-200 hover:bg-[#32323c]' : 'text-[#323232] hover:bg-gray-50'
          }`}
        >
          <ShoppingCart className="w-4 h-4" />
        </button>
        <button
          onClick={() => setRtlMode(!rtlMode)}
          title="Toggle LTR / RTL Direction"
          className={`w-10 h-10 flex items-center justify-center transition-colors ${
            darkMode ? 'text-gray-200 hover:bg-[#32323c]' : 'text-[#323232] hover:bg-gray-50'
          }`}
        >
          <LayoutGrid className="w-4 h-4" />
        </button>
      </div>

      {/* Accent Color Popover Drawer */}
      {customizerOpen && (
        <div
          className={`fixed right-12 top-1/2 -translate-y-1/2 z-50 w-56 p-4 rounded-lg shadow-2xl border ${cardBg} ${borderHairline}`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className={`text-xs font-semibold uppercase tracking-wider ${textPrimary}`}>
              Theme Accent
            </span>
            <button
              onClick={() => setCustomizerOpen(false)}
              className={`p-1 rounded hover:bg-black/5 ${textSecondary}`}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-5 gap-2 mb-3">
            {ACCENT_THEMES.map((t) => (
              <button
                key={t.name}
                onClick={() => setAccentTheme(t)}
                title={t.name}
                className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform hover:scale-110 ${
                  accentTheme.name === t.name ? 'ring-2 ring-offset-2 ring-gray-400' : ''
                }`}
                style={{ backgroundColor: t.primary }}
              >
                {accentTheme.name === t.name && <Check className="w-3.5 h-3.5 text-white" />}
              </button>
            ))}
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-full py-1.5 px-3 rounded text-xs font-medium text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: accent }}
          >
            {darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          </button>
        </div>
      )}

      {/* ================================================================== */}
      {/* MAIN CENTERED FLOATING VCARD CONTAINER                             */}
      {/* ================================================================== */}
      <div className="relative z-10 w-full max-w-[1160px] flex flex-col lg:flex-row items-center lg:items-stretch justify-center my-2 lg:my-0">
        {/* ---------------------------------------------------------------- */}
        {/* 1. LEFT FLOATING NAVIGATION SIDEBAR                              */}
        {/* ---------------------------------------------------------------- */}
        <aside className="w-full lg:w-[72px] flex lg:flex-col items-center justify-between lg:justify-start gap-2.5 lg:mr-3 mb-3 lg:mb-0 lg:mt-4 z-30">
          {/* Top Utility Mini-Card (Hamburger, Moon/Sun, Cart with Badge) */}
          <div
            className={`${cardBg} rounded-[4px] shadow-[0_10px_30px_rgba(0,0,0,0.08)] flex lg:flex-col items-center justify-around lg:justify-center w-auto lg:w-[72px] px-2 lg:px-0 py-1.5 lg:py-2 transition-colors duration-300`}
          >
            {/* Hamburger Menu Button */}
            <button
              onClick={() => setSideMenuOpen(true)}
              aria-label="Open Quick Menu"
              className={`w-10 h-10 lg:w-12 lg:h-11 flex items-center justify-center transition-colors ${textPrimary}`}
            >
              <div className="flex flex-col gap-[4px] w-[18px]">
                <span
                  className={`h-[2px] w-full rounded-full ${
                    darkMode ? 'bg-gray-200' : 'bg-[#323232]'
                  }`}
                />
                <span
                  className={`h-[2px] w-[13px] rounded-full ${
                    darkMode ? 'bg-gray-200' : 'bg-[#323232]'
                  }`}
                />
                <span
                  className={`h-[2px] w-[9px] rounded-full ${
                    darkMode ? 'bg-gray-200' : 'bg-[#323232]'
                  }`}
                />
              </div>
            </button>

            {/* Dark / Light Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle Dark Mode"
              className={`w-10 h-10 lg:w-12 lg:h-11 flex items-center justify-center transition-colors hover:opacity-80 ${textPrimary}`}
            >
              {darkMode ? (
                <Sun className="w-[18px] h-[18px] text-amber-400" />
              ) : (
                <Moon className="w-[18px] h-[18px] text-[#323232]" />
              )}
            </button>

            {/* Cart Button with Green Counter Badge */}
            <button
              onClick={() => setCartOpen(true)}
              aria-label="View Cart"
              className={`relative w-10 h-10 lg:w-12 lg:h-11 flex items-center justify-center transition-colors ${textPrimary}`}
            >
              <ShoppingCart className="w-[18px] h-[18px]" />
              <span
                style={{ backgroundColor: accent }}
                className="absolute top-1.5 right-1.5 lg:right-2 min-w-[16px] h-[16px] px-1 rounded-full text-[10px] font-semibold text-white flex items-center justify-center shadow-sm"
              >
                {totalCartCount}
              </span>
            </button>
          </div>

          {/* Primary Vertical Section Navigation Pills */}
          <nav
            className={`${cardBg} rounded-[4px] shadow-[0_10px_30px_rgba(0,0,0,0.08)] flex lg:flex-col items-center overflow-x-auto max-w-full lg:w-[72px] transition-colors duration-300`}
          >
            {navItems.map((item, idx) => {
              const IconComponent = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  style={{ color: isActive ? accent : undefined }}
                  className={`group relative flex flex-col items-center justify-center min-w-[66px] lg:w-[72px] h-[64px] lg:h-[70px] px-1 transition-all duration-200 ${
                    idx !== navItems.length - 1
                      ? `border-r lg:border-r-0 lg:border-b ${borderHairline}`
                      : ''
                  } ${
                    isActive
                      ? 'font-semibold'
                      : `${darkMode ? 'text-gray-300 hover:text-white' : 'text-[#323232]'}`
                  }`}
                >
                  <IconComponent
                    className="w-[18px] h-[18px] mb-1.5 transition-transform duration-200 group-hover:scale-110"
                    style={{ color: isActive ? accent : undefined }}
                  />
                  <span
                    className="text-[10px] tracking-[0.04em] uppercase font-medium"
                    style={{ color: isActive ? accent : undefined }}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* ---------------------------------------------------------------- */}
        {/* 2. CENTER-LEFT FIXED PROFILE CARD (Elevated Layer)               */}
        {/* ---------------------------------------------------------------- */}
        <section className="relative w-full lg:w-[445px] lg:h-[655px] shrink-0 z-20 mb-4 lg:mb-0">
          {/* Signature Translucent Green Offset Backdrop Layer Top-Left */}
          <div
            style={{ backgroundColor: accent }}
            className="hidden lg:block absolute -top-3.5 -left-3.5 w-full h-full rounded-[4px] opacity-30 pointer-events-none transition-colors duration-300"
          />

          {/* Main Elevated Profile Card */}
          <div
            className={`relative w-full h-full ${cardBg} rounded-[4px] shadow-[0_15px_45px_rgba(0,0,0,0.16)] flex flex-col justify-between overflow-hidden transition-colors duration-300`}
          >
            {/* Top Portrait Section with Signature Shallow V-Shaped Bottom Mask */}
            <div className="relative w-full h-[330px] sm:h-[365px] lg:h-[365px] shrink-0 overflow-hidden">
              <AndiPortraitGraphic accentColor={accent} />

              {/* Crisp Downward V-Shaped / Curved White Divider matching screenshot */}
              <svg
                viewBox="0 0 500 56"
                preserveAspectRatio="none"
                className="absolute bottom-[-1px] left-0 w-full h-[46px] pointer-events-none"
              >
                <polygon
                  points="0,0 250,54 500,0 500,56 0,56"
                  fill={darkMode ? '#26262d' : '#ffffff'}
                  className="transition-colors duration-300"
                />
              </svg>
            </div>

            {/* Middle Identity Info: Name, Animated Role Subtitle, Social Icons */}
            <div className="flex-1 flex flex-col items-center justify-center px-6 pt-1 pb-5 text-center">
              <h1
                className={`text-[30px] sm:text-[32px] font-normal tracking-tight leading-tight ${textPrimary}`}
              >
                Andhi Irawan
              </h1>

              {/* Typewriter Subtitle in Signature Accent Green */}
              <div className="h-6 mt-1 flex items-center justify-center">
                <span
                  style={{ color: accent }}
                  className="text-[14px] sm:text-[15px] font-normal tracking-wide"
                >
                  {displayedRole}
                </span>
                <span
                  style={{ backgroundColor: accent }}
                  className="inline-block w-[1.5px] h-4 ml-0.5 animate-pulse"
                />
              </div>

              {/* Social Media Row */}
              <SocialIconRow darkMode={darkMode} accentColor={accent} />
            </div>

            {/* Bottom Split Action Bar: DOWNLOAD CV | CONTACT ME */}
            <div
              className={`grid grid-cols-2 border-t ${borderHairline} h-[62px] shrink-0`}
            >
              <button
                onClick={handleDownloadCV}
                className={`group flex items-center justify-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] border-r ${borderHairline} transition-colors ${textPrimary}`}
              >
                <span className="group-hover:opacity-80 transition-opacity">DOWNLOAD CV</span>
                <Download
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                  style={{ color: undefined }}
                />
              </button>

              <button
                onClick={() => setActiveTab('contact')}
                className={`group flex items-center justify-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] transition-colors ${textPrimary}`}
              >
                <span className="group-hover:opacity-80 transition-opacity">CONTACT ME</span>
                <Send className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 3. RIGHT CONTENT PANEL (Layered slightly shorter vertically)     */}
        {/* ---------------------------------------------------------------- */}
        <main
          className={`relative w-full lg:flex-1 lg:h-[625px] lg:my-auto ${cardBg} rounded-[4px] lg:rounded-l-none shadow-[0_12px_38px_rgba(0,0,0,0.12)] overflow-hidden transition-colors duration-300 z-10`}
        >
          <div
            ref={rightScrollRef}
            className="andicv-scroll w-full h-full max-h-[75vh] lg:max-h-full overflow-y-auto p-6 sm:p-8"
          >
            {/* ============================================================ */}
            {/* TAB 1: ABOUT ME (Default Active matching screenshot)          */}
            {/* ============================================================ */}
            {activeTab === 'about' && (
              <div key="about" className="animate-panel">
                <SectionTitle
                  highlight="Ab"
                  rest="out Me"
                  accentColor={accent}
                  darkMode={darkMode}
                />

                {/* 2-Column Bio & Key-Value Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-8">
                  {/* Left Bio Column */}
                  <div
                    className={`md:pr-6 md:border-r ${borderHairline} text-[14px] leading-[1.8] ${textSecondary}`}
                  >
                    <p>
                        Hello! I&apos;m&nbsp;
                        <strong className={`font-semibold ${textPrimary}`}>
                          Andhi Irawan.
                        </strong>{' '}<br/>
                      Web developer from Indonesia, Jakarta. I have rich experience in web site
                      design and building, also I am good at Wordpress, Magento, Laravel and React. I love to talk with you
                      about our unique.
                    </p>
                  </div>

                  {/* Right Key-Value Pill Rows */}
                  <div className="flex flex-col justify-between space-y-2.5 text-[13.5px]">
                    {[
                      { label: 'Residence:', value: 'Indonesia' },
                      { label: 'Freelance:', value: 'Available' },
                      { label: 'Address:', value: 'Jakarta, Indonesia' }
                    ].map((row, index) => (
                      <div
                        key={row.label}
                        className={`flex items-center justify-between pb-2.5 ${
                          index !== 3 ? `border-b ${borderHairline}` : ''
                        }`}
                      >
                        <span
                          style={{ backgroundColor: accent }}
                          className="px-2 py-[2px] rounded-[2px] text-[12px] font-medium text-white leading-snug"
                        >
                          {row.label}
                        </span>
                        <span className={textSecondary}>{row.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* MY SERVICES SECTION */}
                <SectionTitle
                  highlight="My"
                  rest=" Services"
                  accentColor={accent}
                  darkMode={darkMode}
                />

                {/* 2x2 Services Grid with Cross Hairlines */}
                <div className="grid grid-cols-1 sm:grid-cols-2 mb-8">
                  {SERVICES_DATA.map((service, index) => {
                    const ServiceIcon = service.icon;
                    const isLeftCol = index % 2 === 0;
                    const isTopRow = index < 2;

                    return (
                      <div
                        key={service.id}
                        className={`flex flex-col items-center text-center p-6 transition-colors ${
                          isLeftCol ? `sm:border-r ${borderHairline}` : ''
                        } ${isTopRow ? `border-b ${borderHairline}` : 'border-b sm:border-b-0 ' + borderHairline}`}
                      >
                        <div
                          style={{ backgroundColor: accent }}
                          className="w-[58px] h-[58px] rounded-full flex items-center justify-center text-white mb-4 shadow-sm transition-transform duration-300 hover:scale-105"
                        >
                          <ServiceIcon className="w-6 h-6" />
                        </div>
                        <h3 className={`text-[15px] font-semibold mb-2 ${textPrimary}`}>
                          {service.title}
                        </h3>
                        <p className={`text-[13.5px] leading-[1.7] ${textSecondary}`}>
                          {service.description}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* PRICING SECTION (Completes full AndiCV About Page scroll) */}
                <SectionTitle
                  highlight="Pr"
                  rest="icing"
                  accentColor={accent}
                  darkMode={darkMode}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                  {PRICING_PLANS.map((plan, idx) => (
                    <div
                      key={plan.name}
                      className={`flex flex-col items-center text-center p-6 rounded-[4px] border ${borderHairline} ${
                        idx === 0 ? `sm:border-r` : ''
                      }`}
                    >
                      <div
                        style={{ color: accent }}
                        className="w-11 h-11 rounded-full flex items-center justify-center mb-2"
                      >
                        <Sparkles className="w-6 h-6" />
                      </div>
                      <h4 className={`text-[15px] font-semibold mb-2 ${textPrimary}`}>
                        {plan.name}
                      </h4>
                      <div className="flex items-baseline justify-center gap-1 mb-5">
                        <span className={`text-xs align-top ${textSecondary}`}>$</span>
                        <span className={`text-[34px] font-bold leading-none ${textPrimary}`}>
                          {plan.price}
                        </span>
                        <span className={`text-xs ${textSecondary}`}>{plan.period}</span>
                      </div>

                      <ul className="w-full space-y-2.5 text-[13px] mb-6">
                        {plan.features.map((feat) => (
                          <li
                            key={feat.text}
                            className={`flex items-center justify-center gap-1.5 ${
                              feat.included
                                ? textSecondary
                                : 'line-through opacity-45 ' + textSecondary
                            }`}
                          >
                            <span>{feat.text}</span>
                            {feat.badge && (
                              <span
                                style={{ backgroundColor: accent }}
                                className="text-[10px] text-white px-1.5 py-0.2 rounded"
                              >
                                {feat.badge}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>

                      <button
                        onClick={() => {
                          setActiveTab('contact');
                          triggerToast(`Selected ${plan.name} Plan ($${plan.price}/hr)`);
                        }}
                        className={`w-full pt-3.5 border-t ${borderHairline} text-[12px] font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors hover:opacity-80 ${textPrimary}`}
                      >
                        <span>BUY {plan.name}</span>
                        <ChevronRight className="w-3.5 h-3.5" style={{ color: accent }} />
                      </button>
                    </div>
                  ))}
                </div>

                {/* FUN FACTS SECTION */}
                <SectionTitle
                  highlight="Fu"
                  rest="n Facts"
                  accentColor={accent}
                  darkMode={darkMode}
                />

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {FUN_FACTS.map((fact) => {
                    const FactIcon = fact.icon;
                    return (
                      <div
                        key={fact.label}
                        className={`flex flex-col items-center text-center p-4 rounded-[4px] border ${borderHairline}`}
                      >
                        <FactIcon className="w-6 h-6 mb-2.5" style={{ color: accent }} />
                        <span className={`text-[13px] leading-snug ${textSecondary}`}>
                          {fact.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* TAB 2: RESUME (Timeline & Skills)                            */}
            {/* ============================================================ */}
            {activeTab === 'resume' && (
              <div key="resume" className="animate-panel">
                <SectionTitle
                  highlight="R"
                  rest="esume"
                  accentColor={accent}
                  darkMode={darkMode}
                />

                {/* Experience & Education 2-Column Timeline */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {/* Experience Column */}
                  <div className={`md:pr-5 md:border-r ${borderHairline}`}>
                    <div className="flex items-center gap-2.5 pb-3 mb-5 border-b border-dashed border-gray-300/60">
                      <Briefcase className="w-5 h-5" style={{ color: accent }} />
                      <h3 className={`text-[15px] font-semibold uppercase ${textPrimary}`}>
                        Experience
                      </h3>
                    </div>

                    <div className="space-y-6">
                      {EXPERIENCE_LIST.map((item, idx) => (
                        <div
                          key={item.role}
                          className={`pb-5 ${
                            idx !== EXPERIENCE_LIST.length - 1 ? `border-b ${borderHairline}` : ''
                          }`}
                        >
                          <span
                            style={{
                              borderColor: item.active ? accent : undefined,
                              color: item.active ? accent : undefined
                            }}
                            className={`inline-block text-[11px] font-medium px-2 py-0.5 rounded-[2px] border mb-2 ${
                              item.active
                                ? ''
                                : `${borderHairline} ${textSecondary}`
                            }`}
                          >
                            {item.period}
                          </span>
                          <h4 className={`text-[14.5px] font-semibold ${textPrimary}`}>
                            {item.role}
                          </h4>
                          <p className={`text-[12px] mb-2 ${textSecondary}`}>{item.company}</p>
                          <p className={`text-[13px] leading-relaxed ${textSecondary}`}>
                            {item.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Education Column */}
                  <div>
                    <div className="flex items-center gap-2.5 pb-3 mb-5 border-b border-dashed border-gray-300/60">
                      <GraduationCap className="w-5 h-5" style={{ color: accent }} />
                      <h3 className={`text-[15px] font-semibold uppercase ${textPrimary}`}>
                        Education
                      </h3>
                    </div>

                    <div className="space-y-6">
                      {EDUCATION_LIST.map((item, idx) => (
                        <div
                          key={item.degree}
                          className={`pb-5 ${
                            idx !== EDUCATION_LIST.length - 1 ? `border-b ${borderHairline}` : ''
                          }`}
                        >
                          <span
                            className={`inline-block text-[11px] font-medium px-2 py-0.5 rounded-[2px] border mb-2 ${borderHairline} ${textSecondary}`}
                          >
                            {item.period}
                          </span>
                          <h4 className={`text-[14.5px] font-semibold ${textPrimary}`}>
                            {item.degree}
                          </h4>
                          <p className={`text-[12px] mb-2 ${textSecondary}`}>{item.location}</p>
                          <p className={`text-[13px] leading-relaxed ${textSecondary}`}>
                            {item.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* MY SKILLS SECTION */}
                <SectionTitle
                  highlight="My"
                  rest=" Skills"
                  accentColor={accent}
                  darkMode={darkMode}
                />

                {/* Row 1: Design (Bars) & Languages (Dotted Scale) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {/* Design Progress Bars */}
                  <div className={`md:pr-5 md:border-r ${borderHairline}`}>
                    <div className="flex items-center gap-2 mb-4">
                      <Palette className="w-4 h-4" style={{ color: accent }} />
                      <h4 className={`text-[14px] font-semibold uppercase ${textPrimary}`}>
                        Design
                      </h4>
                    </div>
                    <div className="space-y-4">
                      {DESIGN_SKILLS.map((skill) => (
                        <div key={skill.name}>
                          <div className="flex justify-between text-[13px] mb-1.5">
                            <span className={textSecondary}>{skill.name}</span>
                            <span className={`font-medium ${textPrimary}`}>{skill.percent}%</span>
                          </div>
                          <div
                            className={`w-full h-[5px] rounded-full overflow-hidden ${
                              darkMode ? 'bg-[#353540]' : 'bg-[#eeeeee]'
                            }`}
                          >
                            <div
                              style={{ width: `${skill.percent}%`, backgroundColor: accent }}
                              className="h-full rounded-full transition-all duration-700"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Languages Dotted Rating */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Globe className="w-4 h-4" style={{ color: accent }} />
                      <h4 className={`text-[14px] font-semibold uppercase ${textPrimary}`}>
                        Languages
                      </h4>
                    </div>
                    <div className="space-y-4">
                      {LANGUAGE_SKILLS.map((lang) => (
                        <div key={lang.name}>
                          <div className="text-[13px] mb-1.5">
                            <span className={textSecondary}>{lang.name}</span>
                          </div>
                          <div className="flex items-center justify-between gap-1.5">
                            {Array.from({ length: 10 }).map((_, dotIdx) => (
                              <span
                                key={dotIdx}
                                style={{
                                  backgroundColor:
                                    dotIdx < lang.level
                                      ? accent
                                      : darkMode
                                      ? '#353540'
                                      : '#eeeeee'
                                }}
                                className="w-3 h-3 rounded-full transition-colors duration-300"
                              />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Row 2: Coding (Circular Rings) & Knowledge (Checkmarks) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Coding Circular Rings */}
                  <div className={`md:pr-5 md:border-r ${borderHairline}`}>
                    <div className="flex items-center gap-2 mb-4">
                      <Code2 className="w-4 h-4" style={{ color: accent }} />
                      <h4 className={`text-[14px] font-semibold uppercase ${textPrimary}`}>
                        Coding
                      </h4>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {CODING_SKILLS.map((skill) => (
                        <CircularSkillRing
                          key={skill.name}
                          name={skill.name}
                          percent={skill.percent}
                          accentColor={accent}
                          darkMode={darkMode}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Knowledge Checklist */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Sliders className="w-4 h-4" style={{ color: accent }} />
                      <h4 className={`text-[14px] font-semibold uppercase ${textPrimary}`}>
                        Knowledge
                      </h4>
                    </div>
                    <ul className="space-y-2.5 text-[13.5px]">
                      {KNOWLEDGE_ITEMS.map((item) => (
                        <li key={item} className="flex items-center gap-2.5">
                          <Check className="w-4 h-4 shrink-0" style={{ color: accent }} />
                          <span className={textSecondary}>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* TAB 3: WORKS (Filterable Portfolio Grid)                     */}
            {/* ============================================================ */}
            {activeTab === 'works' && (
              <div key="works" className="animate-panel">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b pb-4 mb-6 gap-3 border-[#eeeeee] dark:border-[#33333d]">
                  <h2
                    className={`relative inline-block text-[20px] font-semibold tracking-tight z-10 ${textPrimary}`}
                  >
                    <span
                      className="absolute -left-2.5 -top-0.5 w-8 h-8 rounded-full -z-10 opacity-25"
                      style={{ backgroundColor: accent }}
                    />
                    <span style={{ color: accent }}>R</span>ecent Works
                  </h2>

                  {/* Filter Tabs */}
                  <div className="flex flex-wrap items-center gap-3 text-[13px]">
                    {['All', 'Image', 'Gallery', 'Content', 'Music'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setWorkFilter(cat)}
                        style={{ color: workFilter === cat ? accent : undefined }}
                        className={`font-medium transition-colors ${
                          workFilter === cat ? 'font-semibold' : textSecondary
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2-Column Portfolio Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {filteredWorks.map((work) => (
                    <div
                      key={work.id}
                      onClick={() => setSelectedWork(work)}
                      className={`group cursor-pointer rounded-[4px] overflow-hidden border ${borderHairline} transition-all duration-300 hover:shadow-lg`}
                    >
                      {/* Stylized Architectural / Geometric Artwork Preview */}
                      <div
                        style={{ background: work.gradient }}
                        className="relative h-44 w-full overflow-hidden flex items-center justify-center"
                      >
                        <div className="w-24 h-24 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
                          <Eye className="w-8 h-8 text-white" />
                        </div>
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-end p-3">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity text-xs font-medium text-white bg-black/50 px-2.5 py-1 rounded">
                            View Case Study
                          </span>
                        </div>
                      </div>

                      <div className="p-4 text-center">
                        <h3
                          className={`text-[15px] font-semibold mb-1 transition-colors ${textPrimary}`}
                        >
                          {work.title}
                        </h3>
                        <span className={`text-[12px] ${textSecondary}`}>{work.category}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* TAB 4: BLOG (2-Column Articles & Full Reader View)           */}
            {/* ============================================================ */}
            {activeTab === 'blog' && (
              <div key="blog" className="animate-panel">
                {!selectedPost ? (
                  <>
                    <SectionTitle
                      highlight="B"
                      rest="log"
                      accentColor={accent}
                      darkMode={darkMode}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {BLOG_POSTS.map((post) => (
                        <article
                          key={post.id}
                          onClick={() => setSelectedPost(post)}
                          className={`group cursor-pointer rounded-[4px] overflow-hidden border ${borderHairline} flex flex-col transition-all duration-300 hover:shadow-md`}
                        >
                          <div
                            style={{ background: post.gradient }}
                            className="relative h-40 w-full flex items-center justify-center overflow-hidden"
                          >
                            <Newspaper className="w-10 h-10 text-white/80 transition-transform duration-500 group-hover:scale-110" />
                            <span
                              style={{ borderColor: accent, color: accent }}
                              className={`absolute bottom-3 left-3 text-[11px] font-medium px-2.5 py-0.5 rounded-[2px] border ${cardBg}`}
                            >
                              {post.date}
                            </span>
                          </div>

                          <div className="p-5 text-center flex-1 flex flex-col justify-between">
                            <div>
                              <h3
                                className={`text-[15px] font-semibold mb-2 transition-colors ${textPrimary}`}
                              >
                                {post.title}
                              </h3>
                              <p className={`text-[13px] leading-relaxed ${textSecondary}`}>
                                {post.excerpt}
                              </p>
                            </div>
                            <span
                              style={{ color: accent }}
                              className="mt-4 inline-block text-xs font-semibold uppercase tracking-wider"
                            >
                              Read Article →
                            </span>
                          </div>
                        </article>
                      ))}
                    </div>
                  </>
                ) : (
                  /* Single Blog Article Reader */
                  <div>
                    <button
                      onClick={() => setSelectedPost(null)}
                      style={{ color: accent }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider mb-4 hover:opacity-80"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back to All Articles
                    </button>

                    <div
                      style={{ background: selectedPost.gradient }}
                      className="h-48 w-full rounded-[4px] mb-5 flex items-center justify-center"
                    >
                      <Newspaper className="w-12 h-12 text-white/85" />
                    </div>

                    <div className="flex items-center gap-3 text-xs mb-2">
                      <span
                        style={{ backgroundColor: accent }}
                        className="text-white px-2 py-0.5 rounded-[2px] font-medium"
                      >
                        {selectedPost.category}
                      </span>
                      <span className={`flex items-center gap-1 ${textSecondary}`}>
                        <Calendar className="w-3.5 h-3.5" />
                        {selectedPost.date}
                      </span>
                    </div>

                    <h2 className={`text-xl font-semibold mb-4 ${textPrimary}`}>
                      {selectedPost.title}
                    </h2>

                    <div className={`space-y-4 text-[14px] leading-[1.8] ${textSecondary}`}>
                      {selectedPost.content.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ============================================================ */}
            {/* TAB 5: CONTACT (Map, Info Pills, Interactive Form)           */}
            {/* ============================================================ */}
            {activeTab === 'contact' && (
              <div key="contact" className="animate-panel">
                <SectionTitle
                  highlight="G"
                  rest="et in Touch"
                  accentColor={accent}
                  darkMode={darkMode}
                />

                {/* Stylized Vector Map Card (Jakarta, Indonesia) */}
                <div
                  className={`relative w-full h-44 rounded-[4px] overflow-hidden border ${borderHairline} mb-6`}
                >
                  <svg
                    viewBox="0 0 600 200"
                    className="w-full h-full object-cover"
                    preserveAspectRatio="xMidYMid slice"
                  >
                    <rect
                      width="600"
                      height="200"
                      fill={darkMode ? '#1e1e24' : '#e9eef2'}
                    />
                    {/* Map Grid Roads */}
                    <g
                      stroke={darkMode ? '#2e2e38' : '#ffffff'}
                      strokeWidth="6"
                      fill="none"
                    >
                      <path d="M0 45 L600 95" />
                      <path d="M0 140 L600 110" />
                      <path d="M130 0 L190 200" />
                      <path d="M410 0 L360 200" />
                      <path d="M260 0 L290 200" />
                    </g>
                    {/* Park Zone */}
                    <polygon
                      points="295,25 385,35 370,105 280,95"
                      fill={accent}
                      opacity="0.22"
                    />
                    {/* Center Location Pin */}
                    <circle cx="300" cy="100" r="22" fill={accent} opacity="0.22" />
                    <circle cx="300" cy="100" r="8" fill={accent} />
                  </svg>
                  <div
                    className={`absolute bottom-3 left-3 px-3 py-1 rounded text-xs font-medium shadow ${cardBg} ${textPrimary}`}
                  >
                    📍 Jakarta, Indonesia
                  </div>
                </div>

                {/* 2-Column Contact Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 text-[13px]">
                  {[
                    { label: 'Address:', value: 'Jakarta, Indonesia' },
                    { label: 'Email:', value: 'info@andhiirawan.my.id' },
                    { label: 'Phone:', value: '+123 654 78900' },
                    { label: 'Freelance:', value: 'Available' }
                  ].map((info) => (
                    <div
                      key={info.label}
                      className={`flex items-center justify-between pb-2.5 border-b ${borderHairline}`}
                    >
                      <span
                        style={{ backgroundColor: accent }}
                        className="px-2 py-[2px] rounded-[2px] text-[11.5px] font-medium text-white"
                      >
                        {info.label}
                      </span>
                      <span className={textSecondary}>{info.value}</span>
                    </div>
                  ))}
                </div>

                {/* Contact Form Section */}
                <SectionTitle
                  highlight="C"
                  rest="ontact Form"
                  accentColor={accent}
                  darkMode={darkMode}
                />

                {contactSubmitted ? (
                  <div
                    className={`p-6 rounded-[4px] border ${borderHairline} text-center space-y-3`}
                  >
                    <CheckCircle2
                      className="w-10 h-10 mx-auto"
                      style={{ color: accent }}
                    />
                    <h4 className={`text-base font-semibold ${textPrimary}`}>
                      Thank You! Your Message Has Been Sent.
                    </h4>
                    <p className={`text-xs ${textSecondary}`}>
                      Andhi Irawan will review your inquiry and respond within 24 hours.
                    </p>
                    <button
                      onClick={() => setContactSubmitted(false)}
                      style={{ backgroundColor: accent }}
                      className="mt-2 px-4 py-2 rounded text-xs font-semibold text-white uppercase tracking-wider"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={contactForm.name}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, name: e.target.value })
                        }
                        className={`w-full px-3.5 py-2.5 text-[13.5px] rounded-[3px] border outline-none transition-colors bg-transparent ${borderHairline} ${textPrimary} focus:border-[#78cc6d]`}
                      />
                      <input
                        type="email"
                        placeholder="Email Address"
                        value={contactForm.email}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, email: e.target.value })
                        }
                        className={`w-full px-3.5 py-2.5 text-[13.5px] rounded-[3px] border outline-none transition-colors bg-transparent ${borderHairline} ${textPrimary} focus:border-[#78cc6d]`}
                      />
                    </div>
                    <textarea
                      rows={4}
                      placeholder="Your Message"
                      value={contactForm.message}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, message: e.target.value })
                      }
                      className={`w-full px-3.5 py-2.5 text-[13.5px] rounded-[3px] border outline-none transition-colors bg-transparent resize-none ${borderHairline} ${textPrimary} focus:border-[#78cc6d]`}
                    />
                    <button
                      type="submit"
                      style={{ backgroundColor: accent }}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-[3px] text-[12px] font-semibold uppercase tracking-wider text-white shadow-sm transition-transform active:scale-95 hover:opacity-90"
                    >
                      <span>SEND MESSAGE</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* ============================================================ */}
            {/* TAB 6: PRODUCTS (Digital Storefront with Cart Integration)   */}
            {/* ============================================================ */}
            {activeTab === 'products' && (
              <div key="products" className="animate-panel">
                <div className="flex items-center justify-between border-b pb-4 mb-6 border-[#eeeeee] dark:border-[#33333d]">
                  <h2
                    className={`relative inline-block text-[20px] font-semibold tracking-tight z-10 ${textPrimary}`}
                  >
                    <span
                      className="absolute -left-2.5 -top-0.5 w-8 h-8 rounded-full -z-10 opacity-25"
                      style={{ backgroundColor: accent }}
                    />
                    <span style={{ color: accent }}>P</span>roducts
                  </h2>

                  <button
                    onClick={() => setCartOpen(true)}
                    style={{ color: accent }}
                    className="text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Cart ({totalCartCount})
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {PRODUCTS_DATA.map((product) => (
                    <div
                      key={product.id}
                      className={`rounded-[4px] overflow-hidden border ${borderHairline} flex flex-col justify-between transition-shadow hover:shadow-md`}
                    >
                      <div>
                        <div
                          style={{ background: product.gradient }}
                          className="h-36 w-full flex items-center justify-center relative"
                        >
                          <ShoppingCart className="w-9 h-9 text-white/85" />
                          <span
                            style={{ backgroundColor: accent }}
                            className="absolute top-3 right-3 text-white text-xs font-semibold px-2.5 py-0.5 rounded shadow"
                          >
                            ${product.price.toFixed(2)}
                          </span>
                        </div>
                        <div className="p-4">
                          <div className="flex items-center justify-between mb-1">
                            <span className={`text-[11px] uppercase tracking-wider ${textSecondary}`}>
                              {product.category}
                            </span>
                            <div className="flex items-center gap-0.5 text-amber-400">
                              {Array.from({ length: product.rating }).map((_, i) => (
                                <Star key={i} className="w-3 h-3 fill-current" />
                              ))}
                            </div>
                          </div>
                          <h3 className={`text-[15px] font-semibold mb-1.5 ${textPrimary}`}>
                            {product.title}
                          </h3>
                          <p className={`text-[12.5px] leading-relaxed ${textSecondary}`}>
                            {product.description}
                          </p>
                        </div>
                      </div>

                      <div className={`p-3 border-t ${borderHairline}`}>
                        <button
                          onClick={() => handleAddToCart(product)}
                          style={{ backgroundColor: accent }}
                          className="w-full py-2 rounded-[3px] text-xs font-semibold uppercase tracking-wider text-white flex items-center justify-center gap-1.5 transition-opacity hover:opacity-90"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* ================================================================== */}
      {/* SLIDE-OUT HAMBURGER MENU DRAWER                                    */}
      {/* ================================================================== */}
      {sideMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            onClick={() => setSideMenuOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
          />
          <div
            className={`relative z-10 w-72 max-w-[85vw] h-full ${cardBg} p-6 shadow-2xl flex flex-col justify-between`}
          >
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-gray-200/20">
                <span className={`text-lg font-semibold ${textPrimary}`}>
                  Andi<span style={{ color: accent }}>CV</span>
                </span>
                <button
                  onClick={() => setSideMenuOpen(false)}
                  className={`p-1.5 rounded-full hover:bg-black/5 ${textSecondary}`}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-1.5">
                {navItems.map((item) => {
                  const IconComp = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setSideMenuOpen(false);
                      }}
                      style={{ color: active ? accent : undefined }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded text-sm font-medium transition-colors ${
                        active ? 'bg-black/5 font-semibold' : textPrimary
                      }`}
                    >
                      <IconComp className="w-4 h-4" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={`pt-4 border-t ${borderHairline} text-xs ${textSecondary} space-y-2`}>
              <p>© 2026 Andhi Irawan. All rights reserved.</p>
              <button
                onClick={() => {
                  setSideMenuOpen(false);
                  handleDownloadCV();
                }}
                style={{ backgroundColor: accent }}
                className="w-full py-2.5 rounded text-white font-semibold uppercase tracking-wider text-center"
              >
                Download Resume
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* SHOPPING CART DRAWER                                               */}
      {/* ================================================================== */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
          />
          <div
            className={`relative z-10 w-80 sm:w-96 max-w-[90vw] h-full ${cardBg} p-6 shadow-2xl flex flex-col justify-between`}
          >
            <div>
              <div
                className={`flex items-center justify-between pb-4 mb-5 border-b ${borderHairline}`}
              >
                <div className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" style={{ color: accent }} />
                  <h3 className={`text-base font-semibold ${textPrimary}`}>
                    Your Cart ({totalCartCount})
                  </h3>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  className={`p-1 rounded hover:bg-black/5 ${textSecondary}`}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {cartItems.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <ShoppingCart className={`w-12 h-12 mx-auto opacity-25 ${textSecondary}`} />
                  <p className={`text-sm ${textSecondary}`}>No products in the cart.</p>
                  <button
                    onClick={() => {
                      setCartOpen(false);
                      setActiveTab('products');
                    }}
                    style={{ backgroundColor: accent }}
                    className="px-4 py-2 rounded text-xs font-semibold uppercase tracking-wider text-white"
                  >
                    Browse Products
                  </button>
                </div>
              ) : (
                <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className={`flex items-center justify-between gap-3 pb-3 border-b ${borderHairline}`}
                    >
                      <div className="flex-1 min-w-0">
                        <h4 className={`text-sm font-medium truncate ${textPrimary}`}>
                          {item.title}
                        </h4>
                        <span className={`text-xs ${textSecondary}`}>
                          ${item.price.toFixed(2)} × {item.qty}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleUpdateQty(item.id, -1)}
                          className={`w-6 h-6 rounded border ${borderHairline} flex items-center justify-center ${textPrimary}`}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className={`text-xs font-semibold w-5 text-center ${textPrimary}`}>
                          {item.qty}
                        </span>
                        <button
                          onClick={() => handleUpdateQty(item.id, 1)}
                          className={`w-6 h-6 rounded border ${borderHairline} flex items-center justify-center ${textPrimary}`}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className={`pt-4 border-t ${borderHairline} space-y-3`}>
                <div className="flex items-center justify-between text-sm font-semibold">
                  <span className={textSecondary}>Subtotal:</span>
                  <span className={textPrimary}>${totalCartPrice.toFixed(2)}</span>
                </div>
                <button
                  onClick={() => {
                    setCartItems([]);
                    setCartOpen(false);
                    triggerToast('Checkout complete! Download links sent.');
                  }}
                  style={{ backgroundColor: accent }}
                  className="w-full py-2.5 rounded text-xs font-semibold uppercase tracking-wider text-white shadow"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* WORK PORTFOLIO LIGHTBOX MODAL                                      */}
      {/* ================================================================== */}
      {selectedWork && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setSelectedWork(null)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <div
            className={`relative z-10 w-full max-w-lg rounded-[4px] overflow-hidden shadow-2xl ${cardBg}`}
          >
            <div
              style={{ background: selectedWork.gradient }}
              className="h-56 w-full flex items-center justify-center relative"
            >
              <ExternalLink className="w-12 h-12 text-white/85" />
              <button
                onClick={() => setSelectedWork(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between text-xs mb-2">
                <span
                  style={{ backgroundColor: accent }}
                  className="text-white px-2.5 py-0.5 rounded font-medium"
                >
                  {selectedWork.category}
                </span>
                <span className={textSecondary}>
                  Client: {selectedWork.client} • {selectedWork.date}
                </span>
              </div>
              <h3 className={`text-xl font-semibold mb-2 ${textPrimary}`}>
                {selectedWork.title}
              </h3>
              <p className={`text-sm leading-relaxed ${textSecondary}`}>
                {selectedWork.description}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* CV PREVIEW & DOWNLOAD MODAL                                        */}
      {/* ================================================================== */}
      {cvModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setCvModalOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <div
            className={`relative z-10 w-full max-w-md rounded-[4px] p-6 shadow-2xl ${cardBg}`}
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-gray-200/20">
              <h3 className={`text-base font-semibold ${textPrimary}`}>
                Andhi Irawan — Curriculum Vitae
              </h3>
              <button
                onClick={() => setCvModalOpen(false)}
                className={`p-1 rounded ${textSecondary}`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className={`space-y-3 text-xs leading-relaxed mb-6 ${textSecondary}`}>
              <p className={`font-semibold text-sm ${textPrimary}`}>
                Web Designer & Full-Stack Developer
              </p>
              <p>
                <strong>Location:</strong> Jakarta, Indonesia • <strong>Status:</strong> Available for
                Freelance
              </p>
              <p>
                <strong>Core Stack:</strong> React JS, WordPress, JavaScript, PHP/MySQL, UI/UX
                Design, Music Composition.
              </p>
              <p>
                <strong>Experience:</strong> IT Director at Facebook Inc. (2013–Present),
                Front-end Developer at Google Inc. (2011–2012).
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleSaveCVFile}
                style={{ backgroundColor: accent }}
                className="flex-1 py-2.5 rounded text-xs font-semibold uppercase tracking-wider text-white flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Save CV File
              </button>
              <button
                onClick={() => setCvModalOpen(false)}
                className={`px-4 py-2.5 rounded text-xs font-semibold uppercase border ${borderHairline} ${textPrimary}`}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* NON-BLOCKING TOAST NOTIFICATION                                    */}
      {/* ================================================================== */}
      {toastMessage && (
        <div
          style={{ borderLeftColor: accent }}
          className={`fixed bottom-5 right-5 z-50 border-l-4 px-4 py-3 rounded shadow-xl text-xs font-medium flex items-center gap-2.5 ${cardBg} ${textPrimary}`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: accent }} />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}