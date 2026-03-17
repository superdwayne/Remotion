import React from 'react';
import {
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { CTCTheme } from '../theme/ctc-theme';
import { MemberData } from './MemberCard';

interface MemberCubeProps {
  readonly member: MemberData;
  readonly delay?: number;
  readonly index: number;
  readonly totalMembers: number;
  readonly size?: number;
  readonly rotationSpeed?: number;
}

// Multi-member cube props - one cube with different members on each face
interface MultiMemberCubeProps {
  readonly members: MemberData[];
  readonly delay?: number;
  readonly size?: number;
  readonly rotationSpeed?: number;
  readonly showCurrentName?: boolean;
}

// Generate a consistent color based on name
const getColorFromName = (name: string): string => {
  const colors = [
    CTCTheme.colors.accent,
    CTCTheme.colors.accentLight,
    CTCTheme.colors.accentDark,
    '#f472b6', // pink
    '#a78bfa', // violet
    '#60a5fa', // blue
    '#34d399', // emerald
    '#fbbf24', // amber
  ];
  
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  return colors[Math.abs(hash) % colors.length];
};

// Face component for the cube with member info
const CubeFaceWithMember: React.FC<{
  member: MemberData;
  transform: string;
  size: number;
  borderWidth: number;
}> = ({ member, transform, size, borderWidth }) => {
  const color = getColorFromName(member.name);
  
  return (
    <div
      style={{
        position: 'absolute',
        width: size,
        height: size,
        backfaceVisibility: 'hidden',
        transform,
        overflow: 'hidden',
        border: `${borderWidth}px solid ${color}`,
        boxSizing: 'border-box',
        boxShadow: `inset 0 0 ${size / 4}px rgba(0,0,0,0.3)`,
        background: CTCTheme.colors.backgroundDark,
      }}
    >
      <Img
        src={member.imageUrl}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />
      {/* Subtle overlay for depth effect */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(135deg, transparent 30%, ${color}20 100%)`,
        }}
      />
      {/* Member name overlay at bottom */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: `${size * 0.04}px ${size * 0.06}px`,
          background: `linear-gradient(transparent, rgba(0,0,0,0.8))`,
          fontFamily: CTCTheme.typography.fontMono,
          fontSize: Math.max(10, size * 0.08),
          color: CTCTheme.colors.textPrimary,
          textAlign: 'center',
          letterSpacing: CTCTheme.typography.letterSpacing.wide,
          textTransform: 'uppercase',
        }}
      >
        {member.name}
      </div>
    </div>
  );
};

// Single cube showing multiple members - one per face
export const MultiMemberCube: React.FC<MultiMemberCubeProps> = ({
  members,
  delay = 0,
  size = 300,
  rotationSpeed = 0.4,
  showCurrentName = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const delayedFrame = Math.max(0, frame - delay);

  const entrance = spring({
    frame: delayedFrame,
    fps,
    config: { damping: 60, mass: 0.8 },
  });

  const scale = interpolate(entrance, [0, 1], [0.5, 1]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);

  // Continuous rotation - slower for viewing each face
  const rotateX = (frame * rotationSpeed * 0.3) % 360;
  const rotateY = (frame * rotationSpeed) % 360;

  // Subtle floating effect
  const floatY = Math.sin(frame * 0.02) * 5;

  const halfSize = size / 2;
  const borderWidth = Math.max(3, size / 50);

  // Get 6 members for the 6 faces (cycle if less than 6)
  const getFaceMember = (faceIndex: number): MemberData => {
    return members[faceIndex % members.length];
  };

  // Determine which face is currently most visible based on rotation
  const getCurrentVisibleMember = (): MemberData => {
    // Normalize rotation to 0-360
    const normalizedY = ((rotateY % 360) + 360) % 360;
    const normalizedX = ((rotateX % 360) + 360) % 360;
    
    // Determine primary visible face based on Y rotation
    let faceIndex: number;
    if (normalizedY >= 315 || normalizedY < 45) {
      faceIndex = 0; // Front
    } else if (normalizedY >= 45 && normalizedY < 135) {
      faceIndex = 2; // Right
    } else if (normalizedY >= 135 && normalizedY < 225) {
      faceIndex = 1; // Back
    } else {
      faceIndex = 3; // Left
    }
    
    // Check if top or bottom is more visible
    if (normalizedX >= 45 && normalizedX < 135) {
      faceIndex = 4; // Top
    } else if (normalizedX >= 225 && normalizedX < 315) {
      faceIndex = 5; // Bottom
    }
    
    return getFaceMember(faceIndex);
  };

  const currentMember = getCurrentVisibleMember();

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 24,
        transform: `translateY(${floatY}px) scale(${scale})`,
        opacity,
      }}
    >
      {/* 3D Cube Container */}
      <div
        style={{
          width: size,
          height: size,
          position: 'relative',
          perspective: size * 3,
          perspectiveOrigin: 'center center',
        }}
      >
        {/* Cube */}
        <div
          style={{
            width: size,
            height: size,
            position: 'relative',
            transformStyle: 'preserve-3d',
            transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          }}
        >
          {/* Front face - Member 0 */}
          <CubeFaceWithMember
            member={getFaceMember(0)}
            transform={`translateZ(${halfSize}px)`}
            size={size}
            borderWidth={borderWidth}
          />
          
          {/* Back face - Member 1 */}
          <CubeFaceWithMember
            member={getFaceMember(1)}
            transform={`translateZ(-${halfSize}px) rotateY(180deg)`}
            size={size}
            borderWidth={borderWidth}
          />
          
          {/* Right face - Member 2 */}
          <CubeFaceWithMember
            member={getFaceMember(2)}
            transform={`translateX(${halfSize}px) rotateY(90deg)`}
            size={size}
            borderWidth={borderWidth}
          />
          
          {/* Left face - Member 3 */}
          <CubeFaceWithMember
            member={getFaceMember(3)}
            transform={`translateX(-${halfSize}px) rotateY(-90deg)`}
            size={size}
            borderWidth={borderWidth}
          />
          
          {/* Top face - Member 4 */}
          <CubeFaceWithMember
            member={getFaceMember(4)}
            transform={`translateY(-${halfSize}px) rotateX(90deg)`}
            size={size}
            borderWidth={borderWidth}
          />
          
          {/* Bottom face - Member 5 */}
          <CubeFaceWithMember
            member={getFaceMember(5)}
            transform={`translateY(${halfSize}px) rotateX(-90deg)`}
            size={size}
            borderWidth={borderWidth}
          />
        </div>

        {/* Glow effect below cube */}
        <div
          style={{
            position: 'absolute',
            bottom: -20,
            left: '50%',
            transform: 'translateX(-50%)',
            width: size * 0.8,
            height: 20,
            background: `radial-gradient(ellipse, ${CTCTheme.colors.accent}40 0%, transparent 70%)`,
            filter: 'blur(10px)',
          }}
        />
      </div>

      {/* Current member indicator */}
      {showCurrentName && (
        <div
          style={{
            fontFamily: CTCTheme.typography.fontMono,
            fontSize: 14,
            color: CTCTheme.colors.textMuted,
            letterSpacing: CTCTheme.typography.letterSpacing.ultraWide,
            textTransform: 'uppercase',
            textAlign: 'center',
          }}
        >
          {members.length} Creative Technologists
        </div>
      )}
    </div>
  );
};

// Face component for single member cube
const CubeFace: React.FC<{
  imageUrl: string;
  transform: string;
  size: number;
  color: string;
  borderWidth: number;
}> = ({ imageUrl, transform, size, color, borderWidth }) => (
  <div
    style={{
      position: 'absolute',
      width: size,
      height: size,
      backfaceVisibility: 'hidden',
      transform,
      overflow: 'hidden',
      border: `${borderWidth}px solid ${color}`,
      boxSizing: 'border-box',
      boxShadow: `inset 0 0 ${size / 4}px rgba(0,0,0,0.3)`,
    }}
  >
    <Img
      src={imageUrl}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
      }}
    />
    {/* Subtle overlay for depth effect */}
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: `linear-gradient(135deg, transparent 30%, ${color}20 100%)`,
      }}
    />
  </div>
);

export const MemberCube: React.FC<MemberCubeProps> = ({
  member,
  delay = 0,
  index,
  totalMembers,
  size = 90,
  rotationSpeed = 0.8,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const delayedFrame = Math.max(0, frame - delay);

  const entrance = spring({
    frame: delayedFrame,
    fps,
    config: { damping: 80, mass: 0.8 },
  });

  const scale = interpolate(entrance, [0, 1], [0.7, 1]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const translateY = interpolate(entrance, [0, 1], [30, 0]);

  const color = getColorFromName(member.name);

  // Continuous rotation based on frame
  // Each member gets a slightly different rotation offset based on index
  const rotationOffset = (index / totalMembers) * 360;
  const rotateX = (frame * rotationSpeed * 0.5 + rotationOffset) % 360;
  const rotateY = (frame * rotationSpeed + index * 30) % 360;

  // Subtle floating effect
  const floatY = Math.sin((frame + index * 15) * 0.03) * 3;
  const floatX = Math.cos((frame + index * 20) * 0.02) * 2;

  const halfSize = size / 2;
  const borderWidth = Math.max(2, size / 30);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        transform: `translateY(${translateY + floatY}px) translateX(${floatX}px) scale(${scale})`,
        opacity,
      }}
    >
      {/* 3D Cube Container */}
      <div
        style={{
          width: size,
          height: size,
          position: 'relative',
          perspective: size * 3,
          perspectiveOrigin: 'center center',
        }}
      >
        {/* Cube */}
        <div
          style={{
            width: size,
            height: size,
            position: 'relative',
            transformStyle: 'preserve-3d',
            transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          }}
        >
          {/* Front face */}
          <CubeFace
            imageUrl={member.imageUrl}
            transform={`translateZ(${halfSize}px)`}
            size={size}
            color={color}
            borderWidth={borderWidth}
          />
          
          {/* Back face */}
          <CubeFace
            imageUrl={member.imageUrl}
            transform={`translateZ(-${halfSize}px) rotateY(180deg)`}
            size={size}
            color={color}
            borderWidth={borderWidth}
          />
          
          {/* Right face */}
          <CubeFace
            imageUrl={member.imageUrl}
            transform={`translateX(${halfSize}px) rotateY(90deg)`}
            size={size}
            color={color}
            borderWidth={borderWidth}
          />
          
          {/* Left face */}
          <CubeFace
            imageUrl={member.imageUrl}
            transform={`translateX(-${halfSize}px) rotateY(-90deg)`}
            size={size}
            color={color}
            borderWidth={borderWidth}
          />
          
          {/* Top face */}
          <CubeFace
            imageUrl={member.imageUrl}
            transform={`translateY(-${halfSize}px) rotateX(90deg)`}
            size={size}
            color={color}
            borderWidth={borderWidth}
          />
          
          {/* Bottom face */}
          <CubeFace
            imageUrl={member.imageUrl}
            transform={`translateY(${halfSize}px) rotateX(-90deg)`}
            size={size}
            color={color}
            borderWidth={borderWidth}
          />
        </div>

        {/* Glow effect below cube */}
        <div
          style={{
            position: 'absolute',
            bottom: -10,
            left: '50%',
            transform: 'translateX(-50%)',
            width: size * 0.6,
            height: 8,
            background: `radial-gradient(ellipse, ${color}50 0%, transparent 70%)`,
            filter: 'blur(4px)',
          }}
        />
      </div>

      {/* Name */}
      <div
        style={{
          fontFamily: CTCTheme.typography.fontMono,
          fontSize: Math.max(9, size / 10),
          color: CTCTheme.colors.textSecondary,
          letterSpacing: CTCTheme.typography.letterSpacing.wide,
          textTransform: 'uppercase',
          textAlign: 'center',
          maxWidth: size * 1.8,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          marginTop: 4,
        }}
      >
        {member.name}
      </div>
    </div>
  );
};

// Featured member cube with larger display and slower rotation
export const FeaturedMemberCube: React.FC<{
  readonly member: MemberData;
  readonly delay?: number;
}> = ({ member, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const delayedFrame = Math.max(0, frame - delay);

  const entrance = spring({
    frame: delayedFrame,
    fps,
    config: { damping: 60, mass: 0.6 },
  });

  const scale = interpolate(entrance, [0, 1], [0.5, 1]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const color = getColorFromName(member.name);

  const size = 180;
  const halfSize = size / 2;

  // Slower, more dramatic rotation
  const rotateX = (frame * 0.3) % 360;
  const rotateY = (frame * 0.5) % 360;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 24,
        transform: `scale(${scale})`,
        opacity,
      }}
    >
      {/* Large 3D Cube */}
      <div
        style={{
          width: size,
          height: size,
          position: 'relative',
          perspective: size * 4,
          perspectiveOrigin: 'center center',
        }}
      >
        <div
          style={{
            width: size,
            height: size,
            position: 'relative',
            transformStyle: 'preserve-3d',
            transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          }}
        >
          {/* All 6 faces */}
          <CubeFace
            imageUrl={member.imageUrl}
            transform={`translateZ(${halfSize}px)`}
            size={size}
            color={color}
            borderWidth={4}
          />
          <CubeFace
            imageUrl={member.imageUrl}
            transform={`translateZ(-${halfSize}px) rotateY(180deg)`}
            size={size}
            color={color}
            borderWidth={4}
          />
          <CubeFace
            imageUrl={member.imageUrl}
            transform={`translateX(${halfSize}px) rotateY(90deg)`}
            size={size}
            color={color}
            borderWidth={4}
          />
          <CubeFace
            imageUrl={member.imageUrl}
            transform={`translateX(-${halfSize}px) rotateY(-90deg)`}
            size={size}
            color={color}
            borderWidth={4}
          />
          <CubeFace
            imageUrl={member.imageUrl}
            transform={`translateY(-${halfSize}px) rotateX(90deg)`}
            size={size}
            color={color}
            borderWidth={4}
          />
          <CubeFace
            imageUrl={member.imageUrl}
            transform={`translateY(${halfSize}px) rotateX(-90deg)`}
            size={size}
            color={color}
            borderWidth={4}
          />
        </div>

        {/* Enhanced glow effect */}
        <div
          style={{
            position: 'absolute',
            bottom: -20,
            left: '50%',
            transform: 'translateX(-50%)',
            width: size * 0.8,
            height: 20,
            background: `radial-gradient(ellipse, ${color}60 0%, transparent 70%)`,
            filter: 'blur(8px)',
          }}
        />
      </div>

      {/* Name with accent styling */}
      <div
        style={{
          fontFamily: CTCTheme.typography.fontDisplay,
          fontSize: 32,
          color: CTCTheme.colors.textPrimary,
          textAlign: 'center',
          textShadow: `0 0 20px ${color}50`,
        }}
      >
        {member.name}
      </div>

      {/* Role/title */}
      <div
        style={{
          fontFamily: CTCTheme.typography.fontMono,
          fontSize: 12,
          color: color,
          letterSpacing: CTCTheme.typography.letterSpacing.ultraWide,
          textTransform: 'uppercase',
        }}
      >
        Creative Technologist
      </div>
    </div>
  );
};

// Grid layout for displaying multiple member cubes
interface MemberCubeGridProps {
  readonly members: MemberData[];
  readonly startDelay?: number;
  readonly staggerDelay?: number;
  readonly cubeSize?: number;
  readonly columns?: number;
}

export const MemberCubeGrid: React.FC<MemberCubeGridProps> = ({
  members,
  startDelay = 0,
  staggerDelay = 3,
  cubeSize = 70,
  columns = 6,
}) => {
  const gap = cubeSize * 0.4;
  
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gap,
        justifyItems: 'center',
        alignItems: 'start',
      }}
    >
      {members.map((member, index) => (
        <MemberCube
          key={member.name}
          member={member}
          delay={startDelay + index * staggerDelay}
          index={index}
          totalMembers={members.length}
          size={cubeSize}
        />
      ))}
    </div>
  );
};
