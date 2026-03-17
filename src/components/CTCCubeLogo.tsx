import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig, spring } from 'remotion';

interface CTCCubeLogoProps {
  readonly size?: number;
  readonly animated?: boolean;
  readonly style?: React.CSSProperties;
}

/**
 * 3D Wireframe Cube Logo with "CTC" text inside
 * Matches the branding from the Thank You image
 */
export const CTCCubeLogo: React.FC<CTCCubeLogoProps> = ({
  size = 80,
  animated = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance animation
  const entrance = animated
    ? spring({
        frame,
        fps,
        config: { damping: 80, mass: 0.5 },
      })
    : 1;

  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const scale = interpolate(entrance, [0, 1], [0.8, 1]);

  // Subtle rotation animation
  const rotationY = animated ? frame * 0.3 : 0;
  const rotationX = animated ? Math.sin(frame * 0.02) * 5 : 0;

  const strokeWidth = size / 40;
  const cubeSize = size * 0.8;
  const innerOffset = cubeSize * 0.25;
  const textSize = size * 0.22;

  return (
    <div
      style={{
        width: size,
        height: size,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        opacity,
        transform: `scale(${scale})`,
        perspective: 200,
        ...style,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{
          transform: `rotateY(${rotationY}deg) rotateX(${rotationX}deg)`,
        }}
      >
        {/* Outer cube - front face */}
        <rect
          x={size * 0.15}
          y={size * 0.25}
          width={cubeSize * 0.7}
          height={cubeSize * 0.7}
          fill="none"
          stroke="white"
          strokeWidth={strokeWidth}
        />

        {/* Outer cube - back face (offset) */}
        <rect
          x={size * 0.25}
          y={size * 0.15}
          width={cubeSize * 0.7}
          height={cubeSize * 0.7}
          fill="none"
          stroke="white"
          strokeWidth={strokeWidth}
        />

        {/* Connecting lines */}
        {/* Top left */}
        <line
          x1={size * 0.15}
          y1={size * 0.25}
          x2={size * 0.25}
          y2={size * 0.15}
          stroke="white"
          strokeWidth={strokeWidth}
        />

        {/* Top right */}
        <line
          x1={size * 0.15 + cubeSize * 0.7}
          y1={size * 0.25}
          x2={size * 0.25 + cubeSize * 0.7}
          y2={size * 0.15}
          stroke="white"
          strokeWidth={strokeWidth}
        />

        {/* Bottom left */}
        <line
          x1={size * 0.15}
          y1={size * 0.25 + cubeSize * 0.7}
          x2={size * 0.25}
          y2={size * 0.15 + cubeSize * 0.7}
          stroke="white"
          strokeWidth={strokeWidth}
        />

        {/* Bottom right */}
        <line
          x1={size * 0.15 + cubeSize * 0.7}
          y1={size * 0.25 + cubeSize * 0.7}
          x2={size * 0.25 + cubeSize * 0.7}
          y2={size * 0.15 + cubeSize * 0.7}
          stroke="white"
          strokeWidth={strokeWidth}
        />

        {/* CTC text in center */}
        <text
          x={size * 0.5}
          y={size * 0.58}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="white"
          fontSize={textSize}
          fontFamily="'Inter', -apple-system, sans-serif"
          fontWeight="600"
          letterSpacing="0.05em"
        >
          CTC
        </text>
      </svg>
    </div>
  );
};

export default CTCCubeLogo;
