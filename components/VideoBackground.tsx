'use client';

import { useState, useEffect } from 'react';

interface VideoBackgroundProps {
  videoSrc?: string;
  fallbackEnabled?: boolean;
}

export default function VideoBackground({
  videoSrc = '/background-video.mp4',
  fallbackEnabled = true
}: VideoBackgroundProps) {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);

  return (
    <div className="hero-background">
      {/* Video Background */}
      {videoSrc && (
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-[1]"
          onLoadedData={() => {
            console.log('Video loaded successfully:', videoSrc);
            setVideoLoaded(true);
          }}
          onCanPlay={() => {
            setVideoLoaded(true);
          }}
          onError={(e) => {
            console.error('Video failed to load:', videoSrc);
            setVideoError(true);
          }}
        >
          <source src={videoSrc} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      )}

      {/* Fallback Animated Background - show until video loads or if video fails */}
      {fallbackEnabled && (
        <div className={`absolute inset-0 z-0 transition-opacity duration-500 ${videoLoaded && !videoError ? 'opacity-0' : 'opacity-100'}`}>
          <div className="absolute inset-0 bg-molten-gold animate-molten-flow" style={{ backgroundSize: '200% 200%' }} />
          <div className="heat-glow animate-heat-pulse" />
        </div>
      )}

      {/* Dark Overlay */}
      <div className="dark-overlay z-[2]" />
    </div>
  );
}
