/**
 * Creative Technology Collective Brand Theme
 * Based on https://creativetechnologists.nl/
 */

export const CTCTheme = {
  colors: {
    // Primary palette - from creativetechnologists.nl
    background: '#0a0a0a',
    backgroundDark: '#050505',
    backgroundLight: '#1a1a1a',
    
    // Text colors - warm off-white from the site
    textPrimary: '#f5f5f0',
    textSecondary: '#d9d9d0',
    textMuted: '#a1a1aa',
    
    // Accent colors - warm off-white theme
    accent: '#f5f5f0',
    accentLight: '#ffffff',
    accentDark: '#d9d9d0',
    
    // Gradient stops - subtle warm tones
    gradientStart: '#f5f5f0',
    gradientEnd: '#d9d9d0',
    
    // UI elements
    border: '#2a2a2a',
    cardBackground: '#111111',
  },
  
  typography: {
    // Font families - using web-safe fallbacks
    fontDisplay: '"Instrument Serif", Georgia, serif',
    fontBody: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    fontMono: '"JetBrains Mono", "Fira Code", monospace',
    
    // Font sizes (in pixels, scale for video)
    sizes: {
      hero: 120,
      h1: 72,
      h2: 48,
      h3: 36,
      h4: 24,
      body: 18,
      small: 14,
      caption: 12,
    },
    
    // Font weights
    weights: {
      light: 300,
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    
    // Letter spacing
    letterSpacing: {
      tight: '-0.02em',
      normal: '0',
      wide: '0.1em',
      ultraWide: '0.3em',
    },
  },
  
  animation: {
    // Timing functions
    easing: {
      smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
      bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      snap: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    },
    
    // Duration in frames (at 30fps)
    duration: {
      fast: 15,    // 0.5s
      normal: 30,  // 1s
      slow: 60,    // 2s
      verySlow: 90, // 3s
    },
  },
  
  spacing: {
    xs: 8,
    sm: 16,
    md: 32,
    lg: 64,
    xl: 128,
  },
} as const;

// Gradient CSS helper
export const createGradient = (angle: number = 90) => 
  `linear-gradient(${angle}deg, ${CTCTheme.colors.gradientStart}, ${CTCTheme.colors.gradientEnd})`;

// Glow effect helper
export const createGlow = (color: string = CTCTheme.colors.accent, blur: number = 40) =>
  `0 0 ${blur}px ${color}40, 0 0 ${blur * 2}px ${color}20`;

export type CTCThemeType = typeof CTCTheme;
