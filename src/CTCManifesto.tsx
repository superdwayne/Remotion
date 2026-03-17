import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Easing, staticFile, Img } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import { z } from 'zod';
import { CTCTheme, createGlow } from './theme/ctc-theme';
import { ASCIICubeBackground } from './components/ASCIICubeBackground';
import { CTCLogo } from './components/CTCLogo';
import { AnimatedText } from './components/AnimatedText';

// ============================================
// SCENE COMPONENTS
// ============================================

/**
 * Opening Scene - CTC Logo Reveal
 */
const OpeningScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({
    frame,
    fps,
    config: { damping: 80, mass: 0.8 },
  });

  const logoGlow = interpolate(frame, [30, 60], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const textOpacity = interpolate(frame, [40, 70], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <ASCIICubeBackground animated rotationSpeed={0.25} />

      {/* Centered CTC */}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            transform: `scale(${logoScale})`,
            filter: `drop-shadow(0 0 ${60 * logoGlow}px ${CTCTheme.colors.accent}80)`,
          }}
        >
          <CTCLogo size={200} animated={false} variant="compact" />
        </div>
      </AbsoluteFill>

      {/* Bottom text */}
      <div
        style={{
          position: 'absolute',
          bottom: 80,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          opacity: textOpacity,
        }}
      >
        <div
          style={{
            fontFamily: CTCTheme.typography.fontMono,
            fontSize: 20,
            fontWeight: CTCTheme.typography.weights.regular,
            color: CTCTheme.colors.textSecondary,
            letterSpacing: CTCTheme.typography.letterSpacing.ultraWide,
            textTransform: 'uppercase',
          }}
        >
          Creative Technology Collective
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Mission Statement Scene - The full manifesto
 */
