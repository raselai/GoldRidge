'use client';

import Image from 'next/image';

export default function VisionMissionSection() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden flex items-center py-20">
      {/* Background - Image */}
      <div className="absolute inset-0 z-0">
        {/* Background image */}
        <Image
          src="/VisionMissionSection-bg.jpg"
          alt=""
          fill
          className="object-cover"
          priority
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Large GOLD text in background */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <span className="font-cinzel text-[10rem] sm:text-[15rem] md:text-[20rem] lg:text-[25rem] font-black text-gold-primary leading-none">
            GOLD
          </span>
        </div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-6 md:px-16">
        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

          {/* Vision Box - Left */}
          <div className="rounded-3xl px-6 md:px-10 py-8 md:py-12 shadow-[0_12px_60px_rgba(0,0,0,0.8)] border border-white/20"
               style={{
                 background: 'rgba(10, 6, 2, 0.85)',
                 backdropFilter: 'blur(25px)',
               }}>
            {/* Vision Heading */}
            <h2 className="text-white text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-center lg:text-left">
              Vision
            </h2>

            {/* Vision Statement */}
            <p className="text-white text-sm sm:text-base md:text-lg leading-relaxed mb-8">
              To be the most trusted and innovative precious metals testing laboratory, empowering clients and partners with confidence, transparency, and excellence in every assay.
            </p>

            {/* Why it works */}
            <h3 className="text-white text-lg sm:text-xl md:text-2xl font-bold mb-4">
              Why it works:
            </h3>

            <ul className="space-y-3 text-white text-sm sm:text-base md:text-lg leading-relaxed">
              <li className="flex gap-3">
                <span className="text-gold-primary font-bold">•</span>
                <span>Highlights trust and innovation.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-gold-primary font-bold">•</span>
                <span>Positions your lab as a leader, not just a service provider.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-gold-primary font-bold">•</span>
                <span>Implies a positive impact on clients and the industry.</span>
              </li>
            </ul>
          </div>

          {/* Mission Box - Right */}
          <div className="rounded-3xl px-6 md:px-10 py-8 md:py-12 shadow-[0_12px_60px_rgba(0,0,0,0.8)] border border-white/20"
               style={{
                 background: 'rgba(10, 6, 2, 0.85)',
                 backdropFilter: 'blur(25px)',
               }}>
            {/* Mission Heading */}
            <h2 className="text-white text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-center lg:text-left">
              Mission
            </h2>

            {/* Mission Statement */}
            <p className="text-white text-sm sm:text-base md:text-lg leading-relaxed mb-8">
              "At Goldridge, we provide precise, reliable, and confidential testing services that exceed client expectations. Through ethical practices, advanced technology, and personalized support, we strengthen the precious metals industry and foster long-lasting partnerships built on trust and satisfaction."
            </p>

            {/* Why it works */}
            <h3 className="text-white text-lg sm:text-xl md:text-2xl font-bold mb-4">
              Why it works:
            </h3>

            <ul className="space-y-3 text-white text-sm sm:text-base md:text-lg leading-relaxed">
              <li className="flex gap-3">
                <span className="text-gold-primary font-bold">•</span>
                <span><span className="font-semibold">Client-centric:</span> emphasizes exceeding expectations and personalized support.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-gold-primary font-bold">•</span>
                <span><span className="font-semibold">Professional credibility:</span> mentions precision, confidentiality, and ethics.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-gold-primary font-bold">•</span>
                <span><span className="font-semibold">Industry impact:</span> reflects your role in supporting a stronger, transparent market.</span>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
