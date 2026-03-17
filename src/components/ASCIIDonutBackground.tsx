import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { CTCTheme } from '../theme/ctc-theme';

interface ASCIIDonutBackgroundProps {
  readonly animated?: boolean;
  readonly rotationSpeed?: number;
}

/**
 * ASCII Donut Background - Exact match to creativetechnologists.nl
 * Uses the classic donut.c algorithm for a spinning 3D torus rendered in ASCII
 */
const generateASCIIDonut = (
  frame: number,
  rotationSpeed: number
): string[] => {
  const width = 180;
  const height = 68;
  
  // Character luminance mapping (from darkest to brightest)
  const luminanceChars = ' .:-=+*#%@';
  
  // Initialize output buffer and z-buffer
  const output: string[] = [];
  const buffer: string[][] = Array.from({ length: height }, () =>
    Array(width).fill(' ')
  );
  const zBuffer: number[][] = Array.from({ length: height }, () =>
    Array(width).fill(0)
  );

  // Rotation angles
  const A = frame * rotationSpeed * 0.02; // Around X-axis
  const B = frame * rotationSpeed * 0.01; // Around Z-axis

  // Torus parameters
  const R1 = 1; // Radius of the tube
  const R2 = 2; // Distance from center to tube center
  const K1 = width * 0.4; // Scaling factor for screen
  const K2 = 5; // Distance from viewer

  // Precompute sin/cos
  const sinA = Math.sin(A);
  const cosA = Math.cos(A);
  const sinB = Math.sin(B);
  const cosB = Math.cos(B);

  // Sample the surface of the torus
  for (let theta = 0; theta < 2 * Math.PI; theta += 0.07) {
    const sinTheta = Math.sin(theta);
    const cosTheta = Math.cos(theta);

    for (let phi = 0; phi < 2 * Math.PI; phi += 0.02) {
      const sinPhi = Math.sin(phi);
      const cosPhi = Math.cos(phi);

      // 3D coordinates of the point on torus surface
      const circleX = R2 + R1 * cosTheta;
      const circleY = R1 * sinTheta;

      // Rotation around X-axis and Z-axis
      const x = circleX * (cosB * cosPhi + sinA * sinB * sinPhi) - circleY * cosA * sinB;
      const y = circleX * (sinB * cosPhi - sinA * cosB * sinPhi) + circleY * cosA * cosB;
      const z = K2 + cosA * circleX * sinPhi + circleY * sinA;
      
      const ooz = 1 / z; // One over z (for perspective)

      // Project to 2D screen coordinates
      const xp = Math.floor(width / 2 + K1 * ooz * x);
      const yp = Math.floor(height / 2 - K1 * ooz * y * 0.5); // Aspect ratio correction

      // Calculate luminance (normal dot light direction)
      const L = cosPhi * cosTheta * sinB - 
                cosA * cosTheta * sinPhi - 
                sinA * sinTheta + 
                cosB * (cosA * sinTheta - cosTheta * sinA * sinPhi);

      // Only render if visible and closer than what's already in z-buffer
      if (L > 0 && xp >= 0 && xp < width && yp >= 0 && yp < height) {
        if (ooz > zBuffer[yp][xp]) {
          zBuffer[yp][xp] = ooz;
          // Map luminance to character
          const luminanceIndex = Math.floor(L * 8);
          buffer[yp][xp] = luminanceChars[Math.min(luminanceIndex, luminanceChars.length - 1)];
        }
      }
    }
  }

  // Convert buffer to string array
  for (let y = 0; y < height; y++) {
    output.push(buffer[y].join(''));
  }

  return output;
};

export const ASCIIDonutBackground: React.FC<ASCIIDonutBackgroundProps> = ({
  animated = true,
  rotationSpeed = 1,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const asciiLines = generateASCIIDonut(
    animated ? frame : 0,
    rotationSpeed
  );

  // Subtle glow pulse
  const glowPulse = interpolate(
    Math.sin(frame * 0.03),
    [-1, 1],
    [0.5, 0.9]
  );

  // Calculate font size based on video dimensions for responsive sizing
  const baseFontSize = Math.min(width, height) / 90;

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: CTCTheme.colors.background,
        overflow: 'hidden',
      }}
    >
      {/* Gradient overlays matching the website */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            radial-gradient(
              ellipse at 30% 30%,
              ${CTCTheme.colors.accent}15 0%,
              transparent 50%
            ),
            radial-gradient(
              ellipse at 70% 70%,
              ${CTCTheme.colors.accentDark}12 0%,
              transparent 50%
            )
          `,
        }}
      />

      {/* ASCII Art Container - Matching website styling */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: '"Courier New", monospace',
          fontSize: baseFontSize,
          lineHeight: baseFontSize * 1.0,
          letterSpacing: '-1px',
          color: CTCTheme.colors.textSecondary,
          opacity: glowPulse,
          textShadow: `0 0 8px ${CTCTheme.colors.accent}40`,
          whiteSpace: 'pre',
        }}
      >
        {asciiLines.map((line, index) => (
          <div key={index} style={{ height: baseFontSize }}>{line}</div>
        ))}
      </div>

      {/* Vignette effect */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `radial-gradient(ellipse at center, transparent 30%, ${CTCTheme.colors.backgroundDark}95 100%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Subtle noise texture */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.025,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
};
