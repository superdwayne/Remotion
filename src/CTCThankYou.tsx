import React, { useMemo } from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
  Easing,
  random,
} from 'remotion';
import { z } from 'zod';
import { CTCTheme } from './theme/ctc-theme';

// ============================================
// SCHEMA
// ============================================

export const ctcThankYouSchema = z.object({
  variant: z.enum(['full', 'short', 'square']).default('full'),
  message: z.string().default('Thank you!!!'),
});

type ThankYouProps = z.infer<typeof ctcThankYouSchema>;

// ============================================
// ENERGY BURST EFFECT
// ============================================

interface EnergyBurstProps {
  readonly startFrame: number;
  readonly x: number;
  readonly y: number;
}

const EnergyBurst: React.FC<EnergyBurstProps> = ({ startFrame, x, y }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const delayedFrame = Math.max(0, frame - startFrame);

  const rings = [0, 8, 16, 24];

  return (
    <div style={{ position: 'absolute', left: x, top: y, pointerEvents: 'none' }}>
      {rings.map((delay, i) => {
        const ringFrame = Math.max(0, delayedFrame - delay);
        const scale = interpolate(ringFrame, [0, 30], [0, 3 + i * 0.5], { extrapolateRight: 'clamp' });
        const opacity = interpolate(ringFrame, [0, 10, 30], [0, 0.6, 0], { extrapolateRight: 'clamp' });

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: 100,
              height: 100,
              marginLeft: -50,
              marginTop: -50,
              borderRadius: '50%',
              border: '2px solid white',
              transform: `scale(${scale})`,
              opacity,
            }}
          />
        );
      })}
    </div>
  );
};

// ============================================
// CONFETTI CELEBRATION
// ============================================

interface ConfettiProps {
  readonly startFrame: number;
  readonly count?: number;
}

