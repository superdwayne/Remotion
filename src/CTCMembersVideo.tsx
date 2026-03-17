import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { z } from 'zod';
import { CTCTheme } from './theme/ctc-theme';
import { ASCIICubeBackground } from './components/ASCIICubeBackground';
import { CTCLogo } from './components/CTCLogo';
import { AnimatedText } from './components/AnimatedText';
import { CTC_MEMBERS_DATA } from './components/MemberCard';
import { MultiMemberCube } from './components/MemberCube';

export const ctcMembersSchema = z.object({
  variant: z.enum(['instagram', 'linkedin', 'tiktok', 'youtube']).optional(),
});

type CTCMembersSchemaType = z.infer<typeof ctcMembersSchema>;


// Stat item component
const StatItem: React.FC<{ value: string; label: string }> = ({ value, label }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 80, mass: 0.5 },
  });

  const scale = interpolate(entrance, [0, 1], [0.8, 1]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);

  return (
    <div
      style={{
        textAlign: 'center',
        transform: `scale(${scale})`,
        opacity,
      }}
    >
      <div
        style={{
          fontFamily: CTCTheme.typography.fontBody,
          fontSize: 40,
          fontWeight: CTCTheme.typography.weights.bold,
          color: CTCTheme.colors.accent,
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontFamily: CTCTheme.typography.fontMono,
          fontSize: 11,
          color: CTCTheme.colors.textSecondary,
          textTransform: 'uppercase',
          letterSpacing: CTCTheme.typography.letterSpacing.wide,
          marginTop: 4,
        }}
      >
        {label}
      </div>
    </div>
  );
};

