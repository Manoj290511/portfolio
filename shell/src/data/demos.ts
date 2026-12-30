export type FrameworkFilter = 'all' | 'react' | 'angular' | 'vanilla';
export type CategoryFilter = 'all' | 'auth' | 'animations' | 'layouts';

export interface DemoItem {
  id: string;
  title: string;
  subtitle: string;
  framework: Exclude<FrameworkFilter, 'all'>;
  frameworkLabel: string;
  category: Exclude<CategoryFilter, 'all'>;
  categoryLabel: string;
  tags: string[];
  accent: string;
  previewType: 'auth' | 'motion' | 'layout';
  demoUrl: string;
  uxNote: string;
  highlights: string[];
}

export const DEMOS: DemoItem[] = [
  {
    id: 'react-split-login',
    title: 'Split-Screen Animated Auth',
    subtitle: 'Slide transition between Sign In & Sign Up with live password strength and error shake.',
    framework: 'react',
    frameworkLabel: 'React',
    category: 'auth',
    categoryLabel: 'Login & Auth',
    tags: ['React 18', 'TypeScript', 'CSS'],
    accent: '#38bdf8',
    previewType: 'auth',
    demoUrl: '/demos/react/?demo=split-login',
    uxNote:
      'Designed to remove page-reload friction between login and registration while giving instant inline feedback on password rules.',
    highlights: [
      'Smooth sliding brand overlay panel',
      'Floating labels & password visibility toggle',
      'Live strength meter & validation shake animation',
    ],
  },
  {
    id: 'angular-otp-login',
    title: 'Glassmorphic OTP Auth Flow',
    subtitle: 'Two-step email login with auto-advancing 6-digit OTP boxes and morphing success state.',
    framework: 'angular',
    frameworkLabel: 'Angular',
    category: 'auth',
    categoryLabel: 'Login & Auth',
    tags: ['Angular 14', 'Angular Animations', 'TypeScript', 'CSS'],
    accent: '#f43f5e',
    previewType: 'auth',
    demoUrl: '/demos/angular/?demo=otp-login',
    uxNote:
      'Built with Angular state-driven transitions so moving from email entry to OTP entry feels effortless, including full clipboard paste support.',
    highlights: [
      'Step transition powered by @angular/animations',
      'Auto-focus & paste-to-fill 6-digit OTP inputs',
      'Animated verification spinner to checkmark morph',
    ],
  },
  {
    id: 'vanilla-theme-login',
    title: 'Dual-Theme Minimalist Login',
    subtitle: 'Zero-framework TypeScript & CSS login with instant dark/light toggle and field states.',
    framework: 'vanilla',
    frameworkLabel: 'JS / TS',
    category: 'auth',
    categoryLabel: 'Login & Auth',
    tags: ['TypeScript', 'JavaScript', 'CSS Variables'],
    accent: '#fbbf24',
    previewType: 'auth',
    demoUrl: '/demos/vanilla/?demo=theme-login',
    uxNote:
      'Shows clean CSS custom properties and accessible focus states without any runtime UI library overhead.',
    highlights: [
      'CSS variable-driven dark & light theme switch',
      'Real-time email & password validation badges',
      'Subtle animated gradient border focus ring',
    ],
  },
  {
    id: 'react-morph-bento',
    title: 'Expandable Bento & Staggered Feed',
    subtitle: 'Interactive dashboard cards that expand smoothly with staggered list reveals.',
    framework: 'react',
    frameworkLabel: 'React',
    category: 'animations',
    categoryLabel: 'Animations',
    tags: ['React 18', 'TypeScript', 'CSS Transitions'],
    accent: '#818cf8',
    previewType: 'motion',
    demoUrl: '/demos/react/?demo=morph-bento',
    uxNote:
      'Demonstrates progressive disclosure: high-level metrics stay scannable until clicked, then expand smoothly with choreographed children.',
    highlights: [
      'Choreographed staggered list animations',
      'Smooth grid-to-detail expand state',
      'Filter pills with animated active indicator',
    ],
  },
  {
    id: 'angular-action-toast',
    title: 'Morphing Button & Toast Stack',
    subtitle: 'Smart submit button morphing Save → Loading → Saved ✓ paired with an Angular toast queue.',
    framework: 'angular',
    frameworkLabel: 'Angular',
    category: 'animations',
    categoryLabel: 'Animations',
    tags: ['Angular 14', 'Angular Animations', 'RxJS', 'CSS'],
    accent: '#fb7185',
    previewType: 'motion',
    demoUrl: '/demos/angular/?demo=action-toast',
    uxNote:
      'Keeps action feedback close to the user’s cursor on the button itself while queuing non-blocking toast confirmations.',
    highlights: [
      'Multi-state morphing CTA button',
      'Enter/leave staggered toast notifications',
      'Simulate success, warning, and error states',
    ],
  },
  {
    id: 'vanilla-magnetic-ui',
    title: 'Magnetic Buttons & 3D Tilt Lab',
    subtitle: 'Pure JavaScript pointer-tracking magnetic buttons, ripple waves, and 3D perspective cards.',
    framework: 'vanilla',
    frameworkLabel: 'JS / TS',
    category: 'animations',
    categoryLabel: 'Animations',
    tags: ['JavaScript', 'CSS 3D', 'requestAnimationFrame'],
    accent: '#34d399',
    previewType: 'motion',
    demoUrl: '/demos/vanilla/?demo=magnetic-ui',
    uxNote:
      'Tactile GPU-accelerated micro-interactions using transforms and CSS radial highlights at 60fps.',
    highlights: [
      'Pointer-tracking magnetic button attraction',
      'Dynamic 3D perspective card tilt & glare',
      'Click-originated ripple feedback',
    ],
  },
  {
    id: 'react-pricing-motion',
    title: 'Animated Pricing Switcher',
    subtitle: 'Sliding pill billing toggle with smooth animated numbers and spotlight hover cards.',
    framework: 'react',
    frameworkLabel: 'React',
    category: 'layouts',
    categoryLabel: 'Layouts',
    tags: ['React 18', 'TypeScript', 'CSS'],
    accent: '#22d3ee',
    previewType: 'layout',
    demoUrl: '/demos/react/?demo=pricing-motion',
    uxNote:
      'Makes billing frequency comparison immediate with an animated number transition and clear visual hierarchy on the recommended plan.',
    highlights: [
      'Sliding pill Monthly / Yearly toggle',
      'Smooth count-up price interpolation',
      'Cursor-reactive spotlight border on cards',
    ],
  },
  {
    id: 'angular-dashboard-shell',
    title: 'Collapsible SaaS Shell & Command Bar',
    subtitle: 'Responsive Angular app shell with sidebar collapse, shimmer skeleton, and Ctrl+K palette.',
    framework: 'angular',
    frameworkLabel: 'Angular',
    category: 'layouts',
    categoryLabel: 'Layouts',
    tags: ['Angular 14', 'TypeScript', 'CSS Grid'],
    accent: '#f97316',
    previewType: 'layout',
    demoUrl: '/demos/angular/?demo=dashboard-shell',
    uxNote:
      'Combines clean layout architecture, keyboard-first navigation (Ctrl/Cmd+K), and realistic skeleton loading transitions.',
    highlights: [
      'Animated collapsible sidebar navigation',
      'Interactive Ctrl+K / button command palette',
      'Skeleton shimmer to live data reload toggle',
    ],
  },
];
