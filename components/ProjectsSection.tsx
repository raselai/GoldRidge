'use client';

import Image from 'next/image';

export default function ProjectsSection() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden flex items-center py-20">
      {/* Background - Image */}
      <div className="absolute inset-0 z-0">
        {/* Background image */}
        <Image
          src="/ProjectsSection-bg.jpg"
          alt=""
          fill
          className="object-cover"
          priority
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-6 md:px-16">
        {/* Heading */}
        <h2 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif italic leading-tight mb-10 md:mb-16">
          Real Projects. Real Impact.
        </h2>

        {/* Image Cards Grid - Responsive Layout */}
        <div className="flex flex-col lg:hidden gap-8 mb-12">
          {/* Mobile/Tablet: Stacked Layout */}
          {/* Card 1 - Gold and Silver Testing */}
          <div className="w-full max-w-md mx-auto">
            <div className="rounded-2xl md:rounded-3xl overflow-hidden shadow-[0_12px_50px_rgba(0,0,0,0.8)] border-4 border-white/20">
              <Image
                src="/projects/testing.jpg"
                alt="Gold and Silver Testing"
                width={400}
                height={300}
                className="w-full h-auto"
              />
            </div>
            <div className="mt-4 bg-white rounded-full px-6 py-3 inline-block shadow-lg">
              <span className="text-black font-semibold text-sm md:text-base">
                Gold and Silver Testing
              </span>
            </div>
          </div>

          {/* Card 2 - Gold and Silver Melting */}
          <div className="w-full max-w-md mx-auto">
            <div className="rounded-2xl md:rounded-3xl overflow-hidden shadow-[0_12px_50px_rgba(0,0,0,0.8)] border-4 border-white/20">
              <Image
                src="/projects/melting.jpg"
                alt="Gold and Silver Melting"
                width={400}
                height={300}
                className="w-full h-auto"
              />
            </div>
            <div className="mt-4 bg-white rounded-full px-6 py-3 inline-block shadow-lg">
              <span className="text-black font-semibold text-sm md:text-base">
                Gold and Silver Melting
              </span>
            </div>
          </div>

          {/* Card 3 - XRF Quick Metal Analysis */}
          <div className="w-full max-w-md mx-auto">
            <div className="rounded-2xl md:rounded-3xl overflow-hidden shadow-[0_12px_50px_rgba(0,0,0,0.8)] border-4 border-white/20">
              <Image
                src="/projects/xrf-analysis.jpg"
                alt="XRF Quick Metal Analysis"
                width={400}
                height={300}
                className="w-full h-auto"
              />
            </div>
            <div className="mt-4 bg-white rounded-full px-6 py-3 inline-block shadow-lg">
              <span className="text-black font-semibold text-sm md:text-base">
                XRF Quick Metal Analysis
              </span>
            </div>
          </div>

          {/* Logo - Mobile */}
          <div className="mt-8 text-center">
            <Image
              src="/Logo.png"
              alt="GOLDRIDGE Logo"
              width={150}
              height={150}
              className="w-32 h-32 mx-auto mb-4 drop-shadow-[0_8px_30px_rgba(255,215,0,0.6)]"
            />
            <div className="bg-white/10 backdrop-blur-md rounded-2xl md:rounded-3xl px-6 py-3 border border-white/20 inline-block">
              <p className="text-white text-xs sm:text-sm font-bold tracking-wide">
                GOLD AND SILVER<br />
                TESTING LABORATORY LLC
              </p>
            </div>
          </div>
        </div>

        {/* Desktop: Scattered Absolute Positioning Layout */}
        <div className="hidden lg:block relative w-full h-[700px] mb-20">
          {/* Left Card - Gold and Silver Testing */}
          <div className="absolute left-0 top-32 w-80 xl:w-96">
            <div className="rounded-3xl overflow-hidden shadow-[0_12px_50px_rgba(0,0,0,0.8)] border-4 border-white/20">
              <Image
                src="/projects/testing.jpg"
                alt="Gold and Silver Testing"
                width={400}
                height={300}
                className="w-full h-auto"
              />
            </div>
            <div className="mt-4 bg-white rounded-full px-6 py-3 inline-block shadow-lg">
              <span className="text-black font-semibold text-base lg:text-lg">
                Gold and Silver Testing
              </span>
            </div>
          </div>

          {/* Center Card - Gold and Silver Melting */}
          <div className="absolute left-1/2 -translate-x-1/2 top-52 w-80 xl:w-96">
            <div className="rounded-3xl overflow-hidden shadow-[0_12px_50px_rgba(0,0,0,0.8)] border-4 border-white/20">
              <Image
                src="/projects/melting.jpg"
                alt="Gold and Silver Melting"
                width={400}
                height={300}
                className="w-full h-auto"
              />
            </div>
            <div className="mt-4 bg-white rounded-full px-6 py-3 inline-block shadow-lg">
              <span className="text-black font-semibold text-base lg:text-lg">
                Gold and Silver Melting
              </span>
            </div>
          </div>

          {/* Right Card - XRF Quick Metal Analysis */}
          <div className="absolute right-0 top-0 w-80 xl:w-96">
            <div className="rounded-3xl overflow-hidden shadow-[0_12px_50px_rgba(0,0,0,0.8)] border-4 border-white/20">
              <Image
                src="/projects/xrf-analysis.jpg"
                alt="XRF Quick Metal Analysis"
                width={400}
                height={300}
                className="w-full h-auto"
              />
            </div>
            <div className="mt-4 bg-white rounded-full px-6 py-3 inline-block shadow-lg">
              <span className="text-black font-semibold text-base lg:text-lg">
                XRF Quick Metal Analysis
              </span>
            </div>

            {/* Logo - Desktop */}
            <div className="mt-12 text-center">
              <Image
                src="/Logo.png"
                alt="GOLDRIDGE Logo"
                width={150}
                height={150}
                className="w-40 h-40 mx-auto mb-4 drop-shadow-[0_8px_30px_rgba(255,215,0,0.6)]"
              />
              <div className="bg-white/10 backdrop-blur-md rounded-3xl px-6 py-3 border border-white/20">
                <p className="text-white text-sm md:text-base font-bold tracking-wide">
                  GOLD AND SILVER<br />
                  TESTING LABORATORY LLC
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
