import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CTCTheme } from '../theme/ctc-theme';

interface CTCBackgroundProps {
  readonly variant?: 'solid' | 'gradient' | 'grid' | 'particles';
  readonly animated?: boolean;
}

export const CTCBackground: React.FC<CTCBackgroundProps> = ({
  variant = 'gradient',
  animated = true,
}) => {
  const frame = useCurrentFrame();

  // Subtle animation for gradient
  const gradientAngle = animated
    ? interpolate(frame, [0, 300], [135, 145])
    : 135;

  const baseStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  };

  if (variant === 'solid') {
    return (
      <div
        style={{
          ...baseStyle,
          backgroundColor: CTCTheme.colors.background,
        }}
      />
    );
  }

  if (variant === 'gradient') {
    return (
      <div
        style={{
          ...baseStyle,
          background: `
            radial-gradient(
              ellipse at 20% 20%,
              ${CTCTheme.colors.accent}15 0%,
              transparent 50%
            ),
            radial-gradient(
              ellipse at 80% 80%,
              ${CTCTheme.colors.accentDark}10 0%,
              transparent 50%
            ),
            linear-gradient(
              ${gradientAngle}deg,
              ${CTCTheme.colors.backgroundDark} 0%,
              ${CTCTheme.colors.background} 50%,
              ${CTCTheme.colors.backgroundLight} 100%
            )
          `,
        }}
      >
        {/* Noise overlay for texture */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: 0.03,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>
    );
  }

  if (variant === 'grid') {
    const gridOffset = animated ? (frame * 0.5) % 40 : 0;

    return (
      <div
        style={{
          ...baseStyle,
          backgroundColor: CTCTheme.colors.background,
        }}
      >
        {/* Grid pattern */}
        <div
          style={{
            position: 'absolute',
            top: -40,
            left: -40,
            right: -40,
            bottom: -40,
            backgroundImage: `
              linear-gradient(${CTCTheme.colors.border}40 1px, transparent 1px),
              linear-gradient(90deg, ${CTCTheme.colors.border}40 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            transform: `translate(${gridOffset}px, ${gridOffset}px)`,
          }}
        />
        {/* Vignette */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `radial-gradient(ellipse at center, transparent 30%, ${CTCTheme.colors.backgroundDark} 100%)`,
          }}
        />
      </div>
    );
  }

  // Particles variant
  const particles = Array.from({ length: 20 }, (_, i) => {
    const baseX = (i * 137.5) % 100;
    const baseY = (i * 61.8) % 100;
    const speed = 0.1 + (i % 5) * 0.05;
    const size = 2 + (i % 3);
    
    const y = animated
      ? (baseY + frame * speed) % 120 - 10
      : baseY;

    const opacity = interpolate(
      y,
      [0, 50, 100],
      [0, 0.6, 0]
    );

    return (
      <div
        key={i}
        style={{
          position: 'absolute',
          left: `${baseX}%`,
          top: `${y}%`,
          width: size,
          height: size,
          borderRadius: '50%',
          backgroundColor: i % 3 === 0 ? CTCTheme.colors.accent : CTCTheme.colors.textSecondary,
          opacity,
          boxShadow: i % 3 === 0 ? `0 0 10px ${CTCTheme.colors.accent}` : 'none',
        }}
      />
    );
  });

  return (
    <div
      style={{
        ...baseStyle,
        backgroundColor: CTCTheme.colors.background,
      }}
    >
      {particles}
    </div>
  );
};
