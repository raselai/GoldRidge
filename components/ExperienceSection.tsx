'use client';

import Image from 'next/image';

export default function ExperienceSection() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden flex items-center">
      {/* Background - Image */}
      <div className="absolute inset-0 z-0">
        {/* Background image */}
        <Image
          src="/Experience-bg.jpeg"
          alt=""
          fill
          className="object-cover"
          priority
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-6 md:px-16 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="flex flex-col gap-6 md:gap-8">
            {/* Main Heading */}
            <h2 className="text-white text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
              Experience Precision<br />
              You Can Trust
            </h2>

            {/* Gold Information Box */}
            <div className="rounded-2xl md:rounded-3xl px-6 md:px-8 py-6 md:py-8 max-w-2xl shadow-[0_8px_40px_rgba(0,0,0,0.6)]"
                 style={{
                   background: 'linear-gradient(135deg, #D4AF37 0%, #C9A961 50%, #B8941E 100%)',
                 }}>
              <p className="text-black text-sm md:text-base lg:text-lg leading-relaxed font-medium">
                <span className="font-bold">At Goldridge Gold and Silver Testing Laboratory LLC</span>, we provide accurate and reliable gold and precious metals testing using the{' '}
                <span className="font-bold">ISO 11426:2021 standard</span> and the{' '}
                <span className="font-bold">Fire Assay (cupellation) method</span>, the most precise technique for determining gold purity.
              </p>

              <p className="text-black text-sm md:text-base lg:text-lg leading-relaxed font-medium mt-4 md:mt-6">
                All testing is performed within a{' '}
                <span className="font-bold">ISO/IEC 17025-aligned quality management system</span>, ensuring technical competence, traceability, and accurate results. Our team of certified chemists and quality professionals is committed to delivering trusted, high-quality results and continuously advancing toward formal accreditation.
              </p>
            </div>

            {/* Quote Box */}
            <div className="glass-darker rounded-2xl md:rounded-3xl px-6 md:px-8 py-5 md:py-6 max-w-2xl shadow-[0_8px_40px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.08)] border border-white/20">
              <p className="text-white text-base md:text-lg lg:text-xl font-normal leading-relaxed italic text-center">
                "Accurate gold testing begins with<br className="hidden sm:block" />
                expertise, integrity., and commitment."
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
              <div className="glass-dark rounded-2xl md:rounded-3xl px-6 md:px-8 py-4 md:py-6 shadow-[0_4px_20px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)] inline-block">
                <span className="text-white text-sm md:text-base lg:text-lg font-bold tracking-wide uppercase">
                  YOUR TRUST AND SUPPORT HELP US GROW
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
