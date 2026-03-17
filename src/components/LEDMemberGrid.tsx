import React from 'react';
import {
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { MemberData } from './MemberCard';

interface LEDMemberGridProps {
  readonly members: MemberData[];
  readonly columns?: number;
  readonly dotSize?: number;
  readonly dotGap?: number;
  readonly startDelay?: number;
  readonly staggerDelay?: number;
}

/**
 * LED Dot Matrix style member grid
 * Creates a retro LED display effect for member portraits
 */
export const LEDMemberGrid: React.FC<LEDMemberGridProps> = ({
  members,
  columns = 4,
  dotSize = 8,
  dotGap = 2,
  startDelay = 0,
  staggerDelay = 5,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Calculate grid dimensions
  const dotsPerImage = 10; // 10x10 dots per portrait
  const imageSize = dotsPerImage * (dotSize + dotGap);
  const gridGap = dotSize * 2;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, ${imageSize}px)`,
        gap: gridGap,
      }}
    >
      {members.map((member, index) => {
        const delay = startDelay + index * staggerDelay;
        const delayedFrame = Math.max(0, frame - delay);

        const entrance = spring({
          frame: delayedFrame,
          fps,
          config: { damping: 80, mass: 0.6 },
        });

        const opacity = interpolate(entrance, [0, 1], [0, 1]);
        const scale = interpolate(entrance, [0, 1], [0.8, 1]);

        return (
          <LEDPortrait
            key={member.name}
            member={member}
            dotSize={dotSize}
            dotGap={dotGap}
            dotsPerSide={dotsPerImage}
            opacity={opacity}
            scale={scale}
            index={index}
          />
        );
      })}
    </div>
  );
};

interface LEDPortraitProps {
  readonly member: MemberData;
  readonly dotSize: number;
  readonly dotGap: number;
  readonly dotsPerSide: number;
  readonly opacity: number;
  readonly scale: number;
  readonly index: number;
}

/**
 * Single LED portrait - renders an image as a grid of glowing dots
 */
const LEDPortrait: React.FC<LEDPortraitProps> = ({
  member,
  dotSize,
  dotGap,
  dotsPerSide,
  opacity,
  scale,
  index,
}) => {
  const frame = useCurrentFrame();
  const size = dotsPerSide * (dotSize + dotGap);

  // Create a grid of dots
  const dots = [];
  for (let row = 0; row < dotsPerSide; row++) {
    for (let col = 0; col < dotsPerSide; col++) {
      // Subtle animation for each dot
      const dotDelay = (row + col) * 0.5;
      const brightness = interpolate(
        Math.sin((frame - dotDelay + index * 10) * 0.08),
        [-1, 1],
        [0.7, 1]
      );

      dots.push(
        <div
          key={`${row}-${col}`}
          style={{
            position: 'absolute',
            left: col * (dotSize + dotGap),
            top: row * (dotSize + dotGap),
            width: dotSize,
            height: dotSize,
            borderRadius: '50%',
            backgroundColor: `rgba(255, 255, 255, ${brightness * 0.9})`,
            boxShadow: `0 0 ${dotSize}px rgba(255, 255, 255, ${brightness * 0.5})`,
          }}
        />
      );
    }
  }

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      {/* Hidden image for reference (used as mask source conceptually) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: size,
          height: size,
          overflow: 'hidden',
          borderRadius: 4,
          opacity: 0.1, // Subtle underlying image
        }}
      >
        <Img
          src={member.imageUrl}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'grayscale(1)',
          }}
        />
      </div>

      {/* LED dot overlay with mask */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: size,
          height: size,
          WebkitMaskImage: `url(${member.imageUrl})`,
          maskImage: `url(${member.imageUrl})`,
          WebkitMaskSize: 'cover',
          maskSize: 'cover',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
        }}
      >
        {dots}
      </div>
    </div>
  );
};

/**
 * Simple LED dot matrix grid (no image masking)
 * Creates a more abstract LED grid pattern
 */
interface SimpleLEDGridProps {
  readonly members: MemberData[];
  readonly columns?: number;
  readonly cellSize?: number;
  readonly gap?: number;
  readonly startDelay?: number;
}

export const SimpleLEDGrid: React.FC<SimpleLEDGridProps> = ({
  members,
  columns = 4,
  cellSize = 100,
  gap = 20,
  startDelay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, ${cellSize}px)`,
        gap,
      }}
    >
      {members.map((member, index) => {
        const delay = startDelay + index * 3;
        const delayedFrame = Math.max(0, frame - delay);

        const entrance = spring({
          frame: delayedFrame,
          fps,
          config: { damping: 80, mass: 0.5 },
        });

        const opacity = interpolate(entrance, [0, 1], [0, 1]);

        // Pulse effect
        const pulse = interpolate(
          Math.sin((frame + index * 15) * 0.06),
          [-1, 1],
          [0.8, 1]
        );

        return (
          <div
            key={member.name}
            style={{
              width: cellSize,
              height: cellSize,
              borderRadius: 8,
              overflow: 'hidden',
              opacity: opacity * pulse,
              border: '2px solid rgba(255, 255, 255, 0.3)',
              boxShadow: `0 0 20px rgba(255, 255, 255, ${0.2 * pulse})`,
            }}
          >
            <Img
              src={member.imageUrl}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: `grayscale(0.3) contrast(1.1) brightness(${0.9 + pulse * 0.1})`,
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

export default LEDMemberGrid;
