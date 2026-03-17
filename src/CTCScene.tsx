import { ThreeCanvas } from '@remotion/three';
import React, { useMemo } from 'react';
import { AbsoluteFill, Sequence, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { zColor } from '@remotion/zod-types';
import { Phone } from './Phone';
import { MediabunnyMetadata } from './helpers/get-media-metadata';
import { getPhoneLayout } from './helpers/layout';
import { CTCTheme } from './theme/ctc-theme';
import { CTCBackground } from './components/CTCBackground';
import { TaglineOverlay } from './components/TaglineOverlay';
import { CTCLogo } from './components/CTCLogo';
import { AnimatedText } from './components/AnimatedText';

export const ctcCompSchema = z.object({
  phoneColor: zColor(),
  deviceType: z.enum(['phone', 'tablet']),
  tagline: z.string().optional(),
  subtitle: z.string().optional(),
  backgroundVariant: z.enum(['solid', 'gradient', 'grid', 'particles']).optional(),
  overlayPosition: z.enum(['top-left', 'top-right', 'bottom-left', 'bottom-right', 'center']).optional(),
});

type CTCCompSchemaType = z.infer<typeof ctcCompSchema>;

export const CTCScene: React.FC<
  {
    readonly baseScale: number;
    mediaMetadata: MediabunnyMetadata | null;
    videoSrc: string | null;
  } & CTCCompSchemaType
> = ({
  baseScale,
  phoneColor,
  mediaMetadata,
  videoSrc,
  tagline = 'Your extended innovation team',
  subtitle = 'Creative • Technology • Collective',
  backgroundVariant = 'gradient',
  overlayPosition = 'bottom-left',
}) => {
  const { width, height } = useVideoConfig();

  if (!mediaMetadata) {
    throw new Error('Media metadata is not available');
  }
  if (!videoSrc) {
    throw new Error('Video source is not available');
  }

  const aspectRatio = useMemo(
    () => mediaMetadata.dimensions.width / mediaMetadata.dimensions.height,
    [mediaMetadata.dimensions.width, mediaMetadata.dimensions.height]
  );

  const layout = useMemo(
    () => getPhoneLayout(aspectRatio, baseScale),
    [aspectRatio, baseScale]
  );

  return (
    <AbsoluteFill>
      {/* CTC Branded Background */}
      <CTCBackground variant={backgroundVariant} animated />

      {/* 3D Phone Scene */}
      <ThreeCanvas linear width={width} height={height}>
        <ambientLight intensity={1.5} color={0xffffff} />
        <pointLight position={[10, 10, 0]} intensity={0.8} />
        <pointLight
          position={[-5, -5, 5]}
          intensity={0.3}
          color={CTCTheme.colors.accent}
        />
        <Phone
          phoneColor={phoneColor}
          phoneLayout={layout}
          mediaMetadata={mediaMetadata}
          videoSrc={videoSrc}
        />
      </ThreeCanvas>

      {/* Tagline Overlay */}
      <TaglineOverlay
        showLogo
        tagline={tagline}
        subtitle={subtitle}
        position={overlayPosition}
        accentWords={['innovation', 'technology', 'creative']}
      />

      {/* Top right corner branding */}
      <Sequence from={0} durationInFrames={Infinity}>
        <div
          style={{
            position: 'absolute',
            top: 40,
            right: 40,
            fontFamily: CTCTheme.typography.fontMono,
            fontSize: 12,
            color: CTCTheme.colors.textMuted,
            letterSpacing: CTCTheme.typography.letterSpacing.wide,
            textTransform: 'uppercase',
          }}
        >
          Amsterdam • London • 2026
        </div>
      </Sequence>

      {/* Decorative corner accent */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 100,
          height: 100,
          background: `linear-gradient(135deg, ${CTCTheme.colors.accent}20 0%, transparent 60%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          right: 0,
          width: 150,
          height: 150,
          background: `linear-gradient(-45deg, ${CTCTheme.colors.accentDark}15 0%, transparent 60%)`,
        }}
      />
    </AbsoluteFill>
  );
};

// Full intro composition with multiple sequences
export const CTCIntro: React.FC = () => {
  useVideoConfig(); // Used for layout calculations

  return (
    <AbsoluteFill>
      <CTCBackground variant="particles" animated />

      {/* Logo reveal */}
      <Sequence from={0} durationInFrames={90}>
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <CTCLogo size={120} variant="full" />
        </div>
      </Sequence>

      {/* Tagline reveal */}
      <Sequence from={60} durationInFrames={120}>
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            marginTop: 100,
            textAlign: 'center',
          }}
        >
          <AnimatedText
            text="Your extended innovation team"
            fontSize={56}
            accentWords={['innovation']}
            animationType="reveal"
            delay={0}
          />
        </div>
      </Sequence>

      {/* Subtitle */}
      <Sequence from={90} durationInFrames={90}>
        <div
          style={{
            position: 'absolute',
            bottom: 80,
            left: '50%',
            transform: 'translateX(-50%)',
            textAlign: 'center',
          }}
        >
          <AnimatedText
            text="We experiment, prototype, and build with emerging tech"
            fontSize={20}
            color={CTCTheme.colors.textSecondary}
            animationType="typewriter"
            fontFamily={CTCTheme.typography.fontMono}
            delay={0}
          />
        </div>
      </Sequence>

      {/* Stats */}
      <Sequence from={120} durationInFrames={60}>
        <div
          style={{
            position: 'absolute',
            bottom: 150,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: 80,
          }}
        >
          {[
            { value: '25', label: 'Members' },
            { value: '∞', label: 'Possibilities' },
            { value: '24/7', label: 'Community' },
          ].map((stat, index) => (
            <Sequence key={stat.label} from={index * 10} durationInFrames={Infinity}>
              <div style={{ textAlign: 'center' }}>
                <AnimatedText
                  text={stat.value}
                  fontSize={48}
                  color={CTCTheme.colors.accent}
                  animationType="fadeUp"
                  fontFamily={CTCTheme.typography.fontBody}
                  fontWeight={700}
                  delay={0}
                />
                <div
                  style={{
                    fontFamily: CTCTheme.typography.fontMono,
                    fontSize: 12,
                    color: CTCTheme.colors.textSecondary,
                    textTransform: 'uppercase',
                    letterSpacing: CTCTheme.typography.letterSpacing.wide,
                    marginTop: 8,
                  }}
                >
                  {stat.label}
                </div>
              </div>
            </Sequence>
          ))}
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
