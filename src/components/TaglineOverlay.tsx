import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
} from 'remotion';
import { CTCTheme } from '../theme/ctc-theme';
import { AnimatedText } from './AnimatedText';
import { CTCLogo } from './CTCLogo';

interface TaglineOverlayProps {
  readonly showLogo?: boolean;
  readonly tagline?: string;
  readonly subtitle?: string;
  readonly position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';
  readonly accentWords?: string[];
}

export const TaglineOverlay: React.FC<TaglineOverlayProps> = ({
  showLogo = true,
  tagline = 'Your extended innovation team',
  subtitle = 'Creative • Technology • Collective',
  position = 'bottom-left',
  accentWords = ['innovation', 'technology'],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const getPositionStyles = (): React.CSSProperties => {
    const padding = 60;
    
    switch (position) {
      case 'top-left':
        return { top: padding, left: padding, alignItems: 'flex-start' };
      case 'top-right':
        return { top: padding, right: padding, alignItems: 'flex-end' };
      case 'bottom-left':
        return { bottom: padding, left: padding, alignItems: 'flex-start' };
      case 'bottom-right':
        return { bottom: padding, right: padding, alignItems: 'flex-end' };
      case 'center':
        return {
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          alignItems: 'center',
          textAlign: 'center',
        };
      default:
        return { bottom: padding, left: padding, alignItems: 'flex-start' };
    }
  };

  const entrance = spring({
    frame,
    fps,
    config: { damping: 100, mass: 0.8 },
    delay: 10,
  });

  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const translateY = interpolate(entrance, [0, 1], [20, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        zIndex: 100,
        ...getPositionStyles(),
      }}
    >
      {showLogo && (
        <Sequence from={0} durationInFrames={Infinity}>
          <CTCLogo size={48} variant="compact" />
        </Sequence>
      )}

      <Sequence from={15} durationInFrames={Infinity}>
        <div
          style={{
            opacity,
            transform: `translateY(${translateY}px)`,
          }}
        >
          <AnimatedText
            text={tagline}
            fontSize={42}
            accentWords={accentWords}
            animationType="fadeUp"
            fontFamily={CTCTheme.typography.fontDisplay}
            delay={0}
          />
        </div>
      </Sequence>

      {subtitle && (
        <Sequence from={45} durationInFrames={Infinity}>
          <div
            style={{
              fontFamily: CTCTheme.typography.fontMono,
              fontSize: 14,
              letterSpacing: CTCTheme.typography.letterSpacing.wide,
              color: CTCTheme.colors.textSecondary,
              textTransform: 'uppercase',
            }}
          >
            <AnimatedText
              text={subtitle}
              fontSize={14}
              color={CTCTheme.colors.textSecondary}
              animationType="typewriter"
              fontFamily={CTCTheme.typography.fontMono}
              delay={0}
            />
          </div>
        </Sequence>
      )}
    </div>
  );
};
