import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CTCTheme } from '../theme/ctc-theme';

interface CTCLogoProps {
  readonly size?: number;
  readonly animated?: boolean;
  readonly variant?: 'full' | 'compact';
  readonly style?: React.CSSProperties;
}

export const CTCLogo: React.FC<CTCLogoProps> = ({
  size = 80,
  animated = true,
  variant = 'compact',
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance animation
  const entrance = animated
    ? spring({
        frame,
        fps,
        config: { damping: 100, mass: 0.5 },
      })
    : 1;

  // Subtle glow pulse
  const glowPulse = interpolate(
    Math.sin(frame * 0.05),
    [-1, 1],
    [0.6, 1]
  );

  const scale = interpolate(entrance, [0, 1], [0.8, 1]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);

  if (variant === 'compact') {
    return (
      <div
        style={{
          fontFamily: CTCTheme.typography.fontBody,
          fontSize: size,
          fontWeight: CTCTheme.typography.weights.bold,
          color: CTCTheme.colors.textPrimary,
          letterSpacing: CTCTheme.typography.letterSpacing.tight,
          transform: `scale(${scale})`,
          opacity,
          textShadow: `0 0 ${40 * glowPulse}px ${CTCTheme.colors.accent}40`,
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          ...style,
        }}
      >
        <span>C</span>
        <span style={{ color: CTCTheme.colors.accent }}>T</span>
        <span>C</span>
      </div>
    );
  }

  // Full logo with text
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        transform: `scale(${scale})`,
        opacity,
        ...style,
      }}
    >
      <div
        style={{
          fontFamily: CTCTheme.typography.fontBody,
          fontSize: size,
          fontWeight: CTCTheme.typography.weights.bold,
          color: CTCTheme.colors.textPrimary,
          letterSpacing: CTCTheme.typography.letterSpacing.tight,
          textShadow: `0 0 ${40 * glowPulse}px ${CTCTheme.colors.accent}40`,
          display: 'flex',
          alignItems: 'center',
          gap: 4,
        }}
      >
        <span>C</span>
        <span style={{ color: CTCTheme.colors.accent }}>T</span>
        <span>C</span>
      </div>
      <div
        style={{
          fontFamily: CTCTheme.typography.fontMono,
          fontSize: size * 0.15,
          fontWeight: CTCTheme.typography.weights.regular,
          color: CTCTheme.colors.textSecondary,
          letterSpacing: CTCTheme.typography.letterSpacing.ultraWide,
          textTransform: 'uppercase',
        }}
      >
        Creative Technology Collective
      </div>
    </div>
  );
};
