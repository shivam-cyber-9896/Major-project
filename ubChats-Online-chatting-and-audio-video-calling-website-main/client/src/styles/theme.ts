// Modern Color Palette for StreamChat
export const colors = {
  // Primary Colors
  primary: {
    50: '#6366f1',    // Deep Blue
    100: '#4f83e8',   // Light Blue
    500: '#3b5998',   // Medium Blue
    600: '#2563eb',   // Dark Blue
    700: '#1d4ed8',   // Darkest Blue
    900: '#111827',   // Ultra Dark Blue
  },
  
  // Secondary Colors
  secondary: {
    50: '#f3f4f6',    // Light Purple
    100: '#e9d5ff',   // Medium Purple
    500: '#a855f7',   // Dark Purple
    600: '#7c3aed',   // Deep Purple
    700: '#6366f1',   // Deepest Purple
    900: '#4c1d95',   // Ultra Dark Purple
  },
  
  // Accent Colors
  accent: {
    green: '#10b981',    // Success Green
    red: '#ef4444',      // Error Red
    yellow: '#f59e0b',   // Warning Yellow
    orange: '#f97316',   // Orange Accent
    pink: '#ec4899',     // Pink Accent
    cyan: '#06b6d4',    // Cyan Accent
    indigo: '#6366f1',   // Indigo Accent
  },
  
  // Neutral Colors
  neutral: {
    0: '#ffffff',      // White
    50: '#f9fafb',    // Off White
    100: '#f3f4f6',   // Light Gray
    200: '#e5e7eb',   // Medium Light Gray
    300: '#d1d5db',   // Light Gray
    400: '#9ca3af',   // Medium Gray
    500: '#6b7280',   // Medium Gray
    600: '#4b5563',   // Dark Gray
    700: '#374151',   // Dark Gray
    800: '#1f2937',   // Darker Gray
    900: '#111827',   // Darkest Gray
    950: '#030712',   // Ultra Dark Gray
  },
  
  // Semantic Colors
  semantic: {
    background: '#ffffff',
    surface: '#f8fafc',
    card: '#ffffff',
    border: '#e5e7eb',
    text: {
      primary: '#1f2937',
      secondary: '#6b7280',
      muted: '#9ca3af',
      inverse: '#ffffff',
    },
    status: {
      online: '#10b981',
      offline: '#6b7280',
      away: '#f59e0b',
      busy: '#f97316',
    },
    message: {
      sent: '#3b5998',
      received: '#4f83e8',
      timestamp: '#9ca3af',
    },
  },
  
  // Social Media Colors
  social: {
    google: '#4285f4',
    github: '#181717',
    twitter: '#1da1f2',
    facebook: '#1877f2',
    linkedin: '#0077b5',
  },
};

// Modern Typography Scale
export const typography = {
  fontFamily: {
    sans: ['Inter', 'system-ui', 'sans-serif'],
    mono: ['JetBrains Mono', 'Consolas', 'monospace'],
  },
  fontSize: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
  },
  fontWeight: {
    light: 400,
    normal: 500,
    medium: 600,
    semibold: 700,
    bold: 800,
  },
  lineHeight: {
    tight: 1.25,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 1.75,
  },
};

// Modern Spacing Scale
export const spacing = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  '2xl': '3rem',
  '3xl': '4rem',
};

// Modern Border Radius
export const borderRadius = {
  none: '0',
  sm: '0.125rem',
  base: '0.25rem',
  md: '0.375rem',
  lg: '0.5rem',
  xl: '0.75rem',
  full: '9999px',
};

// Modern Shadows
export const shadows = {
  sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
  base: '0 4px 6px rgba(0, 0, 0, 0.07)',
  md: '0 10px 15px rgba(0, 0, 0, 0.1)',
  lg: '0 20px 25px rgba(0, 0, 0, 0.15)',
  xl: '0 25px 50px rgba(0, 0, 0, 0.25)',
  inner: 'inset 0 2px 4px rgba(0, 0, 0, 0.06)',
};

// Modern Animation
export const animation = {
  duration: {
    fast: '150ms',
    normal: '300ms',
    slow: '500ms',
  },
  easing: {
    ease: 'cubic-bezier(0.4, 0, 0.2, 1)',
    easeIn: 'cubic-bezier(0, 0, 0.2, 1)',
    easeOut: 'cubic-bezier(0.4, 0, 0.6, 1)',
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
};

// Breakpoints
export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
};

// Theme Interface
export interface Theme {
  colors: typeof colors;
  typography: typeof typography;
  spacing: typeof spacing;
  borderRadius: typeof borderRadius;
  shadows: typeof shadows;
  animation: typeof animation;
  breakpoints: typeof breakpoints;
}

// Default Light Theme
export const lightTheme: Theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  animation,
  breakpoints,
};