const MissionScene: React.FC = () => {
  return (
    <AbsoluteFill>
      <ASCIICubeBackground animated rotationSpeed={0.2} />

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 200px',
        }}
      >
        <div style={{ maxWidth: 1400, textAlign: 'center' }}>
          <AnimatedText
            text="To establish Creative Technology as a pioneering discipline"
            fontSize={72}
            fontFamily={CTCTheme.typography.fontDisplay}
            fontWeight={CTCTheme.typography.weights.regular}
            accentWords={['Creative', 'Technology', 'pioneering']}
            animationType="fadeUp"
            delay={15}
            style={{ justifyContent: 'center', marginBottom: 30 }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Partnerships Scene
 */
const PartnershipsScene: React.FC = () => {
  return (
    <AbsoluteFill>
      <ASCIICubeBackground animated rotationSpeed={0.3} />

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <AnimatedText
            text="Partnerships"
            fontSize={120}
            fontFamily={CTCTheme.typography.fontDisplay}
            accentWords={['Partnerships']}
            animationType="reveal"
            delay={20}
            style={{ justifyContent: 'center' }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Experimentation Scene
 */
const ExperimentationScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Pulsing experiment nodes
  const pulseScale = interpolate(Math.sin(frame * 0.1), [-1, 1], [0.95, 1.05]);

  const orbitAngle = frame * 0.02;

  return (
    <AbsoluteFill>
      <ASCIICubeBackground animated rotationSpeed={0.35} />

      {/* Orbiting elements */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const angle = orbitAngle + (i * Math.PI * 2) / 6;
          const radius = 280;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius * 0.4;
          const scale = interpolate(y, [-radius * 0.4, radius * 0.4], [0.6, 1]);
          const opacity = interpolate(y, [-radius * 0.4, radius * 0.4], [0.3, 0.8]);

          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                width: 20,
                height: 20,
                borderRadius: '50%',
                backgroundColor: i % 2 === 0 ? CTCTheme.colors.accent : CTCTheme.colors.accentLight,
                transform: `translate(${x}px, ${y}px) scale(${scale})`,
                opacity,
                boxShadow: createGlow(CTCTheme.colors.accent, 15),
              }}
            />
          );
        })}
      </div>

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          gap: 40,
        }}
      >
        <div style={{ transform: `scale(${pulseScale})` }}>
          <AnimatedText
            text="Experimentation"
            fontSize={110}
            fontFamily={CTCTheme.typography.fontDisplay}
            accentWords={['Experimentation']}
            animationType="glitch"
            delay={10}
            style={{ justifyContent: 'center' }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Demonstration Scene
 */
const DemonstrationScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Screen reveal animation
  const screenReveal = interpolate(frame, [20, 60], [0, 100], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      <ASCIICubeBackground animated rotationSpeed={0.25} />

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          gap: 50,
        }}
      >
        <div
          style={{
            fontFamily: CTCTheme.typography.fontMono,
            fontSize: 18,
            color: CTCTheme.colors.accent,
            letterSpacing: CTCTheme.typography.letterSpacing.ultraWide,
            textTransform: 'uppercase',
          }}
        >
          Through
        </div>

        <AnimatedText
          text="Demonstration"
          fontSize={120}
          fontFamily={CTCTheme.typography.fontDisplay}
          accentWords={['Demonstration']}
          animationType="reveal"
          delay={10}
          style={{ justifyContent: 'center' }}
        />

        {/* Mock screen/device showing demo */}
        <div
          style={{
            marginTop: 40,
            width: 600,
            height: 340,
            backgroundColor: CTCTheme.colors.backgroundLight,
            borderRadius: 16,
            border: `2px solid ${CTCTheme.colors.border}`,
            overflow: 'hidden',
            position: 'relative',
            boxShadow: `0 20px 60px rgba(0,0,0,0.5), ${createGlow(CTCTheme.colors.accent, 30)}`,
            opacity: interpolate(frame, [40, 70], [0, 1], { extrapolateRight: 'clamp' }),
            transform: `translateY(${interpolate(frame, [40, 70], [30, 0], { extrapolateRight: 'clamp' })}px)`,
          }}
        >
          {/* Screen content reveal */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: `${screenReveal}%`,
              height: '100%',
              background: `linear-gradient(135deg, ${CTCTheme.colors.accent}20 0%, ${CTCTheme.colors.accentDark}10 100%)`,
            }}
          />
          {/* Scan line */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: `${screenReveal}%`,
              width: 3,
              height: '100%',
              backgroundColor: CTCTheme.colors.accent,
              boxShadow: createGlow(CTCTheme.colors.accent, 10),
              opacity: screenReveal < 100 ? 1 : 0,
            }}
          />
          {/* Mock UI elements */}
          <div
            style={{
              padding: 30,
              display: 'flex',
              flexDirection: 'column',
              gap: 15,
              opacity: interpolate(frame, [60, 90], [0, 1], { extrapolateRight: 'clamp' }),
            }}
          >
            <div
              style={{
                width: '60%',
                height: 24,
                backgroundColor: CTCTheme.colors.border,
                borderRadius: 4,
              }}
            />
            <div
              style={{
                width: '80%',
                height: 16,
                backgroundColor: CTCTheme.colors.border,
                borderRadius: 4,
                opacity: 0.6,
              }}
            />
            <div
              style={{
                width: '40%',
                height: 16,
                backgroundColor: CTCTheme.colors.border,
                borderRadius: 4,
                opacity: 0.4,
              }}
            />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Empowering Scene
 */
const EmpoweringScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Rising particles effect
  const particles = Array.from({ length: 30 }, (_, i) => {
    const baseX = (i * 137.5) % 100;
    const delay = i * 2;
    const y = interpolate(
      Math.max(0, frame - delay),
      [0, 120],
      [110, -10],
      { extrapolateRight: 'clamp' }
    );
    const opacity = interpolate(y, [0, 50, 100], [0, 1, 0]);
    const size = 3 + (i % 4);

    return { x: baseX, y, opacity, size, isAccent: i % 4 === 0 };
  });

  return (
    <AbsoluteFill>
      <ASCIICubeBackground animated rotationSpeed={0.2} />

      {/* Rising particles */}
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            backgroundColor: p.isAccent ? CTCTheme.colors.accent : CTCTheme.colors.textMuted,
            opacity: p.opacity,
            boxShadow: p.isAccent ? createGlow(CTCTheme.colors.accent, 8) : 'none',
          }}
        />
      ))}

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          gap: 40,
        }}
      >
        <AnimatedText
          text="Empowering practitioners"
          fontSize={90}
          fontFamily={CTCTheme.typography.fontDisplay}
          accentWords={['Empowering']}
          animationType="fadeUp"
          delay={10}
          style={{ justifyContent: 'center' }}
        />

        <div
          style={{
            opacity: interpolate(frame, [60, 90], [0, 1], { extrapolateRight: 'clamp' }),
            transform: `translateY(${interpolate(frame, [60, 90], [20, 0], { extrapolateRight: 'clamp' })}px)`,
          }}
        >
          <AnimatedText
            text="to shape what's next"
            fontSize={70}
            fontFamily={CTCTheme.typography.fontDisplay}
            fontWeight={CTCTheme.typography.weights.light}
            color={CTCTheme.colors.textSecondary}
            accentWords={["next"]}
            animationType="fadeUp"
            delay={70}
            style={{ justifyContent: 'center' }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Closing Scene - Call to Action
 */
const ClosingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({
    frame,
    fps,
    config: { damping: 100, mass: 0.5 },
  });

  const glowPulse = interpolate(Math.sin(frame * 0.08), [-1, 1], [0.5, 1]);

  return (
    <AbsoluteFill>
      {/* Dark background */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: CTCTheme.colors.backgroundDark,
        }}
      />

      {/* ASCII Cube - positioned in upper area */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '55%',
          overflow: 'hidden',
        }}
      >
        <ASCIICubeBackground animated rotationSpeed={0.25} />
      </div>

      {/* Content below the cube */}
      <AbsoluteFill
        style={{
          justifyContent: 'flex-end',
          alignItems: 'center',
          flexDirection: 'column',
          paddingBottom: 80,
          gap: 24,
        }}
      >
        {/* Logo */}
        <div
          style={{
            transform: `scale(${logoScale})`,
            filter: `drop-shadow(0 0 ${80 * glowPulse}px ${CTCTheme.colors.accent}60)`,
          }}
        >
          <CTCLogo size={120} animated={false} variant="compact" />
        </div>

        {/* Full name */}
        <div
          style={{
            opacity: interpolate(frame, [30, 60], [0, 1], { extrapolateRight: 'clamp' }),
            transform: `translateY(${interpolate(frame, [30, 60], [20, 0], { extrapolateRight: 'clamp' })}px)`,
            fontFamily: CTCTheme.typography.fontMono,
            fontSize: 20,
            color: CTCTheme.colors.textSecondary,
            letterSpacing: CTCTheme.typography.letterSpacing.ultraWide,
            textTransform: 'uppercase',
          }}
        >
          Creative Technology Collective
        </div>

        {/* Location */}
        <div
          style={{
            opacity: interpolate(frame, [50, 80], [0, 1], { extrapolateRight: 'clamp' }),
            fontFamily: CTCTheme.typography.fontMono,
            fontSize: 14,
            color: CTCTheme.colors.textMuted,
            letterSpacing: CTCTheme.typography.letterSpacing.wide,
          }}
        >
          Amsterdam • London • 2026
        </div>

        {/* CTA */}
        <div
          style={{
            opacity: interpolate(frame, [70, 100], [0, 1], { extrapolateRight: 'clamp' }),
            transform: `translateY(${interpolate(frame, [70, 100], [20, 0], { extrapolateRight: 'clamp' })}px)`,
            marginTop: 20,
            padding: '14px 40px',
            border: `2px solid ${CTCTheme.colors.accent}`,
            borderRadius: 8,
            fontFamily: CTCTheme.typography.fontBody,
            fontSize: 16,
            fontWeight: CTCTheme.typography.weights.semibold,
            color: CTCTheme.colors.textPrimary,
            letterSpacing: CTCTheme.typography.letterSpacing.wide,
            boxShadow: createGlow(CTCTheme.colors.accent, 20),
          }}
        >
          Join the Collective
        </div>

        {/* Website */}
        <div
          style={{
            opacity: interpolate(frame, [90, 120], [0, 1], { extrapolateRight: 'clamp' }),
            fontFamily: CTCTheme.typography.fontMono,
            fontSize: 14,
            color: CTCTheme.colors.accent,
            letterSpacing: CTCTheme.typography.letterSpacing.normal,
            marginTop: 10,
          }}
        >
          creativetechnologists.nl
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ASCII art representation of CTC
const ASCII_CTC = `
 ██████╗████████╗ ██████╗
██╔════╝╚══██╔══╝██╔════╝
██║        ██║   ██║     
██║        ██║   ██║     
╚██████╗   ██║   ╚██████╗
 ╚═════╝   ╚═╝    ╚═════╝
`.trim();