// Main composition for social media
export const CTCMembersVideo: React.FC<CTCMembersSchemaType> = ({
  variant = 'instagram',
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();

  // Calculate timing for sections based on duration
  const introEnd = Math.floor(durationInFrames * 0.2); // 20% intro
  const memberShowcaseStart = Math.floor(durationInFrames * 0.15);
  const memberShowcaseEnd = Math.floor(durationInFrames * 0.7);
  const gridShowStart = Math.floor(durationInFrames * 0.6);
  const outroStart = Math.floor(durationInFrames * 0.75);

  // Logo entrance animation
  const logoEntrance = spring({
    frame,
    fps,
    config: { damping: 80, mass: 0.6 },
  });

  const logoScale = interpolate(logoEntrance, [0, 1], [0.8, 1]);
  const logoOpacity = interpolate(logoEntrance, [0, 1], [0, 1]);

  const totalMembers = CTC_MEMBERS_DATA.length;

  // Responsive sizing based on aspect ratio and dimensions
  const isVertical = height > width;
  const isSquare = Math.abs(width - height) < 100;
  
  // Calculate cube size based on the smaller dimension to ensure it fits
  // Use ~65% of the smaller dimension for the main cube
  const minDimension = Math.min(width, height);
  const mainCubeSize = Math.floor(minDimension * 0.65);
  const secondaryCubeSize = Math.floor(minDimension * 0.58);

  return (
    <AbsoluteFill>
      {/* ASCII Cube Background */}
      <ASCIICubeBackground animated rotationSpeed={1.0} />

      {/* INTRO SECTION */}
      <Sequence from={0} durationInFrames={introEnd}>
        <AbsoluteFill>
          {/* Centered logo */}
          <div
            style={{
              position: 'absolute',
              top: isVertical ? '30%' : '35%',
              left: '50%',
              transform: `translate(-50%, -50%) scale(${logoScale})`,
              opacity: logoOpacity,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 24,
            }}
          >
            <CTCLogo size={isVertical ? 80 : 100} variant="full" />
          </div>

          {/* Tagline */}
          <Sequence from={20} durationInFrames={introEnd - 20}>
            <div
              style={{
                position: 'absolute',
                top: isVertical ? '45%' : '55%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center',
                padding: '0 40px',
              }}
            >
              <AnimatedText
                text="Meet The Collective"
                fontSize={isVertical ? 40 : 52}
                accentWords={['Collective']}
                animationType="fadeUp"
                fontFamily={CTCTheme.typography.fontDisplay}
                delay={0}
              />
            </div>
          </Sequence>

          {/* Stats bar */}
          <Sequence from={40} durationInFrames={introEnd - 40}>
            <div
              style={{
                position: 'absolute',
                bottom: isVertical ? 200 : 100,
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                gap: isVertical ? 40 : 70,
              }}
            >
              {[
                { value: String(totalMembers), label: 'Members' },
                { value: '∞', label: 'Possibilities' },
                { value: '24/7', label: 'Community' },
              ].map((stat, index) => (
                <Sequence key={stat.label} from={index * 8} durationInFrames={Infinity}>
                  <StatItem value={stat.value} label={stat.label} />
                </Sequence>
              ))}
            </div>
          </Sequence>
        </AbsoluteFill>
      </Sequence>

      {/* MEMBER SHOWCASE - Single rotating cube with different faces */}
      <Sequence from={memberShowcaseStart} durationInFrames={memberShowcaseEnd - memberShowcaseStart}>
        <AbsoluteFill>
          {/* Title above cube */}
          <Sequence from={10} durationInFrames={Infinity}>
            <div
              style={{
                position: 'absolute',
                top: isVertical ? '12%' : '10%',
                left: '50%',
                transform: 'translateX(-50%)',
                textAlign: 'center',
                zIndex: 10,
              }}
            >
              <div
                style={{
                  fontFamily: CTCTheme.typography.fontMono,
                  fontSize: 13,
                  color: CTCTheme.colors.textMuted,
                  textTransform: 'uppercase',
                  letterSpacing: CTCTheme.typography.letterSpacing.ultraWide,
                  marginBottom: 8,
                }}
              >
                Our Members
              </div>
              <AnimatedText
                text="The Collective"
                fontSize={isVertical ? 28 : 36}
                accentWords={['Collective']}
                animationType="reveal"
                fontFamily={CTCTheme.typography.fontDisplay}
                delay={10}
              />
            </div>
          </Sequence>

          {/* Single rotating cube showing different members on each face */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          >
            <MultiMemberCube
              members={CTC_MEMBERS_DATA}
              delay={20}
              size={mainCubeSize}
              rotationSpeed={0.5}
              showCurrentName
            />
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* MEMBER CUBE - Continued rotation with count */}
      <Sequence from={gridShowStart} durationInFrames={outroStart - gridShowStart + 60}>
        <AbsoluteFill>
          <div
            style={{
              position: 'absolute',
              top: isVertical ? 80 : 60,
              left: '50%',
              transform: 'translateX(-50%)',
              textAlign: 'center',
            }}
          >
            <AnimatedText
              text={`${totalMembers} Creative Technologists`}
              fontSize={isVertical ? 26 : 32}
              accentWords={['Creative', 'Technologists']}
              animationType="fadeUp"
              fontFamily={CTCTheme.typography.fontBody}
              fontWeight={600}
              delay={0}
            />
          </div>

          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          >
            <MultiMemberCube
              members={CTC_MEMBERS_DATA}
              delay={0}
              size={secondaryCubeSize}
              rotationSpeed={0.6}
              showCurrentName={false}
            />
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* OUTRO SECTION */}
      <Sequence from={outroStart} durationInFrames={durationInFrames - outroStart}>
        <AbsoluteFill>
          {/* Logo return */}
          <div
            style={{
              position: 'absolute',
              top: isVertical ? '35%' : '40%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 28,
            }}
          >
            <CTCLogo size={isVertical ? 70 : 80} variant="full" />
            
            <Sequence from={25} durationInFrames={Infinity}>
              <AnimatedText
                text="Your extended innovation team"
                fontSize={isVertical ? 28 : 38}
                accentWords={['innovation']}
                animationType="fadeUp"
                fontFamily={CTCTheme.typography.fontDisplay}
                delay={0}
              />
            </Sequence>
          </div>

          {/* CTA */}
          <Sequence from={45} durationInFrames={Infinity}>
            <div
              style={{
                position: 'absolute',
                bottom: isVertical ? 180 : 110,
                left: '50%',
                transform: 'translateX(-50%)',
                textAlign: 'center',
              }}
            >
              <AnimatedText
                text="creativetechnologists.nl"
                fontSize={isVertical ? 18 : 22}
                color={CTCTheme.colors.accent}
                animationType="typewriter"
                fontFamily={CTCTheme.typography.fontMono}
                delay={0}
              />
            </div>
          </Sequence>

          {/* Location tag */}
          <Sequence from={65} durationInFrames={Infinity}>
            <div
              style={{
                position: 'absolute',
                bottom: isVertical ? 140 : 70,
                left: '50%',
                transform: 'translateX(-50%)',
                fontFamily: CTCTheme.typography.fontMono,
                fontSize: 11,
                color: CTCTheme.colors.textMuted,
                letterSpacing: CTCTheme.typography.letterSpacing.wide,
                textTransform: 'uppercase',
              }}
            >
              Amsterdam • London • 2026
            </div>
          </Sequence>
        </AbsoluteFill>
      </Sequence>

      {/* Persistent corner branding */}
      <div
        style={{
          position: 'absolute',
          top: 24,
          right: 24,
          fontFamily: CTCTheme.typography.fontMono,
          fontSize: 10,
          color: CTCTheme.colors.textMuted,
          letterSpacing: CTCTheme.typography.letterSpacing.wide,
          textTransform: 'uppercase',
        }}
      >
        Creative • Technology • Collective
      </div>

      {/* Decorative corner accents */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 100,
          height: 100,
          background: `linear-gradient(135deg, ${CTCTheme.colors.accent}12 0%, transparent 60%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          right: 0,
          width: 150,
          height: 150,
          background: `linear-gradient(-45deg, ${CTCTheme.colors.accentDark}10 0%, transparent 60%)`,
        }}
      />
    </AbsoluteFill>
  );
};

// Short form video variant (15 seconds for TikTok/Reels)
export const CTCMembersShort: React.FC = () => {
  const { width, height, durationInFrames } = useVideoConfig();

  const totalMembers = CTC_MEMBERS_DATA.length;
  
  // Calculate cube size - use 60% of the smaller dimension
  const minDimension = Math.min(width, height);
  const cubeSize = Math.floor(minDimension * 0.60);

  return (
    <AbsoluteFill>
      <ASCIICubeBackground animated rotationSpeed={1.5} />

      {/* Quick logo flash */}
      <Sequence from={0} durationInFrames={50}>
        <div
          style={{
            position: 'absolute',
            top: '30%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
          }}
        >
          <CTCLogo size={80} variant="full" />
          <div style={{ marginTop: 24 }}>
            <AnimatedText
              text={`Meet Our ${totalMembers} Members`}
              fontSize={42}
              accentWords={[String(totalMembers), 'Members']}
              animationType="glitch"
              fontFamily={CTCTheme.typography.fontDisplay}
              delay={15}
            />
          </div>
        </div>
      </Sequence>

      {/* Rotating cube showing all members */}
      <Sequence from={40} durationInFrames={durationInFrames - 130}>
        <AbsoluteFill>
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          >
            <MultiMemberCube
              members={CTC_MEMBERS_DATA}
              delay={0}
              size={cubeSize}
              rotationSpeed={0.8}
              showCurrentName
            />
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* CTA */}
      <Sequence from={durationInFrames - 90} durationInFrames={90}>
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
          }}
        >
          <CTCLogo size={60} variant="compact" />
          <div style={{ marginTop: 24 }}>
            <AnimatedText
              text="creativetechnologists.nl"
              fontSize={22}
              color={CTCTheme.colors.accent}
              animationType="typewriter"
              fontFamily={CTCTheme.typography.fontMono}
              delay={0}
            />
          </div>
          <div
            style={{
              marginTop: 12,
              fontFamily: CTCTheme.typography.fontMono,
              fontSize: 11,
              color: CTCTheme.colors.textMuted,
              letterSpacing: CTCTheme.typography.letterSpacing.wide,
              textTransform: 'uppercase',
            }}
          >
            Amsterdam • London • 2026
          </div>
        </div>
      </Sequence>

      {/* Corner branding */}
      <div
        style={{
          position: 'absolute',
          top: 20,
          right: 20,
          fontFamily: CTCTheme.typography.fontMono,
          fontSize: 9,
          color: CTCTheme.colors.textMuted,
          letterSpacing: CTCTheme.typography.letterSpacing.wide,
        }}
      >
        CTC 2026
      </div>
    </AbsoluteFill>
  );
};

// Re-export for backward compatibility
export { CTC_MEMBERS_DATA as CTC_MEMBERS };