const Confetti: React.FC<ConfettiProps> = ({ startFrame, count = 60 }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const delayedFrame = Math.max(0, frame - startFrame);

  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      x: random(`confetti-x-${i}`) * width,
      startY: -50 - random(`confetti-sy-${i}`) * 200,
      speed: 3 + random(`confetti-speed-${i}`) * 4,
      wobbleSpeed: 0.05 + random(`confetti-wobble-${i}`) * 0.1,
      wobbleAmount: 20 + random(`confetti-wamt-${i}`) * 40,
      rotation: random(`confetti-rot-${i}`) * 360,
      rotationSpeed: 2 + random(`confetti-rotspd-${i}`) * 6,
      size: 8 + random(`confetti-size-${i}`) * 12,
      color: ['#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3', '#F38181', '#AA96DA', '#FCBAD3'][
        Math.floor(random(`confetti-color-${i}`) * 7)
      ],
      delay: random(`confetti-delay-${i}`) * 20,
    }));
  }, [count, width]);

  const opacity = interpolate(delayedFrame, [0, 15, 90, 120], [0, 1, 1, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ overflow: 'hidden', opacity, pointerEvents: 'none' }}>
      {particles.map((p, i) => {
        const particleFrame = Math.max(0, delayedFrame - p.delay);
        const y = p.startY + particleFrame * p.speed;
        const wobble = Math.sin(particleFrame * p.wobbleSpeed) * p.wobbleAmount;
        const rotation = p.rotation + particleFrame * p.rotationSpeed;

        if (y > height + 50) return null;

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: p.x + wobble,
              top: y,
              width: p.size,
              height: p.size * 0.6,
              backgroundColor: p.color,
              transform: `rotate(${rotation}deg)`,
              borderRadius: 2,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// ============================================
// SCAN LINE EFFECT
// ============================================

const ScanLines: React.FC = () => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();

  // Multiple scan lines moving at different speeds
  const lines = [
    { speed: 4, opacity: 0.15, width: 3 },
    { speed: 6, opacity: 0.1, width: 2 },
    { speed: 2.5, opacity: 0.08, width: 4 },
  ];

  return (
    <AbsoluteFill style={{ overflow: 'hidden', pointerEvents: 'none' }}>
      {lines.map((line, i) => {
        const y = (frame * line.speed) % (height + 100) - 50;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: y,
              height: line.width,
              background: `linear-gradient(90deg, transparent, rgba(255,255,255,${line.opacity}), transparent)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// ============================================
// GLITCH EFFECT
// ============================================

interface GlitchLayerProps {
  readonly intensity?: number;
}

const GlitchLayer: React.FC<GlitchLayerProps> = ({ intensity = 1 }) => {
  const frame = useCurrentFrame();

  // Periodic glitch bursts
  const glitchCycle = frame % 90;
  const isGlitching = glitchCycle > 75 && glitchCycle < 85;

  if (!isGlitching) return null;

  const glitchFrame = glitchCycle - 75;
  const offset1 = Math.sin(glitchFrame * 2) * 10 * intensity;
  const offset2 = Math.cos(glitchFrame * 3) * 8 * intensity;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'screen' }}>
      <div
        style={{
          position: 'absolute',
          left: offset1,
          top: 0,
          right: -offset1,
          bottom: 0,
          backgroundColor: 'rgba(255, 0, 100, 0.1)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: -offset2,
          top: 0,
          right: offset2,
          bottom: 0,
          backgroundColor: 'rgba(0, 255, 255, 0.1)',
        }}
      />
    </AbsoluteFill>
  );
};

// ============================================
// LED DOT MEMBER CELL - ENHANCED WITH MORE MOTION
// ============================================

interface LEDMemberCellProps {
  readonly delay: number;
  readonly size: number;
  readonly dotSize?: number;
  readonly index: number;
}

const LEDMemberCell: React.FC<LEDMemberCellProps> = ({ delay, size, dotSize = 6, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const delayedFrame = Math.max(0, frame - delay);

  // More dramatic entrance with bounce
  const entrance = spring({
    frame: delayedFrame,
    fps,
    config: { damping: 12, stiffness: 100, mass: 0.8 },
  });

  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const scale = interpolate(entrance, [0, 0.5, 1], [0, 1.2, 1]);

  // Floating animation
  const floatY = interpolate(
    Math.sin((frame + index * 15) * 0.04),
    [-1, 1],
    [-8, 8]
  );

  const floatX = interpolate(
    Math.cos((frame + index * 20) * 0.03),
    [-1, 1],
    [-4, 4]
  );

  // Rotation wobble
  const rotate = interpolate(
    Math.sin((frame + index * 10) * 0.05),
    [-1, 1],
    [-5, 5]
  );

  // Create LED dot grid (9x9 for face-like pattern)
  const gridSize = 9;
  const gap = 2;

  // Wave pulse across the grid
  const wavePhase = (frame + index * 8) * 0.12;

  const dots = useMemo(() => {
    const result = [];
    for (let row = 0; row < gridSize; row++) {
      for (let col = 0; col < gridSize; col++) {
        const centerX = gridSize / 2;
        const centerY = gridSize / 2;
        const dx = Math.abs(col - centerX);
        const dy = Math.abs(row - centerY);
        const inFace = (dx * dx) / 16 + (dy * dy) / 20 <= 1;
        if (inFace) {
          result.push({ row, col });
        }
      }
    }
    return result;
  }, []);

  return (
    <div
      style={{
        width: size,
        height: size,
        position: 'relative',
        opacity,
        transform: `scale(${scale}) translate(${floatX}px, ${floatY}px) rotate(${rotate}deg)`,
        transition: 'transform 0.1s ease-out',
      }}
    >
      {dots.map(({ row, col }) => {
        // Radial wave effect from center
        const distFromCenter = Math.sqrt(
          Math.pow(col - gridSize / 2, 2) + Math.pow(row - gridSize / 2, 2)
        );
        const waveOffset = distFromCenter * 0.3;
        const brightness = interpolate(
          Math.sin(wavePhase - waveOffset),
          [-1, 1],
          [0.3, 1]
        );

        // Pop-in animation for each dot
        const dotEntrance = spring({
          frame: Math.max(0, delayedFrame - (row + col) * 0.8),
          fps,
          config: { damping: 15, stiffness: 200 },
        });

        const dotScale = interpolate(dotEntrance, [0, 1], [0, 1]);

        // Color shift based on wave
        const hue = interpolate(brightness, [0.3, 1], [180, 60]);

        return (
          <div
            key={`${row}-${col}`}
            style={{
              position: 'absolute',
              left: col * (dotSize + gap),
              top: row * (dotSize + gap),
              width: dotSize,
              height: dotSize,
              borderRadius: '50%',
              backgroundColor: `hsla(${hue}, 20%, ${50 + brightness * 50}%, ${brightness})`,
              boxShadow: `0 0 ${dotSize * 2}px hsla(${hue}, 50%, 70%, ${brightness * 0.8})`,
              transform: `scale(${dotScale})`,
            }}
          />
        );
      })}
    </div>
  );
};

// ============================================
// LED MEMBER GRID (4x2 layout) - ENHANCED WITH WAVE MOTION
// ============================================

interface LEDMemberGridProps {
  readonly startFrame: number;
  readonly cellSize: number;
  readonly rows?: number;
  readonly cols?: number;
}

const LEDMemberGrid: React.FC<LEDMemberGridProps> = ({
  startFrame,
  cellSize,
  rows = 2,
  cols = 4,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const delayedFrame = Math.max(0, frame - startFrame);

  // Grid entrance with scale burst
  const gridEntrance = spring({
    frame: delayedFrame,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

  const gridScale = interpolate(gridEntrance, [0, 0.5, 1], [0.5, 1.05, 1]);
  const gridOpacity = interpolate(gridEntrance, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' });

  // Breathing scale for the whole grid
  const breathe = interpolate(
    Math.sin(frame * 0.03),
    [-1, 1],
    [0.98, 1.02]
  );

  const members = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const index = row * cols + col;
      // Staggered diagonal entrance
      const staggerDelay = (row + col) * 6;
      members.push(
        <LEDMemberCell
          key={index}
          delay={staggerDelay}
          size={cellSize}
          index={index}
        />
      );
    }
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
        gap: cellSize * 0.25,
        opacity: gridOpacity,
        transform: `scale(${gridScale * breathe})`,
      }}
    >
      {members}
    </div>
  );
};

// ============================================
// ASCII PORTRAIT (animated build-up)
// ============================================

interface AnimatedASCIIProps {
  readonly startFrame: number;
  readonly width: number;
  readonly height: number;
}

const AnimatedASCII: React.FC<AnimatedASCIIProps> = ({ startFrame, width, height }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const delayedFrame = Math.max(0, frame - startFrame);

  const entrance = spring({
    frame: delayedFrame,
    fps,
    config: { damping: 80, mass: 0.8 },
  });

  const opacity = interpolate(entrance, [0, 1], [0, 0.7]);

  // Build up reveal
  const revealProgress = interpolate(
    delayedFrame,
    [0, 90],
    [0, 1],
    { extrapolateRight: 'clamp' }
  );

  const cols = 45;
  const rows = 55;

  const pattern = useMemo(() => {
    const lines: string[] = [];
    const chars = '@%#*+=-:. ';

    for (let row = 0; row < rows; row++) {
      let line = '';
      for (let col = 0; col < cols; col++) {
        // Create gradient from dense (left-center) to sparse (right)
        const centerX = cols * 0.3;
        const centerY = rows * 0.45;

        const dx = (col - centerX) / cols;
        const dy = (row - centerY) / rows;

        // Create face-like oval
        const distFromCenter = Math.sqrt(dx * dx * 2 + dy * dy * 1.5);

        // Reveal from top-right corner
        const revealThreshold = 1 - ((row / rows) * 0.5 + (col / cols) * 0.5);

        if (revealProgress < revealThreshold) {
          line += ' ';
          continue;
        }

        if (distFromCenter < 0.4) {
          // Dense area - face
          const noise = Math.sin(row * 0.5 + col * 0.3) * 0.5 + 0.5;
          const charIndex = Math.floor(noise * 4);
          line += chars[charIndex];
        } else if (distFromCenter < 0.7) {
          // Medium density
          const noise = Math.cos(row * 0.4 + col * 0.6) * 0.5 + 0.5;
          const charIndex = 3 + Math.floor(noise * 3);
          line += chars[charIndex];
        } else {
          // Sparse - mostly spaces and occasional characters
          const sparse = Math.random();
          if (sparse < 0.15) {
            line += chars[5 + Math.floor(Math.random() * 3)];
          } else {
            line += ' ';
          }
        }
      }
      lines.push(line);
    }
    return lines.join('\n');
  }, [revealProgress]);

  // Subtle drift animation
  const drift = interpolate(
    Math.sin(frame * 0.02),
    [-1, 1],
    [-5, 5]
  );

  return (
    <div
      style={{
        width,
        height,
        overflow: 'hidden',
        opacity,
        transform: `translateX(${drift}px)`,
      }}
    >
      <pre
        style={{
          margin: 0,
          fontFamily: "'JetBrains Mono', 'Courier New', monospace",
          fontSize: 8,
          lineHeight: 1.0,
          color: 'rgba(255, 255, 255, 0.75)',
          whiteSpace: 'pre',
          letterSpacing: '0.02em',
        }}
      >
        {pattern}
      </pre>
    </div>
  );
};

// ============================================
// ANIMATED "THANK YOU!!!" TEXT - SUPER DYNAMIC
// ============================================

interface AnimatedThankYouTextProps {
  readonly startFrame: number;
  readonly message: string;
  readonly fontSize?: number;
}

const AnimatedThankYouText: React.FC<AnimatedThankYouTextProps> = ({
  startFrame,
  message,
  fontSize = 72,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const delayedFrame = Math.max(0, frame - startFrame);

  // Split into individual characters for animation
  const chars = message.split('');

  // Overall container entrance with slam effect
  const containerEntrance = spring({
    frame: delayedFrame,
    fps,
    config: { damping: 10, stiffness: 150, mass: 0.5 },
  });

  const containerScale = interpolate(containerEntrance, [0, 0.6, 1], [0.3, 1.15, 1]);
  const containerOpacity = interpolate(containerEntrance, [0, 0.2], [0, 1], { extrapolateRight: 'clamp' });

  // Shake effect after slam
  const shakeIntensity = interpolate(delayedFrame, [15, 30], [8, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const shakeX = Math.sin(delayedFrame * 2) * shakeIntensity;
  const shakeY = Math.cos(delayedFrame * 2.5) * shakeIntensity * 0.5;

  // Rainbow glow cycle
  const hue = (frame * 3) % 360;
  const glowIntensity = interpolate(
    Math.sin(frame * 0.2),
    [-1, 1],
    [30, 60]
  );

  return (
    <div
      style={{
        opacity: containerOpacity,
        transform: `scale(${containerScale}) translate(${shakeX}px, ${shakeY}px)`,
      }}
    >
      <h1
        style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontSize,
          fontWeight: 400,
          fontStyle: 'italic',
          margin: 0,
          letterSpacing: '-0.02em',
          display: 'flex',
          flexWrap: 'wrap',
        }}
      >
        {chars.map((char, i) => {
          // Staggered entrance per character
          const charDelay = i * 3;
          const charFrame = Math.max(0, delayedFrame - charDelay);

          const charEntrance = spring({
            frame: charFrame,
            fps,
            config: { damping: 8, stiffness: 200 },
          });

          // Pop in from above with rotation
          const charY = interpolate(charEntrance, [0, 1], [-80, 0]);
          const charScale = interpolate(charEntrance, [0, 0.7, 1], [0, 1.3, 1]);
          const charRotate = interpolate(charEntrance, [0, 1], [-20 + i * 5, 0]);
          const charOpacity = interpolate(charEntrance, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' });

          // Continuous wave motion after entrance
          const waveY = charEntrance >= 1 
            ? interpolate(Math.sin((frame - startFrame + i * 8) * 0.12), [-1, 1], [-4, 4])
            : 0;

          // Continuous subtle scale pulse
          const pulseScale = charEntrance >= 1
            ? interpolate(Math.sin((frame + i * 10) * 0.1), [-1, 1], [0.95, 1.05])
            : 1;

          // Exclamation marks get extra bounce
          const isExclamation = char === '!';
          const exclamationBounce = isExclamation && charEntrance >= 1
            ? Math.abs(Math.sin((frame + i * 5) * 0.15)) * 6
            : 0;

          // Color shift for each letter
          const letterHue = (hue + i * 15) % 360;

          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                color: CTCTheme.colors.textPrimary,
                transform: `translateY(${charY + waveY - exclamationBounce}px) scale(${charScale * pulseScale}) rotate(${charRotate}deg)`,
                opacity: charOpacity,
                textShadow: `
                  0 0 ${glowIntensity}px hsla(${letterHue}, 80%, 70%, 0.5),
                  0 0 ${glowIntensity * 2}px hsla(${letterHue}, 80%, 60%, 0.3)
                `,
                marginRight: char === ' ' ? '0.3em' : '0',
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          );
        })}
      </h1>
    </div>
  );
};

// ============================================
// CTC LOGO (cube icon) - ENHANCED WITH SPIN & PULSE
// ============================================

interface CTCLogoProps {
  readonly startFrame: number;
  readonly size: number;
}

const CTCLogo: React.FC<CTCLogoProps> = ({ startFrame, size }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const delayedFrame = Math.max(0, frame - startFrame);

  // Dramatic spin entrance
  const entrance = spring({
    frame: delayedFrame,
    fps,
    config: { damping: 12, stiffness: 80, mass: 0.8 },
  });

  const opacity = interpolate(entrance, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' });
  const scale = interpolate(entrance, [0, 0.5, 1], [0, 1.2, 1]);
  const rotateZ = interpolate(entrance, [0, 1], [720, 0]); // Two full spins

  // Continuous 3D rotation
  const rotateY = interpolate(
    Math.sin(frame * 0.02),
    [-1, 1],
    [-15, 15]
  );

  // Breathing glow
  const glowPulse = interpolate(
    Math.sin(frame * 0.08),
    [-1, 1],
    [5, 20]
  );

  // Floating motion
  const floatY = interpolate(
    Math.sin(frame * 0.04),
    [-1, 1],
    [-5, 5]
  );

  return (
    <div
      style={{
        opacity,
        transform: `scale(${scale}) rotateZ(${rotateZ}deg) rotateY(${rotateY}deg) translateY(${floatY}px)`,
        perspective: 500,
        filter: `drop-shadow(0 0 ${glowPulse}px rgba(255, 255, 255, 0.6))`,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 60 60"
        fill="none"
      >
        {/* Outer cube frame with animated stroke */}
        <rect
          x="4"
          y="4"
          width="52"
          height="52"
          stroke="white"
          strokeWidth="2"
          fill="none"
          strokeDasharray="208"
          strokeDashoffset={interpolate(entrance, [0, 1], [208, 0])}
        />
        {/* Inner 3D cube illusion */}
        <g transform="translate(15, 15)">
          {/* Back face */}
          <rect
            x="8"
            y="0"
            width="22"
            height="22"
            stroke="white"
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="88"
            strokeDashoffset={interpolate(entrance, [0, 1], [88, 0])}
          />
          {/* Front face */}
          <rect
            x="0"
            y="8"
            width="22"
            height="22"
            stroke="white"
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="88"
            strokeDashoffset={interpolate(entrance, [0, 1], [88, 0])}
          />
          {/* Connecting lines */}
          <line x1="0" y1="8" x2="8" y2="0" stroke="white" strokeWidth="1.5" />
          <line x1="22" y1="8" x2="30" y2="0" stroke="white" strokeWidth="1.5" />
          <line x1="0" y1="30" x2="8" y2="22" stroke="white" strokeWidth="1.5" />
          <line x1="22" y1="30" x2="30" y2="22" stroke="white" strokeWidth="1.5" />
        </g>
        {/* CTC text */}
        <text
          x="30"
          y="50"
          textAnchor="middle"
          fill="white"
          fontSize="8"
          fontFamily="sans-serif"
          fontWeight="500"
          letterSpacing="0.1em"
        >
          CTC
        </text>
      </svg>
    </div>
  );
};

// ============================================
// TAGLINE - ENHANCED WITH SWEEP REVEAL
// ============================================

interface TaglineProps {
  readonly startFrame: number;
}

const Tagline: React.FC<TaglineProps> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const delayedFrame = Math.max(0, frame - startFrame);
  const text = 'Creative Technology Collective';

  const entrance = spring({
    frame: delayedFrame,
    fps,
    config: { damping: 15, stiffness: 60 },
  });

  const containerOpacity = interpolate(entrance, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' });

  // Sweep reveal line
  const sweepProgress = interpolate(delayedFrame, [0, 40], [0, 1], { extrapolateRight: 'clamp' });

  // Shimmer effect across letters
  const shimmerPosition = (frame * 3) % 500;

  return (
    <div style={{ opacity: containerOpacity, position: 'relative' }}>
      {/* Sweep line */}
      <div
        style={{
          position: 'absolute',
          left: `${sweepProgress * 100}%`,
          top: 0,
          bottom: 0,
          width: 2,
          background: 'linear-gradient(180deg, transparent, white, transparent)',
          opacity: interpolate(sweepProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]),
          boxShadow: '0 0 20px 5px rgba(255,255,255,0.5)',
        }}
      />
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 14,
          fontWeight: 500,
          margin: 0,
          textTransform: 'uppercase',
          letterSpacing: '4px',
          display: 'flex',
          gap: 0,
        }}
      >
        {text.split('').map((char, i) => {
          // Character reveal based on sweep position
          const charPosition = i / text.length;
          const isRevealed = sweepProgress > charPosition;
          const charOpacity = isRevealed 
            ? interpolate(sweepProgress - charPosition, [0, 0.1], [0, 1], { extrapolateRight: 'clamp' })
            : 0;

          // Shimmer highlight
          const distFromShimmer = Math.abs(i * 10 - shimmerPosition);
          const shimmer = distFromShimmer < 30 
            ? interpolate(distFromShimmer, [0, 30], [0.5, 0])
            : 0;

          return (
            <span
              key={i}
              style={{
                color: `rgba(255, 255, 255, ${0.7 + shimmer})`,
                opacity: charOpacity,
                textShadow: shimmer > 0 ? `0 0 ${shimmer * 20}px white` : 'none',
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          );
        })}
      </p>
    </div>
  );
};

// ============================================
// PARTICLE BACKGROUND - ENHANCED WITH VARIED MOTION
// ============================================

const ParticleBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Regular floating particles
  const particles = useMemo(() => {
    return Array.from({ length: 60 }, (_, i) => ({
      x: random(`p-x-${i}`) * 100,
      y: random(`p-y-${i}`) * 100,
      size: random(`p-size-${i}`) * 3 + 1,
      speed: random(`p-speed-${i}`) * 0.5 + 0.15,
      opacity: random(`p-opacity-${i}`) * 0.4 + 0.1,
      phase: random(`p-phase-${i}`) * Math.PI * 2,
      driftSpeed: random(`p-drift-${i}`) * 0.03 + 0.01,
      driftAmount: random(`p-damt-${i}`) * 4 + 1,
    }));
  }, []);

  // Shooting stars
  const shootingStars = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => ({
      startX: random(`ss-x-${i}`) * 120 - 10,
      startY: random(`ss-y-${i}`) * 50 - 10,
      speed: random(`ss-speed-${i}`) * 15 + 10,
      angle: 30 + random(`ss-angle-${i}`) * 20,
      length: random(`ss-len-${i}`) * 50 + 30,
      triggerFrame: Math.floor(random(`ss-trigger-${i}`) * 200) + i * 30,
      duration: 25,
    }));
  }, []);

  // Orbiting particles
  const orbitingParticles = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      centerX: 50 + (random(`orb-cx-${i}`) - 0.5) * 60,
      centerY: 50 + (random(`orb-cy-${i}`) - 0.5) * 40,
      radius: random(`orb-r-${i}`) * 80 + 40,
      speed: (random(`orb-speed-${i}`) * 0.03 + 0.01) * (i % 2 === 0 ? 1 : -1),
      size: random(`orb-size-${i}`) * 2 + 1,
      phase: random(`orb-phase-${i}`) * Math.PI * 2,
    }));
  }, []);

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {/* Regular particles */}
      {particles.map((p, i) => {
        const y = (p.y + frame * p.speed) % 130 - 15;
        const drift = Math.sin(frame * p.driftSpeed + p.phase) * p.driftAmount;

        // Twinkling effect
        const twinkle = interpolate(
          Math.sin(frame * 0.1 + p.phase),
          [-1, 1],
          [0.5, 1]
        );

        return (
          <div
            key={`p-${i}`}
            style={{
              position: 'absolute',
              left: `${p.x + drift}%`,
              top: `${y}%`,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              backgroundColor: `rgba(255, 255, 255, ${p.opacity * twinkle})`,
              boxShadow: `0 0 ${p.size * 3}px rgba(255, 255, 255, ${p.opacity * twinkle * 0.6})`,
            }}
          />
        );
      })}

      {/* Shooting stars */}
      {shootingStars.map((star, i) => {
        const starFrame = frame - star.triggerFrame;
        const cycleFrame = starFrame % 250;
        
        if (cycleFrame < 0 || cycleFrame > star.duration) return null;

        const progress = cycleFrame / star.duration;
        const x = star.startX + Math.cos(star.angle * Math.PI / 180) * star.speed * cycleFrame;
        const y = star.startY + Math.sin(star.angle * Math.PI / 180) * star.speed * cycleFrame;
        const opacity = interpolate(progress, [0, 0.1, 0.8, 1], [0, 1, 1, 0]);
        const tailLength = star.length * interpolate(progress, [0, 0.3, 1], [0.5, 1, 0.3]);

        return (
          <div
            key={`ss-${i}`}
            style={{
              position: 'absolute',
              left: `${x}%`,
              top: `${y}%`,
              width: tailLength,
              height: 2,
              background: `linear-gradient(90deg, rgba(255,255,255,${opacity}), transparent)`,
              transform: `rotate(${star.angle}deg)`,
              transformOrigin: 'left center',
              boxShadow: `0 0 10px rgba(255,255,255,${opacity * 0.5})`,
            }}
          />
        );
      })}

      {/* Orbiting particles */}
      {orbitingParticles.map((orb, i) => {
        const angle = frame * orb.speed + orb.phase;
        const x = orb.centerX + Math.cos(angle) * orb.radius * 0.5;
        const y = orb.centerY + Math.sin(angle) * orb.radius * 0.3;

        return (
          <div
            key={`orb-${i}`}
            style={{
              position: 'absolute',
              left: `${x}%`,
              top: `${y}%`,
              width: orb.size,
              height: orb.size,
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.4)',
              boxShadow: `0 0 ${orb.size * 4}px rgba(255, 255, 255, 0.3)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// ============================================
// MAIN THANK YOU VIDEO (16:9) - MOTION-DRIVEN
// ============================================

export const CTCThankYou: React.FC<ThankYouProps> = ({
  variant = 'full',
  message = 'Thank you!!!',
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();

  // Fade out at the end
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 30, durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp' }
  );

  // Camera zoom effect - starts slightly zoomed, settles to normal
  const cameraZoom = spring({
    frame,
    fps,
    config: { damping: 50, stiffness: 30 },
  });
  const zoom = interpolate(cameraZoom, [0, 1], [1.1, 1]);

  // Subtle camera pan
  const panX = interpolate(
    Math.sin(frame * 0.008),
    [-1, 1],
    [-15, 15]
  );
  const panY = interpolate(
    Math.cos(frame * 0.006),
    [-1, 1],
    [-10, 10]
  );

  // Background pulse
  const bgPulse = interpolate(
    Math.sin(frame * 0.05),
    [-1, 1],
    [0.02, 0.08]
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#0a0a0a', overflow: 'hidden' }}>
      {/* Animated background gradient */}
      <div
        style={{
          position: 'absolute',
          top: -100,
          left: -100,
          right: -100,
          bottom: -100,
          background: `radial-gradient(ellipse at ${50 + Math.sin(frame * 0.02) * 20}% ${50 + Math.cos(frame * 0.015) * 20}%, 
            rgba(80, 60, 120, ${bgPulse}) 0%, 
            rgba(30, 40, 80, ${bgPulse * 0.5}) 40%, 
            transparent 70%)`,
        }}
      />

      {/* Particle background */}
      <ParticleBackground />

      {/* Scan lines for tech feel */}
      <ScanLines />

      {/* Gradient overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(ellipse at 70% 50%, transparent 30%, rgba(0,0,0,0.6) 100%)',
          opacity: fadeOut,
        }}
      />

      {/* Main content container with camera motion */}
      <AbsoluteFill
        style={{
          padding: 80,
          opacity: fadeOut,
          transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`,
        }}
      >
        {/* CTC Logo - top right */}
        <div style={{ position: 'absolute', top: 60, right: 80 }}>
          <CTCLogo startFrame={0} size={70} />
        </div>

        {/* LED Member Grid - top left */}
        <div style={{ position: 'absolute', top: 150, left: 80 }}>
          <LEDMemberGrid startFrame={15} cellSize={90} rows={2} cols={4} />
        </div>

        {/* Energy burst when text appears */}
        <EnergyBurst startFrame={60} x={width * 0.25} y={height * 0.5} />

        {/* "Thank you!!!" text - center left, below members */}
        <div style={{ position: 'absolute', top: 480, left: 80 }}>
          <AnimatedThankYouText startFrame={60} message={message} />
        </div>

        {/* ASCII Portrait - right side */}
        <div style={{ position: 'absolute', top: 180, right: 100 }}>
          <AnimatedASCII startFrame={30} width={380} height={500} />
        </div>

        {/* Tagline - bottom center */}
        <div
          style={{
            position: 'absolute',
            bottom: 60,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <Tagline startFrame={120} />
        </div>
      </AbsoluteFill>

      {/* Confetti celebration after text */}
      <Confetti startFrame={80} count={80} />

      {/* Glitch effect overlay */}
      <GlitchLayer intensity={0.8} />

      {/* Vignette */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.5) 100%)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};

// ============================================
// SHORT VERSION (9:16 for Reels/TikTok) - MOTION-DRIVEN
// ============================================

export const CTCThankYouShort: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 30, durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp' }
  );

  // Camera zoom effect
  const cameraZoom = spring({
    frame,
    fps,
    config: { damping: 50, stiffness: 30 },
  });
  const zoom = interpolate(cameraZoom, [0, 1], [1.15, 1]);

  // Vertical pan for mobile feel
  const panY = interpolate(
    Math.sin(frame * 0.008),
    [-1, 1],
    [-20, 20]
  );

  // Background pulse
  const bgPulse = interpolate(
    Math.sin(frame * 0.05),
    [-1, 1],
    [0.03, 0.1]
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#0a0a0a', overflow: 'hidden' }}>
      {/* Animated background gradient */}
      <div
        style={{
          position: 'absolute',
          top: -100,
          left: -100,
          right: -100,
          bottom: -100,
          background: `radial-gradient(ellipse at 50% ${40 + Math.sin(frame * 0.02) * 15}%, 
            rgba(100, 50, 150, ${bgPulse}) 0%, 
            rgba(40, 30, 80, ${bgPulse * 0.5}) 50%, 
            transparent 80%)`,
        }}
      />

      <ParticleBackground />
      <ScanLines />

      <AbsoluteFill
        style={{
          padding: 60,
          opacity: fadeOut,
          transform: `scale(${zoom}) translateY(${panY}px)`,
        }}
      >
        {/* CTC Logo - top right */}
        <div style={{ position: 'absolute', top: 80, right: 60 }}>
          <CTCLogo startFrame={0} size={60} />
        </div>

        {/* LED Member Grid - top, centered, 3x3 grid */}
        <div
          style={{
            position: 'absolute',
            top: 200,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <LEDMemberGrid startFrame={15} cellSize={100} rows={3} cols={3} />
        </div>

        {/* Energy burst for text */}
        <EnergyBurst startFrame={50} x={width / 2} y={height * 0.42} />

        {/* "Thank you!!!" text - center */}
        <div
          style={{
            position: 'absolute',
            top: 750,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <AnimatedThankYouText startFrame={50} message="Thank you!!!" fontSize={64} />
        </div>

        {/* ASCII Portrait - below text */}
        <div
          style={{
            position: 'absolute',
            bottom: 280,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <AnimatedASCII startFrame={60} width={350} height={400} />
        </div>

        {/* Tagline - bottom */}
        <div
          style={{
            position: 'absolute',
            bottom: 120,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <Tagline startFrame={100} />
        </div>
      </AbsoluteFill>

      {/* Confetti celebration */}
      <Confetti startFrame={70} count={60} />

      {/* Glitch effect */}
      <GlitchLayer intensity={0.6} />

      {/* Vignette */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.6) 100%)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};

// ============================================
// SQUARE VERSION (1:1 for Instagram Feed) - MOTION-DRIVEN
// ============================================

export const CTCThankYouSquare: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 30, durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp' }
  );

  // Camera zoom effect
  const cameraZoom = spring({
    frame,
    fps,
    config: { damping: 50, stiffness: 30 },
  });
  const zoom = interpolate(cameraZoom, [0, 1], [1.12, 1]);

  // Subtle pan
  const panX = interpolate(
    Math.sin(frame * 0.01),
    [-1, 1],
    [-10, 10]
  );
  const panY = interpolate(
    Math.cos(frame * 0.008),
    [-1, 1],
    [-8, 8]
  );

  // Background pulse
  const bgPulse = interpolate(
    Math.sin(frame * 0.05),
    [-1, 1],
    [0.02, 0.08]
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#0a0a0a', overflow: 'hidden' }}>
      {/* Animated background gradient */}
      <div
        style={{
          position: 'absolute',
          top: -50,
          left: -50,
          right: -50,
          bottom: -50,
          background: `radial-gradient(ellipse at ${50 + Math.sin(frame * 0.02) * 15}% ${50 + Math.cos(frame * 0.015) * 15}%, 
            rgba(70, 50, 120, ${bgPulse}) 0%, 
            rgba(30, 30, 60, ${bgPulse * 0.5}) 45%, 
            transparent 75%)`,
        }}
      />

      <ParticleBackground />
      <ScanLines />

      <AbsoluteFill
        style={{
          padding: 50,
          opacity: fadeOut,
          transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`,
        }}
      >
        {/* CTC Logo - top right */}
        <div style={{ position: 'absolute', top: 50, right: 50 }}>
          <CTCLogo startFrame={0} size={55} />
        </div>

        {/* LED Member Grid - 4x2, upper area */}
        <div style={{ position: 'absolute', top: 130, left: 50 }}>
          <LEDMemberGrid startFrame={15} cellSize={80} rows={2} cols={4} />
        </div>

        {/* Energy burst */}
        <EnergyBurst startFrame={50} x={width * 0.3} y={height * 0.45} />

        {/* "Thank you!!!" text */}
        <div style={{ position: 'absolute', top: 420, left: 50 }}>
          <AnimatedThankYouText startFrame={50} message="Thank you!!!" fontSize={56} />
        </div>

        {/* ASCII Portrait - right side, overlapping */}
        <div style={{ position: 'absolute', top: 200, right: 20 }}>
          <AnimatedASCII startFrame={30} width={300} height={400} />
        </div>

        {/* Tagline - bottom center */}
        <div
          style={{
            position: 'absolute',
            bottom: 50,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <Tagline startFrame={100} />
        </div>
      </AbsoluteFill>

      {/* Confetti celebration */}
      <Confetti startFrame={70} count={50} />

      {/* Glitch effect */}
      <GlitchLayer intensity={0.5} />

      {/* Vignette */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.5) 100%)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};

export default CTCThankYou;
