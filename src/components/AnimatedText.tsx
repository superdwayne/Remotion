import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from 'remotion';
import { CTCTheme } from '../theme/ctc-theme';

interface AnimatedTextProps {
  readonly text: string;
  readonly fontSize?: number;
  readonly color?: string;
  readonly accentWords?: string[];
  readonly delay?: number;
  readonly animationType?: 'fadeUp' | 'typewriter' | 'glitch' | 'reveal';
  readonly style?: React.CSSProperties;
  readonly fontFamily?: string;
  readonly fontWeight?: number;
  readonly letterSpacing?: string;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  fontSize = CTCTheme.typography.sizes.h1,
  color = CTCTheme.colors.textPrimary,
  accentWords = [],
  delay = 0,
  animationType = 'fadeUp',
  style,
  fontFamily = CTCTheme.typography.fontDisplay,
  fontWeight = CTCTheme.typography.weights.regular,
  letterSpacing = CTCTheme.typography.letterSpacing.tight,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const delayedFrame = Math.max(0, frame - delay);

  const words = text.split(' ');

  const renderFadeUp = () => {
    return (
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: fontSize * 0.3,
          ...style,
        }}
      >
        {words.map((word, index) => {
          const wordDelay = index * 3; // Stagger each word
          const wordFrame = Math.max(0, delayedFrame - wordDelay);

          const progress = spring({
            frame: wordFrame,
            fps,
            config: { damping: 100, mass: 0.5 },
          });

          const translateY = interpolate(progress, [0, 1], [30, 0]);
          const opacity = interpolate(progress, [0, 1], [0, 1]);

          const isAccent = accentWords.some(
            (accent) => word.toLowerCase().includes(accent.toLowerCase())
          );

          return (
            <span
              key={index}
              style={{
                fontFamily,
                fontSize,
                fontWeight,
                letterSpacing,
                color: isAccent ? CTCTheme.colors.accent : color,
                transform: `translateY(${translateY}px)`,
                opacity,
                display: 'inline-block',
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    );
  };

  const renderTypewriter = () => {
    const charsPerFrame = 2;
    const visibleChars = Math.floor(delayedFrame * charsPerFrame);
    const displayText = text.slice(0, visibleChars);

    // Blinking cursor
    const cursorVisible = Math.floor(frame / 15) % 2 === 0;

    return (
      <div
        style={{
          fontFamily: CTCTheme.typography.fontMono,
          fontSize,
          fontWeight,
          letterSpacing,
          color,
          ...style,
        }}
      >
        {displayText.split('').map((char, index) => {
          const word = text.slice(0, index + 1).split(' ').pop() || '';
          const isAccent = accentWords.some(
            (accent) => word.toLowerCase().includes(accent.toLowerCase())
          );

          return (
            <span
              key={index}
              style={{
                color: isAccent ? CTCTheme.colors.accent : color,
              }}
            >
              {char}
            </span>
          );
        })}
        {visibleChars < text.length && (
          <span
            style={{
              opacity: cursorVisible ? 1 : 0,
              color: CTCTheme.colors.accent,
            }}
          >
            |
          </span>
        )}
      </div>
    );
  };

  const renderGlitch = () => {
    const progress = spring({
      frame: delayedFrame,
      fps,
      config: { damping: 50, mass: 0.8 },
    });

    const glitchOffset = interpolate(
      Math.random(),
      [0, 1],
      [-3, 3]
    ) * (1 - progress);

    return (
      <div
        style={{
          position: 'relative',
          fontFamily,
          fontSize,
          fontWeight,
          letterSpacing,
          color,
          ...style,
        }}
      >
        {/* Glitch layers */}
        {progress < 1 && (
          <>
            <span
              style={{
                position: 'absolute',
                left: glitchOffset,
                color: '#ff0040',
                opacity: 0.7,
                clipPath: 'inset(10% 0 70% 0)',
              }}
            >
              {text}
            </span>
            <span
              style={{
                position: 'absolute',
                left: -glitchOffset,
                color: '#00ffff',
                opacity: 0.7,
                clipPath: 'inset(50% 0 20% 0)',
              }}
            >
              {text}
            </span>
          </>
        )}
        {/* Main text */}
        <span style={{ opacity: progress }}>
          {words.map((word, index) => {
            const isAccent = accentWords.some(
              (accent) => word.toLowerCase().includes(accent.toLowerCase())
            );
            return (
              <span key={index}>
                <span
                  style={{
                    color: isAccent ? CTCTheme.colors.accent : color,
                  }}
                >
                  {word}
                </span>
                {index < words.length - 1 && ' '}
              </span>
            );
          })}
        </span>
      </div>
    );
  };

  const renderReveal = () => {
    const progress = interpolate(
      delayedFrame,
      [0, 30],
      [0, 1],
      {
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      }
    );

    return (
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          ...style,
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize,
            fontWeight,
            letterSpacing,
            display: 'flex',
            flexWrap: 'wrap',
            gap: fontSize * 0.3,
          }}
        >
          {words.map((word, index) => {
            const isAccent = accentWords.some(
              (accent) => word.toLowerCase().includes(accent.toLowerCase())
            );
            return (
              <span
                key={index}
                style={{
                  color: isAccent ? CTCTheme.colors.accent : color,
                }}
              >
                {word}
              </span>
            );
          })}
        </div>
        {/* Reveal mask */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: `${progress * 100}%`,
            right: 0,
            bottom: 0,
            backgroundColor: CTCTheme.colors.background,
          }}
        />
        {/* Accent line */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: `${progress * 100}%`,
            width: 3,
            height: '100%',
            backgroundColor: CTCTheme.colors.accent,
            boxShadow: `0 0 20px ${CTCTheme.colors.accent}`,
            opacity: progress < 1 ? 1 : 0,
          }}
        />
      </div>
    );
  };

  switch (animationType) {
    case 'typewriter':
      return renderTypewriter();
    case 'glitch':
      return renderGlitch();
    case 'reveal':
      return renderReveal();
    default:
      return renderFadeUp();
  }
};
