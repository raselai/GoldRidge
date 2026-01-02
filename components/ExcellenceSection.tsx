'use client';

import Image from 'next/image';

export default function ExcellenceSection() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden flex items-center py-20">
      {/* Background - Image */}
      <div className="absolute inset-0 z-0">
        {/* Background image */}
        <Image
          src="/ExcellenceSection-bg.jpg"
          alt=""
          fill
          className="object-cover"
          priority
        />

        {/* Large GOLD text in background */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <span className="font-cinzel text-[8rem] sm:text-[12rem] md:text-[16rem] lg:text-[20rem] font-black text-gold-primary">
            GOLD
          </span>
        </div>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12">
          {/* Left Content */}
          <div className="flex flex-col gap-4 md:gap-6">
            {/* Main Heading */}
            <h2 className="text-white text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
              Excellence That Defines<br />
              GOLDRIDGE Laboratory
            </h2>

            {/* Standards Box */}
            <div className="rounded-2xl md:rounded-3xl px-6 md:px-8 py-6 md:py-8 shadow-[0_8px_40px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.15)] border border-white/20"
                 style={{ background: 'rgba(10, 6, 2, 0.6)', backdropFilter: 'blur(25px)' }}>
              <h3 className="text-white text-xl md:text-2xl lg:text-3xl font-bold mb-4 md:mb-6">
                Internationally Recognized Standards
              </h3>

              <ul className="space-y-4 md:space-y-6">
                <li className="text-white text-sm md:text-base lg:text-lg leading-relaxed">
                  <span className="font-bold">ISO 11426 – Fire Assay Method:</span> Ensures precise and accurate determination of gold purity.
                </li>
                <li className="text-white text-sm md:text-base lg:text-lg leading-relaxed">
                  <span className="font-bold">ISO/IEC 17025 – Laboratory Quality:</span> Demonstrates technical competence, traceability, and reliable testing
                </li>
                <li className="text-white text-sm md:text-base lg:text-lg leading-relaxed">
                  <span className="font-bold">ISO 11596 – Sampling Method:</span> Guarantees representative and accurate samples for all types of gold and precious metals.
                </li>
              </ul>
            </div>

            {/* Quote Box */}
            <div className="rounded-2xl md:rounded-3xl px-6 md:px-8 py-5 md:py-6 shadow-[0_8px_40px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.15)] border border-white/20"
                 style={{ background: 'rgba(10, 6, 2, 0.6)', backdropFilter: 'blur(25px)' }}>
              <p className="text-white text-base md:text-lg lg:text-xl font-semibold leading-relaxed text-center">
                "Committed to excellence, trust, and accuracy in every test report we deliver."
              </p>
            </div>
          </div>

          {/* Right Content - Combined Services Box */}
          <div className="rounded-2xl md:rounded-3xl px-6 md:px-8 py-6 md:py-8 shadow-[0_8px_40px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.15)] border border-white/20"
               style={{ background: 'rgba(10, 6, 2, 0.6)', backdropFilter: 'blur(25px)' }}>
            <div className="space-y-4 md:space-y-6">
              {/* Advanced XRF Testing */}
              <div>
                <h4 className="text-white text-lg md:text-xl lg:text-2xl font-bold mb-2">
                  Advanced XRF Testing
                </h4>
                <p className="text-white/90 text-sm md:text-base lg:text-lg leading-relaxed">
                  Allows us to measure gold and other metals accurately without damaging your sample.
                </p>
              </div>

              {/* Comprehensive Testing */}
              <div>
                <h4 className="text-white text-lg md:text-xl lg:text-2xl font-bold mb-2">
                  Comprehensive Testing
                </h4>
                <p className="text-white/90 text-sm md:text-base lg:text-lg leading-relaxed">
                  Covers raw gold, jewelry, bullion, or scrap, ensuring complete and reliable analysis.
                </p>
              </div>

              {/* Trusted Partner */}
              <div>
                <h4 className="text-white text-lg md:text-xl lg:text-2xl font-bold mb-2">
                  Trusted Partner
                </h4>
                <p className="text-white/90 text-sm md:text-base lg:text-lg leading-relaxed">
                  Serving leading refineries across the UAE with a commitment to excellence and precision.
                </p>
              </div>

              {/* Timely Reporting */}
              <div>
                <h4 className="text-white text-lg md:text-xl lg:text-2xl font-bold mb-2">
                  Timely Reporting
                </h4>
                <p className="text-white/90 text-sm md:text-base lg:text-lg leading-relaxed">
                  Delivering results promptly, including instant updates via WhatsApp.
                </p>
              </div>

              {/* Confidentiality Guaranteed */}
              <div>
                <h4 className="text-white text-lg md:text-xl lg:text-2xl font-bold mb-2">
                  Confidentiality Guaranteed
                </h4>
                <p className="text-white/90 text-sm md:text-base lg:text-lg leading-relaxed">
                  We strictly protect client information and maintain full discretion.
                </p>
              </div>

              {/* Client-Focused Service */}
              <div>
                <h4 className="text-white text-lg md:text-xl lg:text-2xl font-bold mb-2">
                  Client-Focused Service
                </h4>
                <p className="text-white/90 text-sm md:text-base lg:text-lg leading-relaxed">
                  We follow up with respect, care, and attention to every client's needs.
                </p>
              </div>

              {/* Professional Commitment */}
              <div>
                <h4 className="text-white text-lg md:text-xl lg:text-2xl font-bold mb-2">
                  Professional Commitment
                </h4>
                <p className="text-white/90 text-sm md:text-base lg:text-lg leading-relaxed">
                  Bringing experience, expertise, and integrity to every assessment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
