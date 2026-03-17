import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig, spring } from 'remotion';

interface ASCIIPortraitProps {
  readonly width?: number;
  readonly height?: number;
  readonly density?: 'low' | 'medium' | 'high';
  readonly animated?: boolean;
  readonly style?: React.CSSProperties;
}

// ASCII characters ordered by density (dark to light)
const ASCII_CHARS = '@%#*+=-:. ';

/**
 * Generates an ASCII art pattern that animates to reveal a portrait-like shape
 * Similar to the branding image effect
 */
export const ASCIIPortrait: React.FC<ASCIIPortraitProps> = ({
  width = 300,
  height = 400,
  density = 'medium',
  animated = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance animation
  const entrance = animated
    ? spring({
        frame,
        fps,
        config: { damping: 100, mass: 0.8 },
      })
    : 1;

  const opacity = interpolate(entrance, [0, 1], [0, 1]);

  // Character dimensions based on density
  const charSizes = {
    low: { fontSize: 14, cols: 30, rows: 35 },
    medium: { fontSize: 10, cols: 45, rows: 50 },
    high: { fontSize: 7, cols: 65, rows: 70 },
  };

  const { fontSize, cols, rows } = charSizes[density];

  // Generate ASCII pattern that forms a face/portrait shape
  const generatePattern = () => {
    const lines: string[] = [];

    for (let row = 0; row < rows; row++) {
      let line = '';
      for (let col = 0; col < cols; col++) {
        // Calculate position relative to center
        const centerX = cols / 2;
        const centerY = rows * 0.4;

        const dx = (col - centerX) / (cols * 0.3);
        const dy = (row - centerY) / (rows * 0.35);

        // Create an oval/face shape
        const distance = Math.sqrt(dx * dx + dy * dy * 0.6);

        // Animated reveal effect
        const revealProgress = interpolate(
          frame,
          [0, 90],
          [0, 1],
          { extrapolateRight: 'clamp' }
        );

        const revealThreshold = (row / rows + col / cols) / 2;

        if (revealProgress < revealThreshold) {
          line += ' ';
          continue;
        }

        // Create a face-like pattern
        if (distance < 0.8) {
          // Inside the face area
          const noise = Math.sin(row * 0.5 + col * 0.3 + frame * 0.02) * 0.5 + 0.5;
          const charIndex = Math.floor(noise * (ASCII_CHARS.length - 1));
          line += ASCII_CHARS[charIndex];
        } else if (distance < 1.2) {
          // Edge of face - use denser characters
          const edgeNoise = Math.cos(row * 0.8 + col * 0.5 + frame * 0.01);
          if (edgeNoise > 0.3) {
            line += ASCII_CHARS[Math.floor(Math.random() * 4)];
          } else {
            line += ASCII_CHARS[5 + Math.floor(Math.random() * 3)];
          }
        } else {
          // Outside - sparse characters
          const sparse = Math.random();
          if (sparse < 0.1) {
            line += '+';
          } else if (sparse < 0.2) {
            line += '-';
          } else {
            line += ' ';
          }
        }
      }
      lines.push(line);
    }

    return lines;
  };

  const pattern = generatePattern();

  return (
    <div
      style={{
        width,
        height,
        overflow: 'hidden',
        opacity,
        ...style,
      }}
    >
      <pre
        style={{
          margin: 0,
          fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
          fontSize,
          lineHeight: 1.0,
          color: 'rgba(255, 255, 255, 0.8)',
          whiteSpace: 'pre',
          letterSpacing: '0.05em',
        }}
      >
        {pattern.join('\n')}
      </pre>
    </div>
  );
};

/**
 * Static ASCII pattern that mimics the exact style from the branding image
 */
export const StaticASCIIPattern: React.FC<{
  readonly width?: number;
  readonly height?: number;
  readonly style?: React.CSSProperties;
}> = ({ width = 250, height = 450, style }) => {
  const frame = useCurrentFrame();

  // Create a pattern similar to the branding image
  const generateStaticPattern = () => {
    const lines: string[] = [];
    const cols = 35;
    const rows = 45;

    for (let row = 0; row < rows; row++) {
      let line = '';
      for (let col = 0; col < cols; col++) {
        // Create gradient from dense (left) to sparse (right)
        const densityGradient = 1 - col / cols;

        // Add some vertical variation
        const verticalVariation = Math.sin(row * 0.3) * 0.3 + 0.5;

        // Combine for character selection
        const combined = densityGradient * verticalVariation;

        // Animated subtle variation
        const animOffset = Math.sin((row + col + frame * 0.1) * 0.2) * 0.1;
        const finalDensity = Math.max(0, Math.min(1, combined + animOffset));

        // Character selection based on density
        if (finalDensity > 0.7) {
          const chars = '@#%&';
          line += chars[Math.floor(Math.random() * chars.length)];
        } else if (finalDensity > 0.5) {
          const chars = '*+=-:';
          line += chars[Math.floor(Math.random() * chars.length)];
        } else if (finalDensity > 0.2) {
          const chars = '+-:.';
          line += chars[Math.floor(Math.random() * chars.length)];
        } else {
          line += ' ';
        }
      }
      lines.push(line);
    }

    return lines;
  };

  const pattern = generateStaticPattern();

  return (
    <div
      style={{
        width,
        height,
        overflow: 'hidden',
        ...style,
      }}
    >
      <pre
        style={{
          margin: 0,
          fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
          fontSize: 9,
          lineHeight: 1.0,
          color: 'rgba(255, 255, 255, 0.6)',
          whiteSpace: 'pre',
          letterSpacing: '0.02em',
        }}
      >
        {pattern.join('\n')}
      </pre>
    </div>
  );
};

export default ASCIIPortrait;
