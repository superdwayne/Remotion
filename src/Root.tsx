import { Composition, staticFile } from 'remotion';
import { Scene, myCompSchema } from './Scene';
import { CTCScene, CTCIntro, ctcCompSchema } from './CTCScene';
import { CTCMembersVideo, CTCMembersShort, ctcMembersSchema } from './CTCMembersVideo';
import { CTCManifesto, CTCManifestoShort, ctcManifestoSchema } from './CTCManifesto';
import { CTCThankYou, CTCThankYouShort, CTCThankYouSquare, ctcThankYouSchema } from './CTCThankYou';
import { getMediaMetadata } from './helpers/get-media-metadata';

// Welcome to the Remotion Three Starter Kit!
// Now featuring Creative Technology Collective branding!

// Remotion Docs:
// https://remotion.dev/docs

// @remotion/three Docs:
// https://remotion.dev/docs/three

// React Three Fiber Docs:
// https://docs.pmnd.rs/react-three-fiber/getting-started/introduction

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Original Scene - unchanged */}
      <Composition
        id="Scene"
        component={Scene}
        fps={30}
        durationInFrames={300}
        width={1280}
        height={720}
        schema={myCompSchema}
        defaultProps={{
          deviceType: 'phone',
          phoneColor: 'rgba(110, 152, 191, 0.00)' as const,
          baseScale: 1,
          mediaMetadata: null,
          videoSrc: null,
        }}
        calculateMetadata={async ({ props }) => {
          const videoSrc =
            props.deviceType === 'phone'
              ? staticFile('phone.mp4')
              : staticFile('tablet.mp4');

          const mediaMetadata = await getMediaMetadata(videoSrc);

          return {
            props: {
              ...props,
              mediaMetadata,
              videoSrc,
            },
          };
        }}
      />

      {/* CTC Branded Scene - 3D Phone with overlay branding */}
      <Composition
        id="CTCShowcase"
        component={CTCScene}
        fps={30}
        durationInFrames={300}
        width={1920}
        height={1080}
        schema={ctcCompSchema}
        defaultProps={{
          deviceType: 'phone',
          phoneColor: '#1a1a1a' as const,
          baseScale: 1,
          mediaMetadata: null,
          videoSrc: null,
          tagline: 'Your extended innovation team',
          subtitle: 'Creative • Technology • Collective',
          backgroundVariant: 'gradient' as const,
          overlayPosition: 'bottom-left' as const,
        }}
        calculateMetadata={async ({ props }) => {
          const videoSrc =
            props.deviceType === 'phone'
              ? staticFile('phone.mp4')
              : staticFile('tablet.mp4');

          const mediaMetadata = await getMediaMetadata(videoSrc);

          return {
            props: {
              ...props,
              mediaMetadata,
              videoSrc,
            },
          };
        }}
      />

      {/* CTC Intro Animation - Full branding reveal */}
      <Composition
        id="CTCIntro"
        component={CTCIntro}
        fps={30}
        durationInFrames={180}
        width={1920}
        height={1080}
      />

      {/* CTC Phone Showcase - Tablet variant */}
      <Composition
        id="CTCTablet"
        component={CTCScene}
        fps={30}
        durationInFrames={300}
        width={1920}
        height={1080}
        schema={ctcCompSchema}
        defaultProps={{
          deviceType: 'tablet',
          phoneColor: '#0a0a0a' as const,
          baseScale: 0.8,
          mediaMetadata: null,
          videoSrc: null,
          tagline: 'We build with emerging tech',
          subtitle: 'AR • AI • WebXR • 3D • Spatial Computing',
          backgroundVariant: 'grid' as const,
          overlayPosition: 'bottom-right' as const,
        }}
        calculateMetadata={async ({ props }) => {
          const videoSrc =
            props.deviceType === 'phone'
              ? staticFile('phone.mp4')
              : staticFile('tablet.mp4');

          const mediaMetadata = await getMediaMetadata(videoSrc);

          return {
            props: {
              ...props,
              mediaMetadata,
              videoSrc,
            },
          };
        }}
      />

      {/* CTC Particles Style */}
      <Composition
        id="CTCParticles"
        component={CTCScene}
        fps={30}
        durationInFrames={300}
        width={1920}
        height={1080}
        schema={ctcCompSchema}
        defaultProps={{
          deviceType: 'phone',
          phoneColor: '#2a2a2a' as const,
          baseScale: 1,
          mediaMetadata: null,
          videoSrc: null,
          tagline: 'Experiment. Prototype. Build.',
          subtitle: 'Amsterdam • London • 2026',
          backgroundVariant: 'particles' as const,
          overlayPosition: 'center' as const,
        }}
        calculateMetadata={async ({ props }) => {
          const videoSrc =
            props.deviceType === 'phone'
              ? staticFile('phone.mp4')
              : staticFile('tablet.mp4');

          const mediaMetadata = await getMediaMetadata(videoSrc);

          return {
            props: {
              ...props,
              mediaMetadata,
              videoSrc,
            },
          };
        }}
      />

      {/* ============================================
          CTC MEMBERS SOCIAL MEDIA VIDEOS
          ============================================ */}

      {/* Instagram Square (1:1) - Full member showcase */}
      <Composition
        id="CTCMembers-Instagram"
        component={CTCMembersVideo}
        fps={30}
        durationInFrames={450} // 15 seconds
        width={1080}
        height={1080}
        schema={ctcMembersSchema}
        defaultProps={{
          variant: 'instagram' as const,
        }}
      />

      {/* Instagram/TikTok Reels (9:16) - Vertical short form */}
      <Composition
        id="CTCMembers-Reels"
        component={CTCMembersVideo}
        fps={30}
        durationInFrames={450} // 15 seconds
        width={1080}
        height={1920}
        schema={ctcMembersSchema}
        defaultProps={{
          variant: 'tiktok' as const,
        }}
      />

      {/* LinkedIn (16:9) - Professional format */}
      <Composition
        id="CTCMembers-LinkedIn"
        component={CTCMembersVideo}
        fps={30}
        durationInFrames={600} // 20 seconds
        width={1920}
        height={1080}
        schema={ctcMembersSchema}
        defaultProps={{
          variant: 'linkedin' as const,
        }}
      />

      {/* YouTube Shorts (9:16) - Short form */}
      <Composition
        id="CTCMembers-Short"
        component={CTCMembersShort}
        fps={30}
        durationInFrames={450} // 15 seconds
        width={1080}
        height={1920}
      />

      {/* YouTube (16:9) - Full showcase */}
      <Composition
        id="CTCMembers-YouTube"
        component={CTCMembersVideo}
        fps={30}
        durationInFrames={900} // 30 seconds
        width={1920}
        height={1080}
        schema={ctcMembersSchema}
        defaultProps={{
          variant: 'youtube' as const,
        }}
      />

      {/* ============================================
          CTC MANIFESTO VIDEOS
          "To establish Creative Technology as a pioneering 
          discipline through partnerships, experimentation, 
          and demonstration—empowering practitioners to 
          shape what's next."
          ============================================ */}

      {/* Full Manifesto - 16:9 YouTube/Website Hero */}
      <Composition
        id="CTCManifesto"
        component={CTCManifesto}
        fps={30}
        durationInFrames={1405} // ~47 seconds (slower slides, removed closing scene)
        width={1920}
        height={1080}
        schema={ctcManifestoSchema}
        defaultProps={{
          variant: 'full' as const,
        }}
      />

      {/* Manifesto Short - Social Media (9:16) */}
      <Composition
        id="CTCManifesto-Short"
        component={CTCManifestoShort}
        fps={30}
        durationInFrames={980} // ~33 seconds (full mission flow)
        width={1080}
        height={1920}
      />

      {/* Manifesto Square - Instagram Feed (1:1) */}
      <Composition
        id="CTCManifesto-Square"
        component={CTCManifesto}
        fps={30}
        durationInFrames={1405} // ~47 seconds (slower slides, removed closing scene)
        width={1080}
        height={1080}
        schema={ctcManifestoSchema}
        defaultProps={{
          variant: 'social' as const,
        }}
      />

      {/* Manifesto LinkedIn - Professional (16:9) */}
      <Composition
        id="CTCManifesto-LinkedIn"
        component={CTCManifesto}
        fps={30}
        durationInFrames={1405} // ~47 seconds (slower slides, removed closing scene)
        width={1920}
        height={1080}
        schema={ctcManifestoSchema}
        defaultProps={{
          variant: 'full' as const,
        }}
      />

      {/* ============================================
          CTC THANK YOU VIDEOS
          Based on 1768917910445.jpeg branding style
          LED dot matrix members + ASCII art + "Thank you!!!"
          ============================================ */}

      {/* Thank You - Full Version (16:9) */}
      <Composition
        id="CTCThankYou"
        component={CTCThankYou}
        fps={30}
        durationInFrames={300} // 10 seconds
        width={1920}
        height={1080}
        schema={ctcThankYouSchema}
        defaultProps={{
          variant: 'full' as const,
          message: 'Thank you!!!',
        }}
      />

      {/* Thank You - Short Version (9:16 for Reels/TikTok) */}
      <Composition
        id="CTCThankYou-Short"
        component={CTCThankYouShort}
        fps={30}
        durationInFrames={270} // 9 seconds
        width={1080}
        height={1920}
      />

      {/* Thank You - Square (1:1 for Instagram Feed) */}
      <Composition
        id="CTCThankYou-Square"
        component={CTCThankYouSquare}
        fps={30}
        durationInFrames={300} // 10 seconds
        width={1080}
        height={1080}
      />

      {/* Thank You - LinkedIn (16:9) */}
      <Composition
        id="CTCThankYou-LinkedIn"
        component={CTCThankYou}
        fps={30}
        durationInFrames={300} // 10 seconds
        width={1920}
        height={1080}
        schema={ctcThankYouSchema}
        defaultProps={{
          variant: 'full' as const,
          message: 'Thank you!!!',
        }}
      />
    </>
  );
};
