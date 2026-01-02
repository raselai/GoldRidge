'use client';

import Navigation from './Navigation';
import VideoBackground from './VideoBackground';

export default function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden flex flex-col">
      {/* Background - Video with Fallback */}
      <VideoBackground
        videoSrc="/hero-bg.mp4"
        fallbackEnabled={true}
      />

      {/* Navigation */}
      <Navigation />

      {/* Hero Content */}
      <div className="relative z-5 flex flex-col lg:flex-row justify-start lg:justify-between items-center max-w-[1400px] w-full mx-auto px-6 md:px-16 flex-1 gap-2 lg:gap-0">
        {/* Left Content */}
        <div className="w-full lg:flex-[0_0_50%] flex flex-col items-start gap-4 md:gap-6 animate-fade-in-left">
          {/* Brand Name - Positioned as Logo Tagline */}
          <div className="-mt-8 md:-mt-24 lg:-mt-48 ml-2">
            <h1 className="font-cinzel text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-black tracking-[6px] md:tracking-[12px] text-gold-gradient opacity-0 animate-[fadeIn_1s_ease-out_0.5s_forwards]">
              GOLDRIDGE
            </h1>

            <p className="text-white text-xs sm:text-sm md:text-base tracking-[1px] md:tracking-[1.5px] font-normal mt-2 opacity-0 animate-[fadeIn_1s_ease-out_0.9s_forwards]">
              Gold and Silver Testing Laboratory LLC
            </p>
          </div>

          {/* Tagline Badge */}
          <div className="glass-dark rounded-full px-4 sm:px-6 md:px-10 py-2 sm:py-3 md:py-4 shadow-[0_4px_20px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)] opacity-0 animate-[fadeIn_1s_ease-out_1.1s_forwards]">
            <span className="text-[10px] sm:text-xs md:text-[15px] font-bold tracking-[1px] md:tracking-[2px] text-white uppercase">
              WHERE ACCURACY BUILD TRAUT
            </span>
          </div>

          {/* Description Box */}
          <div className="glass-darker rounded-2xl md:rounded-3xl px-6 md:px-10 py-6 md:py-8 w-full lg:max-w-[560px] shadow-[0_8px_40px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.08)] border border-gold-secondary/20 animate-fade-in-up">
            <h2 className="text-base sm:text-lg md:text-xl font-bold text-white leading-relaxed tracking-wide mb-3 md:mb-4">
              Certified Fire Assay Gold Testing<br />
              (ISO 11426 Standard)
            </h2>
            <p className="text-sm md:text-base font-normal text-white/90 leading-relaxed tracking-wide">
              Delivering precise, reliable, trusted, and internationally recognized gold purity results.
            </p>
          </div>
        </div>

        {/* Right Content */}
        <div className="w-full lg:flex-[0_0_45%] flex flex-col items-center lg:items-end justify-start lg:justify-center gap-6 md:gap-10 lg:pr-10 animate-fade-in-right mt-8 sm:mt-12 md:mt-16 lg:mt-0">
          <div className="flex flex-col gap-4 md:gap-6 text-center lg:text-left">
            <div className="flex items-baseline justify-center lg:justify-start gap-2 md:gap-4">
              <span className="font-cinzel text-2xl sm:text-3xl md:text-4xl lg:text-[52px] font-black tracking-[2px] md:tracking-[4px] text-gold-gradient animate-gold-shimmer leading-none text-shadow-gold">
                PURITY
              </span>
              <span className="font-cinzel text-2xl sm:text-3xl md:text-4xl lg:text-[52px] font-black tracking-[2px] md:tracking-[4px] text-white leading-none text-shadow-dark">
                Defined
              </span>
            </div>
            <div className="flex items-baseline justify-center lg:justify-start gap-2 md:gap-4">
              <span className="font-cinzel text-2xl sm:text-3xl md:text-4xl lg:text-[52px] font-black tracking-[2px] md:tracking-[4px] text-gold-gradient animate-gold-shimmer leading-none text-shadow-gold">
                TRUST
              </span>
              <span className="font-cinzel text-2xl sm:text-3xl md:text-4xl lg:text-[52px] font-black tracking-[2px] md:tracking-[4px] text-white leading-none text-shadow-dark">
                Earned
              </span>
            </div>
          </div>

          {/* CTA Button */}
          <button className="cta-gradient text-deep-brown px-8 sm:px-12 md:px-16 py-3 sm:py-4 md:py-5 rounded-full font-outfit text-base sm:text-lg md:text-xl font-bold tracking-wider cursor-pointer transition-all duration-400 shadow-[0_10px_40px_rgba(255,215,0,0.5),inset_0_2px_0_rgba(255,255,255,0.4),inset_0_-2px_0_rgba(0,0,0,0.2)] relative overflow-hidden animate-cta-pulse hover:-translate-y-1 hover:scale-105 hover:shadow-[0_20px_60px_rgba(255,215,0,0.7),inset_0_2px_0_rgba(255,255,255,0.6),inset_0_-2px_0_rgba(0,0,0,0.3)] active:translate-y-[-2px] active:scale-[1.02] before:absolute before:top-0 before:-left-full before:w-full before:h-full before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent before:transition-all before:duration-500 hover:before:left-full">
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}

// Keyframes animations
const style = `
  @keyframes logoAppear {
    from {
      opacity: 0;
      transform: scale(0.8) rotate(-10deg);
    }
    to {
      opacity: 1;
      transform: scale(1) rotate(0deg);
    }
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;

if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = style;
  document.head.appendChild(styleSheet);
}
