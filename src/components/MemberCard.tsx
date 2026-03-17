import React from 'react';
import {
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { CTCTheme } from '../theme/ctc-theme';

// Member data with actual images from the website
export interface MemberData {
  name: string;
  imageUrl: string;
}

// All CTC members with their actual images from creativetechnologists.nl
export const CTC_MEMBERS_DATA: MemberData[] = [
  { name: 'Dwayne', imageUrl: 'https://cdn.leonardo.ai/users/0bf3594c-4370-4dd3-bfe3-6ab88b8bee22/generations/1f0cc5d6-ffad-6620-98ef-eaff95ce3d9d/gemini-image-2_Transform_the_person_from_the_attached_photo_into_a_smooth_stylized_3D_cartoon_c-0.jpg' },
  { name: 'Adina', imageUrl: 'https://cdn.leonardo.ai/users/0bf3594c-4370-4dd3-bfe3-6ab88b8bee22/generations/1f0d0844-6761-6690-972f-7328f1f796b2/gemini-image-2_Transform_the_person_from_the_attached_photo_into_a_smooth_stylized_3D_cartoon_c-0.jpg' },
  { name: 'Deniz', imageUrl: 'https://cdn.leonardo.ai/users/0bf3594c-4370-4dd3-bfe3-6ab88b8bee22/generations/1f0d0842-6982-6110-a569-25e91729e045/gemini-image-2_Transform_the_person_from_the_attached_photo_into_a_smooth_stylized_3D_cartoon_c-0.jpg' },
  { name: 'Florido', imageUrl: 'https://cdn.leonardo.ai/users/0bf3594c-4370-4dd3-bfe3-6ab88b8bee22/generations/1f0d0851-85de-65c0-b989-86760e8ff604/gemini-image-2_Transform_the_person_from_the_attached_photo_into_a_smooth_stylized_3D_cartoon_c-0.jpg' },
  { name: 'Karoline', imageUrl: 'https://cdn.leonardo.ai/users/0bf3594c-4370-4dd3-bfe3-6ab88b8bee22/generations/1f0cc5f0-c164-61b0-b158-fd3192a0b178/gemini-image-2_Transform_the_person_from_the_attached_photo_into_a_smooth_stylized_3D_cartoon_c-0.jpg' },
  { name: 'Pax', imageUrl: 'https://cdn.leonardo.ai/users/0bf3594c-4370-4dd3-bfe3-6ab88b8bee22/generations/1f0cc978-88a5-6320-924a-e78626bf0fa7/gemini-image-2_Transform_the_person_from_the_attached_photo_into_a_smooth_stylized_3D_cartoon_c-0.jpg' },
  { name: 'Joshua', imageUrl: 'https://cdn.leonardo.ai/users/0bf3594c-4370-4dd3-bfe3-6ab88b8bee22/generations/1f0d0846-659b-6160-a7f3-9ebe7914d494/gemini-image-2_Transform_the_person_from_the_attached_photo_into_a_smooth_stylized_3D_cartoon_c-0.jpg' },
  { name: 'Jennifer', imageUrl: 'https://cdn.leonardo.ai/users/0bf3594c-4370-4dd3-bfe3-6ab88b8bee22/generations/1f0d0847-3695-69f0-bc11-ee26cb3ec314/gemini-image-2_Transform_the_person_from_the_attached_photo_into_a_smooth_stylized_3D_cartoon_c-0.jpg' },
  { name: 'Koen', imageUrl: 'https://cdn.leonardo.ai/users/0bf3594c-4370-4dd3-bfe3-6ab88b8bee22/generations/1f0d084a-6fb8-6f90-b541-ce33d6476d8f/gemini-image-2_Transform_the_person_from_the_attached_photo_into_a_smooth_stylized_3D_cartoon_c-0.jpg' },
  { name: 'John', imageUrl: 'https://cdn.leonardo.ai/users/0bf3594c-4370-4dd3-bfe3-6ab88b8bee22/generations/1f0d0861-a190-6dd0-9325-6f2380bd7a6b/gemini-image-2_Transform_the_person_from_the_attached_photo_into_a_smooth_stylized_3D_cartoon_c-0.jpg' },
  { name: 'Martin', imageUrl: 'https://cdn.leonardo.ai/users/0bf3594c-4370-4dd3-bfe3-6ab88b8bee22/generations/1f0d0862-1d8b-6250-917a-d52f548bd1d6/gemini-image-2_Transform_the_person_from_the_attached_photo_into_a_smooth_stylized_3D_cartoon_c-0.jpg' },
  { name: 'Rui', imageUrl: 'https://cdn.leonardo.ai/users/0bf3594c-4370-4dd3-bfe3-6ab88b8bee22/generations/1f0d0862-7e80-6ec0-b1e7-fc362c7ab00a/gemini-image-2_Transform_the_person_from_the_attached_photo_into_a_smooth_stylized_3D_cartoon_c-0.jpg' },
  { name: 'Olivia', imageUrl: 'https://cdn.leonardo.ai/users/0bf3594c-4370-4dd3-bfe3-6ab88b8bee22/generations/1f0d0863-5e28-6c80-95e4-c59212235f6b/gemini-image-2_Transform_the_person_from_the_attached_photo_into_a_smooth_stylized_3D_cartoon_c-0.jpg' },
  { name: 'Edwin', imageUrl: 'https://cdn.leonardo.ai/users/0bf3594c-4370-4dd3-bfe3-6ab88b8bee22/generations/1f0d0868-b294-6c60-945a-f3b9e8457fbc/gemini-image-2_Transform_the_person_from_the_attached_photo_into_a_smooth_stylized_3D_cartoon_c-0.jpg' },
  { name: 'Rohit', imageUrl: 'https://cdn.leonardo.ai/users/0bf3594c-4370-4dd3-bfe3-6ab88b8bee22/generations/1f0d0869-165d-6350-9de3-5837c81f848c/gemini-image-2_Transform_the_person_from_the_attached_photo_into_a_smooth_stylized_3D_cartoon_c-0.jpg' },
  { name: 'Scy', imageUrl: 'https://cdn.leonardo.ai/users/0bf3594c-4370-4dd3-bfe3-6ab88b8bee22/generations/1f0d0869-8b32-6e00-8f79-79dffa4149bd/gemini-image-2_Transform_the_person_from_the_attached_photo_into_a_smooth_stylized_3D_cartoon_c-0.jpg' },
  { name: 'Tom', imageUrl: 'https://cdn.leonardo.ai/users/0bf3594c-4370-4dd3-bfe3-6ab88b8bee22/generations/1f0d8f40-f643-6290-a707-37753de6301e/gemini-image-2_a_stunning_illustration_of_Transform_the_person_from_the_attached_photo_into_a_s-0.jpg' },
  { name: 'Fernando', imageUrl: 'https://cdn.leonardo.ai/users/0bf3594c-4370-4dd3-bfe3-6ab88b8bee22/generations/1f0d0873-b3b2-66a0-a4e8-554462dbf234/gemini-image-2_Transform_the_person_from_the_attached_photo_into_a_smooth_stylized_3D_cartoon_c-0.jpg' },
  { name: 'Christos', imageUrl: 'https://cdn.leonardo.ai/users/0bf3594c-4370-4dd3-bfe3-6ab88b8bee22/generations/1f0d0874-2828-6de0-8cf9-86dd7b3665ce/gemini-image-2_Transform_the_person_from_the_attached_photo_into_a_smooth_stylized_3D_cartoon_c-0.jpg' },
  { name: 'Erin', imageUrl: 'https://cdn.leonardo.ai/users/0bf3594c-4370-4dd3-bfe3-6ab88b8bee22/generations/1f0d4312-5225-6b60-893a-23e509e0935d/gemini-image-2_Transform_the_person_from_the_attached_photo_into_a_smooth_stylized_3D_cartoon_c-0.jpg' },
  { name: 'Robin Hunter', imageUrl: 'https://cdn.leonardo.ai/users/0bf3594c-4370-4dd3-bfe3-6ab88b8bee22/generations/1f0d5cb6-3452-6a80-9d3a-27ff6b84bf07/gemini-image-2_A_cinematic_portrait_photograph_of_Transform_the_person_from_the_attached_photo_-0.jpg' },
  { name: 'Job', imageUrl: 'https://cdn.leonardo.ai/users/0bf3594c-4370-4dd3-bfe3-6ab88b8bee22/generations/1f0d8d86-69da-6b70-a7de-33cbf308cd24/gemini-image-2_a_stunning_illustration_of_Transform_the_person_from_the_attached_photo_into_a_s-0.jpg' },
];

interface MemberCardProps {
  readonly member: MemberData;
  readonly delay?: number;
  readonly index: number;
  readonly totalMembers: number;
  readonly variant?: 'small' | 'medium' | 'large' | 'featured';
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

export const MemberCard: React.FC<MemberCardProps> = ({
  member,
  delay = 0,
  index,
  totalMembers,
  variant = 'medium',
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

  // Size based on variant
  const sizes = {
    small: { avatar: 60, fontSize: 10, nameSize: 9, borderWidth: 2 },
    medium: { avatar: 90, fontSize: 14, nameSize: 11, borderWidth: 3 },
    large: { avatar: 140, fontSize: 20, nameSize: 14, borderWidth: 4 },
    featured: { avatar: 200, fontSize: 28, nameSize: 20, borderWidth: 5 },
  };

  const size = sizes[variant];

  // Subtle hover/pulse effect
  const pulse = interpolate(
    Math.sin((frame + index * 10) * 0.05),
    [-1, 1],
    [0.97, 1.03]
  );

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: variant === 'featured' ? 16 : 8,
        transform: `translateY(${translateY}px) scale(${scale * pulse})`,
        opacity,
      }}
    >
      {/* Avatar with actual image */}
      <div
        style={{
          width: size.avatar,
          height: size.avatar,
          borderRadius: '50%',
          border: `${size.borderWidth}px solid ${color}`,
          overflow: 'hidden',
          boxShadow: `0 0 ${size.avatar / 3}px ${color}50, 0 4px 20px rgba(0,0,0,0.5)`,
          background: `linear-gradient(135deg, ${color}40, ${color}20)`,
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
      </div>

      {/* Name */}
      <div
        style={{
          fontFamily: CTCTheme.typography.fontMono,
          fontSize: size.nameSize,
          color: CTCTheme.colors.textSecondary,
          letterSpacing: CTCTheme.typography.letterSpacing.wide,
          textTransform: 'uppercase',
          textAlign: 'center',
          maxWidth: size.avatar * 1.8,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
      >
        {member.name}
      </div>
    </div>
  );
};

// Featured member card with larger display
export const FeaturedMemberCard: React.FC<{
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
      {/* Large avatar */}
      <div
        style={{
          width: 220,
          height: 220,
          borderRadius: '50%',
          border: `5px solid ${color}`,
          overflow: 'hidden',
          boxShadow: `
            0 0 60px ${color}60,
            0 0 120px ${color}30,
            0 8px 32px rgba(0,0,0,0.6)
          `,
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

      {/* Role/title placeholder */}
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

// Grid layout for displaying multiple members
interface MemberGridProps {
  readonly members: MemberData[];
  readonly startDelay?: number;
  readonly staggerDelay?: number;
  readonly variant?: 'small' | 'medium' | 'large';
  readonly columns?: number;
}

export const MemberGrid: React.FC<MemberGridProps> = ({
  members,
  startDelay = 0,
  staggerDelay = 3,
  variant = 'medium',
  columns = 6,
}) => {
  const gap = variant === 'small' ? 16 : variant === 'medium' ? 24 : 36;
  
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
        <MemberCard
          key={member.name}
          member={member}
          delay={startDelay + index * staggerDelay}
          index={index}
          totalMembers={members.length}
          variant={variant}
        />
      ))}
    </div>
  );
};

// Legacy export for backward compatibility
export const MemberCardLegacy: React.FC<{
  readonly name: string;
  readonly delay?: number;
  readonly index: number;
  readonly totalMembers: number;
  readonly variant?: 'small' | 'medium' | 'large';
}> = ({ name, delay, index, totalMembers, variant }) => {
  const member = CTC_MEMBERS_DATA.find(m => m.name === name) || {
    name,
    imageUrl: '',
  };
  
  return (
    <MemberCard
      member={member}
      delay={delay}
      index={index}
      totalMembers={totalMembers}
      variant={variant}
    />
  );
};
