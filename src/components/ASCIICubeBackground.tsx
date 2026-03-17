import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { CTCTheme } from '../theme/ctc-theme';

interface ASCIICubeBackgroundProps {
  readonly animated?: boolean;
  readonly rotationSpeed?: number;
}

// ASCII characters for different intensities (from dark to light)
const ASCII_CHARS = ' .:-=+*#%@';

// Generate a rotating 3D cube and render it as ASCII art
const generate3DCube = (
  frame: number,
  width: number,
  height: number,
  rotationSpeed: number
): string[] => {
  // Cube vertices
  const cubeSize = 1;
  const vertices = [
    [-cubeSize, -cubeSize, -cubeSize],
    [cubeSize, -cubeSize, -cubeSize],
    [cubeSize, cubeSize, -cubeSize],
    [-cubeSize, cubeSize, -cubeSize],
    [-cubeSize, -cubeSize, cubeSize],
    [cubeSize, -cubeSize, cubeSize],
    [cubeSize, cubeSize, cubeSize],
    [-cubeSize, cubeSize, cubeSize],
  ];

  // Cube edges (pairs of vertex indices)
  const edges = [
    [0, 1], [1, 2], [2, 3], [3, 0], // Front face
    [4, 5], [5, 6], [6, 7], [7, 4], // Back face
    [0, 4], [1, 5], [2, 6], [3, 7], // Connecting edges
  ];

  // Rotation angles
  const angleX = frame * rotationSpeed * 0.02;
  const angleY = frame * rotationSpeed * 0.03;
  const angleZ = frame * rotationSpeed * 0.015;

  // Rotation matrices
  const rotateX = (point: number[], angle: number): number[] => {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return [
      point[0],
      point[1] * cos - point[2] * sin,
      point[1] * sin + point[2] * cos,
    ];
  };

  const rotateY = (point: number[], angle: number): number[] => {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return [
      point[0] * cos + point[2] * sin,
      point[1],
      -point[0] * sin + point[2] * cos,
    ];
  };

  const rotateZ = (point: number[], angle: number): number[] => {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return [
      point[0] * cos - point[1] * sin,
      point[0] * sin + point[1] * cos,
      point[2],
    ];
  };

  // Apply rotations to all vertices
  const rotatedVertices = vertices.map((v) => {
    let point = [...v];
    point = rotateX(point, angleX);
    point = rotateY(point, angleY);
    point = rotateZ(point, angleZ);
    return point;
  });

  // Project to 2D (simple perspective projection)
  const project = (point: number[]): [number, number] => {
    const distance = 5;
    const z = point[2] + distance;
    const scale = distance / z;
    return [point[0] * scale, point[1] * scale];
  };

  const projectedVertices = rotatedVertices.map(project);

  // Create ASCII canvas - larger size for more impact
  const charWidth = 100;
  const charHeight = 50;
  const canvas: string[][] = Array.from({ length: charHeight }, () =>
    Array(charWidth).fill(' ')
  );

  // Draw edges using Bresenham's line algorithm
  const drawLine = (
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    char: string
  ) => {
    const dx = Math.abs(x1 - x0);
    const dy = Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1;
    const sy = y0 < y1 ? 1 : -1;
    let err = dx - dy;

    let x = x0;
    let y = y0;

    while (true) {
      if (x >= 0 && x < charWidth && y >= 0 && y < charHeight) {
        canvas[y][x] = char;
      }

      if (x === x1 && y === y1) break;
      const e2 = 2 * err;
      if (e2 > -dy) {
        err -= dy;
        x += sx;
      }
      if (e2 < dx) {
        err += dx;
        y += sy;
      }
    }
  };

  // Scale and center the projection
  const scale = charHeight / 3;
  const centerX = charWidth / 2;
  const centerY = charHeight / 2;

  // Draw all edges with depth-based character intensity
  edges.forEach(([i, j]) => {
    const [x0, y0] = projectedVertices[i];
    const [x1, y1] = projectedVertices[j];

    // Calculate average depth for character selection
    const avgDepth = (rotatedVertices[i][2] + rotatedVertices[j][2]) / 2;
    const charIndex = Math.floor(
      interpolate(avgDepth, [-2, 2], [ASCII_CHARS.length - 1, 2])
    );
    const char = ASCII_CHARS[Math.max(0, Math.min(charIndex, ASCII_CHARS.length - 1))];

    drawLine(
      Math.round(x0 * scale + centerX),
      Math.round(y0 * scale + centerY),
      Math.round(x1 * scale + centerX),
      Math.round(y1 * scale + centerY),
      char
    );
  });

  // Draw vertices as brighter points
  projectedVertices.forEach((point, i) => {
    const x = Math.round(point[0] * scale + centerX);
    const y = Math.round(point[1] * scale + centerY);
    if (x >= 0 && x < charWidth && y >= 0 && y < charHeight) {
      const depth = rotatedVertices[i][2];
      const charIndex = Math.floor(
        interpolate(depth, [-2, 2], [ASCII_CHARS.length - 1, 5])
      );
      canvas[y][x] = ASCII_CHARS[Math.max(5, Math.min(charIndex, ASCII_CHARS.length - 1))];
    }
  });

  return canvas.map((row) => row.join(''));
};

export const ASCIICubeBackground: React.FC<ASCIICubeBackgroundProps> = ({
  animated = true,
  rotationSpeed = 1,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const asciiLines = generate3DCube(
    animated ? frame : 0,
    width,
    height,
    rotationSpeed
  );

  // Subtle glow pulse
  const glowPulse = interpolate(
    Math.sin(frame * 0.03),
    [-1, 1],
    [0.4, 0.8]
  );

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: CTCTheme.colors.background,
        overflow: 'hidden',
      }}
    >
      {/* Subtle gradient overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            radial-gradient(
              ellipse at 50% 50%,
              ${CTCTheme.colors.backgroundLight}40 0%,
              transparent 70%
            )
          `,
        }}
      />

      {/* ASCII Art Container */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: CTCTheme.typography.fontMono,
          fontSize: 14,
          lineHeight: 1.0,
          color: CTCTheme.colors.textPrimary,
          opacity: glowPulse,
          textShadow: `0 0 8px ${CTCTheme.colors.textPrimary}30`,
          whiteSpace: 'pre',
          letterSpacing: '0.1em',
        }}
      >
        {asciiLines.map((line, index) => (
          <div key={index}>{line}</div>
        ))}
      </div>

      {/* Vignette */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `radial-gradient(ellipse at center, transparent 20%, ${CTCTheme.colors.backgroundDark}90 100%)`,
          pointerEvents: 'none',
        }}
      />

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
};
