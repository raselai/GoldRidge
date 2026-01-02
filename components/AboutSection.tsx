'use client';

import Image from 'next/image';

export default function AboutSection() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden flex items-center">
      {/* Background - Video */}
      <div className="absolute inset-0 z-0">
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => {
            console.error('About section video failed to load');
            e.currentTarget.style.display = 'none';
          }}
        >
          <source src="/about-bg.mp4" type="video/mp4" />
        </video>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-6 md:px-16 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="flex flex-col gap-6 md:gap-8">
            {/* Top Badge */}
            <div className="glass-dark rounded-2xl md:rounded-3xl px-6 md:px-8 py-4 md:py-6 max-w-fit shadow-[0_4px_20px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)]">
              <p className="text-white text-base md:text-lg lg:text-xl font-semibold leading-relaxed">
                Where Gold Meets Trust. Purity<br />
                Proven. Accuracy Assured.
              </p>
            </div>

            {/* Main Heading */}
            <h2 className="text-white text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
              Accuracy in<br />
              Gold and Silver Testing
            </h2>

            {/* PURITY/TRUST Lines */}
            <div className="flex flex-col gap-3">
              <div className="flex items-baseline gap-2 md:gap-3">
                <span className="font-cinzel text-2xl md:text-3xl lg:text-4xl font-black tracking-wide text-gold-gradient">
                  PURITY
                </span>
                <span className="font-cinzel text-2xl md:text-3xl lg:text-4xl font-black tracking-wide text-white">
                  Defined
                </span>
              </div>
              <div className="flex items-baseline gap-2 md:gap-3">
                <span className="font-cinzel text-2xl md:text-3xl lg:text-4xl font-black tracking-wide text-gold-gradient">
                  TRUST
                </span>
                <span className="font-cinzel text-2xl md:text-3xl lg:text-4xl font-black tracking-wide text-white">
                  Earned
                </span>
              </div>
            </div>

            {/* Description Box */}
            <div className="glass-darker rounded-2xl md:rounded-3xl px-6 md:px-8 py-6 md:py-8 max-w-2xl shadow-[0_8px_40px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.08)] border border-gold-secondary/20">
              <p className="text-white text-sm md:text-base lg:text-lg leading-relaxed">
                Accurate, Reliable, and Internationally-Recognized{' '}
                <span className="font-bold text-gold-primary">GOLD TESTING</span> through the{' '}
                <span className="font-bold text-gold-primary">FIRE ASSAY METHOD</span>, Delivering{' '}
                <span className="font-bold text-gold-primary">PRECISE</span> and{' '}
                <span className="font-bold text-gold-primary">TRUSTED</span> Results for{' '}
                <span className="font-bold text-gold-primary">TRUE GOLD PURITY</span>
              </p>
            </div>
          </div>

          {/* Right Content - Logo and Branding */}
          <div className="flex flex-col items-center lg:items-end gap-6 mt-8 lg:mt-0">
            {/* Logo */}
            <Image
              src="/Logo.png"
              alt="GOLDRIDGE Logo"
              width={300}
              height={300}
              className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96 drop-shadow-[0_12px_40px_rgba(255,215,0,0.6)]"
            />

            {/* Brand Name */}
            <div className="text-center lg:text-right">
              <h3 className="font-cinzel text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-[6px] sm:tracking-[8px] md:tracking-[12px] text-gold-gradient mb-4">
                GOLDRIDGE
              </h3>
              <p className="text-white text-sm sm:text-base md:text-lg tracking-wider mb-6">
                Gold and Silver Testing Laboratory LLC
              </p>

              {/* Bottom Badge */}
              <div className="glass-dark rounded-full px-6 sm:px-8 py-3 sm:py-4 shadow-[0_4px_20px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)] inline-block">
                <span className="text-white text-xs sm:text-sm md:text-base font-bold tracking-wider uppercase">
                  YOUR TRUST IS MOST VALUABLE ASSET
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