/**
 * Logo Scene - Final slide with company logo
 */
const LogoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Smooth scale-in animation
  const logoScale = spring({
    frame,
    fps,
    config: { damping: 80, mass: 0.6 },
  });

  // Fade in opacity
  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Subtle glow pulse
  const glowIntensity = interpolate(Math.sin(frame * 0.06), [-1, 1], [0.4, 1]);

  // Character reveal animation
  const revealProgress = interpolate(frame, [0, 60], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const lines = ASCII_CTC.split('\n');
  const totalChars = ASCII_CTC.replace(/\n/g, '').length;

  return (
    <AbsoluteFill style={{ backgroundColor: CTCTheme.colors.backgroundDark }}>
      {/* Centered ASCII logo */}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          gap: 40,
        }}
      >
        <div
          style={{
            opacity,
            transform: `scale(${logoScale})`,
            filter: `drop-shadow(0 0 ${30 * glowIntensity}px ${CTCTheme.colors.accent}80)`,
          }}
        >
          <pre
            style={{
              fontFamily: CTCTheme.typography.fontMono,
              fontSize: 48,
              lineHeight: 1.1,
              color: CTCTheme.colors.accent,
              textShadow: `0 0 ${20 * glowIntensity}px ${CTCTheme.colors.accent}`,
              margin: 0,
              textAlign: 'center',
            }}
          >
            {lines.map((line, lineIndex) => {
              const charsBeforeLine = lines.slice(0, lineIndex).join('').length;
              return (
                <div key={lineIndex}>
                  {line.split('').map((char, charIndex) => {
                    const charPosition = charsBeforeLine + charIndex;
                    const charOpacity = interpolate(
                      revealProgress,
                      [charPosition / totalChars, (charPosition + 10) / totalChars],
                      [0, 1],
                      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
                    );
                    return (
                      <span key={charIndex} style={{ opacity: charOpacity }}>
                        {char}
                      </span>
                    );
                  })}
                </div>
              );
            })}
          </pre>
        </div>

        {/* Subtitle */}
        <div
          style={{
            opacity: interpolate(frame, [50, 80], [0, 1], { extrapolateRight: 'clamp' }),
            transform: `translateY(${interpolate(frame, [50, 80], [20, 0], { extrapolateRight: 'clamp' })}px)`,
            fontFamily: CTCTheme.typography.fontMono,
            fontSize: 20,
            color: CTCTheme.colors.textSecondary,
            letterSpacing: CTCTheme.typography.letterSpacing.ultraWide,
            textTransform: 'uppercase',
          }}
        >
          Creative Technology Collective
        </div>

        {/* Website */}
        <div
          style={{
            opacity: interpolate(frame, [70, 100], [0, 1], { extrapolateRight: 'clamp' }),
            fontFamily: CTCTheme.typography.fontMono,
            fontSize: 16,
            color: CTCTheme.colors.accent,
            letterSpacing: CTCTheme.typography.letterSpacing.normal,
          }}
        >
          creativetechnologists.nl
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ============================================
// MAIN MANIFESTO COMPOSITION
// ============================================

