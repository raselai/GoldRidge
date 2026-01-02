'use client';

import Image from 'next/image';

export default function CommunitySection() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden flex items-center py-20">
      {/* Background - Image */}
      <div className="absolute inset-0 z-0">
        {/* Background image */}
        <Image
          src="/CommunitySection-bg.jpg"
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
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">

          {/* Left Content - Text */}
          <div className="lg:w-1/3 flex flex-col gap-6">
            {/* Main Heading */}
            <h2 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Community<br />
              Reflections
            </h2>

            {/* Subheading */}
            <h3 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
              Your Gold, Our<br />
              Commitment
            </h3>

            {/* Description Paragraph */}
            <p className="text-white text-sm sm:text-base md:text-lg leading-relaxed">
              At GOLDRIDGE Laboratory, our commitment goes beyond testing—we are deeply connected to the communities we serve. Through accurate diagnostics, ethical practices, and a patient-first approach, we strive to build trust and contribute to better health outcomes every day. This space highlights the voices, experiences, and impact that reflect our ongoing dedication to quality, reliability, and care.
            </p>
          </div>

          {/* Right Content - Image/Text Pairs */}
          <div className="lg:w-2/3 flex flex-col gap-6">

            {/* Row 1 - Image + Text Box */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {/* Image 1 */}
              <div className="rounded-3xl overflow-hidden shadow-[0_12px_50px_rgba(0,0,0,0.8)] border-4 border-white/20">
                <Image
                  src="/community/image1.jpg"
                  alt="Gold Testing and Hallmarking Service"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Text Box 1 */}
              <div className="rounded-3xl px-6 md:px-8 py-6 md:py-8 shadow-[0_8px_40px_rgba(0,0,0,0.6)] flex items-center"
                   style={{
                     background: 'linear-gradient(135deg, #D4AF37 0%, #C9A961 50%, #B8941E 100%)',
                   }}>
                <p className="text-black text-sm sm:text-base md:text-lg leading-relaxed font-medium">
                  At Goldridge Gold and Silver Testing Laboratory LLC, we believe strong communities are built on trust, transparency, and shared values. Our work goes beyond testing precious metals—we support a network of refineries, traders, and professionals by delivering results they can rely on.
                </p>
              </div>
            </div>

            {/* Row 2 - Image + Text Box */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {/* Image 2 */}
              <div className="rounded-3xl overflow-hidden shadow-[0_12px_50px_rgba(0,0,0,0.8)] border-4 border-white/20">
                <Image
                  src="/community/image2.jpg"
                  alt="Precision Weighing and Testing"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Text Box 2 */}
              <div className="rounded-3xl px-6 md:px-8 py-6 md:py-8 shadow-[0_8px_40px_rgba(0,0,0,0.6)] flex items-center"
                   style={{
                     background: 'linear-gradient(135deg, #D4AF37 0%, #C9A961 50%, #B8941E 100%)',
                   }}>
                <p className="text-black text-sm sm:text-base md:text-lg leading-relaxed font-medium">
                  Through ethical practices, strict confidentiality, and consistent accuracy, we foster long-term relationships rooted in mutual respect. Every sample we test and every report we deliver reflects our commitment to integrity, responsibility, and positive impact within the precious metals community.
                </p>
              </div>
            </div>

            {/* Row 3 - Image + Text Box */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {/* Image 3 */}
              <div className="rounded-3xl overflow-hidden shadow-[0_12px_50px_rgba(0,0,0,0.8)] border-4 border-white/20">
                <Image
                  src="/community/image3.jpg"
                  alt="Gold Bars in Secure Vault"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Text Box 3 */}
              <div className="rounded-3xl px-6 md:px-8 py-6 md:py-8 shadow-[0_8px_40px_rgba(0,0,0,0.6)] flex items-center"
                   style={{
                     background: 'linear-gradient(135deg, #D4AF37 0%, #C9A961 50%, #B8941E 100%)',
                   }}>
                <p className="text-black text-sm sm:text-base md:text-lg leading-relaxed font-medium">
                  Goldridge is proud to contribute to a stronger, more transparent gold and silver industry—where confidence is built together.
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
