export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  liveUrl?: string;
  imageUrl: string;
  accentTone: string;
  floatingBadge?: string;
  tags?: string[];
  isPending?: boolean;
  pendingBadge?: string;
  pendingNote?: string;
}

export interface SkillDetail {
  name: string;
  summary: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  skills: SkillDetail[];
}

export interface NavLinkItem {
  id: 'home' | 'about' | 'projects' | 'skills' | 'contact';
  label: string;
}

/**
 * Easy Photo & Link Configuration
 * Replace `heroPhoto` or `aboutPhoto` with Nada's real portrait URLs anytime.
 */
export const PORTFOLIO_PHOTOS = {
  // Replace with Nada's high-resolution hero portrait URL
  heroPhoto: '/assets/aistudio/download_8b3cbfb9.jpg',
  // Replace with Nada's circular profile photo URL for the About section
  aboutPhoto: '/assets/aistudio/download_8b3cbfb9.jpg',
};

export const CONTACT_LINKS = {
  whatsappUrl: 'https://wa.me/201091052656',
  // facebookUrl: 'https://facebook.com',
  instagramUrl: 'https://www.instagram.com/rebase.studiio/',
  linkedinUrl: 'https://linkedin.com',
  githubUrl: 'https://github.com',
};

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'flora-store',
    title: 'Flora Store',
    category: 'An elegant online boutique for curated makeup and beauty essentials.',
    description:
      'An elegant online boutique for curated makeup and beauty essentials.',
    liveUrl: 'https://flora-store-code-b6c4.vercel.app/',
    imageUrl: '/src/assets/images/project_flora_cosmetics_1797289765932.jpg',
    accentTone: 'from-[#FDF2F4] via-[#FCE7F3] to-[#FFF5F7]',
  },
  {
    id: 'daily-messages',
    title: 'Daily Messages',
    category: 'Interactive Minimalist Web App',
    description:
      'Calm, poetic daily reflection web application with crisp typographic rhythm, tactile micro-interactions, and distraction-free reading.',
    liveUrl: 'https://daily-message-for-you.vercel.app/',
    imageUrl: '/src/assets/images/project_daily_messages_3d_envelope_1796826567382.jpg',
    accentTone: 'from-[#FFF5F7] via-[#FDF2F4] to-[#FCE7F3]',
  },
  {
    id: 'happiness-company',
    title: 'Happiness Company',
    category: 'Luxury Resort Entertainment & Beach Holidays',
    description:
      'Vibrant, sun-drenched resort entertainment and coastal holiday experience blending serene turquoise aesthetics with joyful activity discovery.',
    liveUrl: 'https://code-desk-web.github.io/Happiness-Company/',
    imageUrl: '/src/assets/images/project_happiness_center_bokeh_1796827779550.jpg',
    accentTone: 'from-[#E0F7FA] via-[#FDF2F4] to-[#FCE7F3]',
  },
  {
    id: 'lumina-beauty',
    title: 'Lumina Beauty',
    category: 'Modern Cosmetics & Skincare Storefront',
    description:
      'Elevated beauty retail experience designed around luminous product photography, intuitive shade & formula discovery, and high-converting checkout.',
    liveUrl: 'https://lumina-shade-and-glow.vercel.app/',
    imageUrl: '/src/assets/images/project_lumina_rose_gold_marble_1796828007944.jpg',
    accentTone: 'from-[#FFF1F5] via-[#FDF2F4] to-[#FCE7F3]',
  },
  {
    id: 'starlight-catcher',
    title: 'Starlight Catcher — Interactive Web Game',
    category: 'Dreamy Night-Sky Browser Game',
    description:
      'Interactive night-sky arcade experience built with fluid HTML5 Canvas star physics, responsive controls, and luminous celestial visuals.',
    liveUrl: 'https://stars-catcher.vercel.app/',
    imageUrl: '/src/assets/images/project_starlight_catcher_1796906765034.jpg',
    accentTone: 'from-[#1E1B4B] via-[#312E81] to-[#FCE7F3]',
    tags: ['React', 'HTML5 Canvas', 'Game Logic'],
  },
  {
    id: 'alba-store',
    title: 'Alba Store',
    category: 'Luxury Accessories, Bags & Custom Perfumes E-Commerce',
    description:
      'Bespoke luxury e-commerce storefront featuring custom perfume curation, smooth cart architecture, and editorial product presentation.',
    // Re-enable once Alba Store is finished:
    // liveUrl: 'https://alba-store-nu.vercel.app/',
    isPending: true,
    pendingBadge: 'Pending',
    pendingNote: 'Coming soon — currently in progress',
    imageUrl: '/src/assets/images/project_alba_store_1796817396006.jpg',
    accentTone: 'from-[#FDF2F4] via-[#FCE7F3] to-[#FFF5F7]',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Clean, scalable architecture with type-safe UI engineering',
    skills: [
      {
        name: 'React',
        summary: 'Component-driven interfaces with predictable state and smooth rendering.',
      },
      {
        name: 'TypeScript',
        summary: 'Strict type safety for maintainable storefronts and complex web apps.',
      },
      {
        name: 'Next.js',
        summary: 'Fast, SEO-friendly routing and production-ready web architectures.',
      },
      {
        name: 'HTML5',
        summary: 'Semantic, accessible markup structured for speed and clarity.',
      },
      {
        name: 'CSS3',
        summary: 'Refined glassmorphism, fluid grids, and editorial visual precision.',
      },
      {
        name: 'Tailwind CSS',
        summary: 'Cohesive design systems built rapidly with disciplined spacing tokens.',
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Resilient server architectures, secure APIs, and scalable data layers',
    skills: [
      {
        name: 'Node.js',
        summary: 'Modular server applications and middleware pipelines built for speed and clarity.',
      },
      {
        name: 'API Security & Rate Limiting',
        summary: 'Request throttling, CORS hardening, and protective security headers.',
      },
      {
        name: 'Validation & Error Handling',
        summary: 'Strict request schema checks and centralized, predictable error responses.',
      },
      {
        name: 'Authentication & Authorization (JWT / OAuth)',
        summary: 'Stateless token sessions, OAuth flows, and role-based access control.',
      },
      {
        name: 'Deployment & Environment Variables',
        summary: 'Production server configuration, secret isolation, and reliable cloud releases.',
      },
    ],
  },
  {
    id: 'ui-motion',
    title: 'UI/UX & Motion',
    subtitle: 'Editorial hierarchy paired with purposeful micro-interactions',
    skills: [
      {
        name: 'Responsive Web Design',
        summary: 'Seamless layouts balanced from mobile screens to 1440px+ viewports.',
      },
      {
        name: 'Framer Motion Animations',
        summary: 'Buttery-smooth scroll reveals, shared layout indicators, and gentle transitions.',
      },
      {
        name: 'Interactive Prototyping',
        summary: 'Translating brand concepts into tactile, testable browser experiences.',
      },
      {
        name: 'Modern Typography',
        summary: 'Pairing expressive editorial serifs with crisp geometric body type.',
      },
    ],
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce & Web Apps',
    subtitle: 'Conversion-focused digital stores and custom workflows',
    skills: [
      {
        name: 'Shopping Cart Systems',
        summary: 'Frictionless bag drawers, quantity logic, and live subtotal updates.',
      },
      {
        name: 'Admin Dashboards',
        summary: 'Intuitive inventory, order tracking, and content management views.',
      },
      {
        name: 'Custom Product Configurators',
        summary: 'Interactive personalization flows for bespoke perfumes and accessories.',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Deployment',
    subtitle: 'Modern workflows from version control to global edge delivery',
    skills: [
      {
        name: 'Git & GitHub',
        summary: 'Clean branching, collaborative code reviews, and reliable version history.',
      },
      {
        name: 'Vercel Deployment',
        summary: 'Zero-downtime previews and fast global static and edge hosting.',
      },
      {
        name: 'AI-Assisted Rapid Prototyping',
        summary: 'Accelerating concept-to-production iteration while preserving craft.',
      },
    ],
  },
];