export const ctcManifestoSchema = z.object({
  variant: z.enum(['full', 'short', 'social']).default('full'),
});

type ManifestoProps = z.infer<typeof ctcManifestoSchema>;

/**
 * CTC Manifesto Video - Full Version
 * "To establish Creative Technology as a pioneering discipline 
 * through partnerships, experimentation, and demonstration—
 * empowering practitioners to shape what's next."
 */
export const CTCManifesto: React.FC<ManifestoProps> = ({ variant = 'full' }) => {
  const transitionDuration = 35; // Slower transitions

  return (
    <AbsoluteFill style={{ backgroundColor: CTCTheme.colors.background }}>
      <TransitionSeries>
        {/* Scene 1: Opening - Logo reveal */}
        <TransitionSeries.Sequence durationInFrames={200}>
          <OpeningScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: transitionDuration })}
        />

        {/* Scene 2: Mission Statement */}
        <TransitionSeries.Sequence durationInFrames={240}>
          <MissionScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: transitionDuration })}
        />

        {/* Scene 3: Partnerships */}
        <TransitionSeries.Sequence durationInFrames={240}>
          <PartnershipsScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: transitionDuration })}
        />

        {/* Scene 4: Experimentation */}
        <TransitionSeries.Sequence durationInFrames={240}>
          <ExperimentationScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-left' })}
          timing={linearTiming({ durationInFrames: transitionDuration })}
        />

        {/* Scene 5: Demonstration */}
        <TransitionSeries.Sequence durationInFrames={240}>
          <DemonstrationScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: transitionDuration })}
        />

        {/* Scene 6: Empowering */}
        <TransitionSeries.Sequence durationInFrames={260}>
          <EmpoweringScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 40 })}
        />

        {/* Scene 7: Company Logo */}
        <TransitionSeries.Sequence durationInFrames={200}>
          <LogoScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};

/**
 * Short version for social media (condensed)
 * Mission: "To establish Creative Technology as a pioneering discipline
 * through partnerships, experimentation, and demonstration—
 * empowering practitioners to shape what's next."
 */
export const CTCManifestoShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: CTCTheme.colors.background }}>
      <TransitionSeries>
        {/* 1. Opening - CTC Logo */}
        <TransitionSeries.Sequence durationInFrames={100}>
          <OpeningScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 20 })}
        />

        {/* 2. Mission - "To establish Creative Technology as a pioneering discipline" */}
        <TransitionSeries.Sequence durationInFrames={140}>
          <MissionScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 20 })}
        />

        {/* 3. Partnerships - "through partnerships" */}
        <TransitionSeries.Sequence durationInFrames={120}>
          <PartnershipsScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 20 })}
        />

        {/* 4. Experimentation - "experimentation" */}
        <TransitionSeries.Sequence durationInFrames={120}>
          <ExperimentationScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 20 })}
        />

        {/* 5. Demonstration - "and demonstration" */}
        <TransitionSeries.Sequence durationInFrames={120}>
          <DemonstrationScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 20 })}
        />

        {/* 6. Empowering - "empowering practitioners to shape what's next" */}
        <TransitionSeries.Sequence durationInFrames={140}>
          <EmpoweringScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 20 })}
        />

        {/* 7. Company Logo */}
        <TransitionSeries.Sequence durationInFrames={120}>
          <LogoScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
