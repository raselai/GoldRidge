'use client';

import { useState } from 'react';
import Image from 'next/image';

const leftNavItems = ['Home'];
const rightNavItems = ['About', 'Mission', 'Vision', 'Services'];
const allNavItems = [...leftNavItems, ...rightNavItems];

export default function Navigation() {
  const [activeItem, setActiveItem] = useState('Home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const NavButton = ({ item, onClick }: { item: string; onClick?: () => void }) => (
    <button
      onClick={() => {
        setActiveItem(item);
        onClick?.();
      }}
      className={`
        ${activeItem === item ? 'nav-pill-active shadow-[0_4px_20px_rgba(255,215,0,0.5)]' : 'nav-pill-gradient shadow-[0_4px_15px_rgba(212,175,55,0.3)]'}
        relative overflow-hidden text-white px-6 md:px-8 py-3 md:py-3.5 rounded-full
        font-outfit font-medium text-sm md:text-base tracking-wide md:tracking-wider
        transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_25px_rgba(212,175,55,0.5)]
        before:absolute before:top-0 before:-left-full before:w-full before:h-full
        before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent
        before:transition-all before:duration-500 hover:before:left-full
        shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]
      `}
    >
      {item}
    </button>
  );

  return (
    <>
      <nav className="relative z-10 flex flex-col md:flex-row justify-between items-start max-w-[1400px] w-full mx-auto px-6 md:px-16 py-6 md:py-10 animate-fade-in-down gap-6 md:gap-0">
        {/* Mobile: Logo and Hamburger */}
        <div className="flex md:hidden justify-between items-center w-full">
          <Image
            src="/Logo.png"
            alt="GOLDRIDGE Logo"
            width={120}
            height={120}
            className="w-28 h-28 transition-transform duration-500 hover:rotate-[10deg] hover:scale-110 drop-shadow-[0_8px_30px_rgba(255,215,0,0.6)]"
            priority
          />

          {/* Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="relative w-10 h-10 flex flex-col justify-center items-center gap-1.5 z-50"
            aria-label="Toggle menu"
          >
            <span
              className={`block w-7 h-0.5 bg-white transition-all duration-300 ${
                mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`block w-7 h-0.5 bg-white transition-all duration-300 ${
                mobileMenuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-7 h-0.5 bg-white transition-all duration-300 ${
                mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>

        {/* Desktop: Home and Logo on left */}
        <div className="hidden md:flex items-start gap-6">
          <div>
            {leftNavItems.map((item) => (
              <NavButton key={item} item={item} />
            ))}
          </div>
          <Image
            src="/Logo.png"
            alt="GOLDRIDGE Logo"
            width={240}
            height={240}
            className="w-56 h-56 lg:w-60 lg:h-60 mt-12 transition-transform duration-500 hover:rotate-[10deg] hover:scale-110 drop-shadow-[0_8px_30px_rgba(255,215,0,0.6)]"
            priority
          />
        </div>

        {/* Desktop: Right Navigation */}
        <div className="hidden md:flex gap-3 md:gap-5 flex-wrap justify-center md:justify-end">
          {rightNavItems.map((item) => (
            <NavButton key={item} item={item} />
          ))}
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden fixed inset-0 z-40 transition-all duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />

        {/* Menu Content */}
        <div
          className={`absolute top-0 right-0 h-full w-4/5 max-w-sm glass-darker border-l border-white/20 shadow-[0_0_50px_rgba(0,0,0,0.8)] transition-transform duration-300 ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col items-center justify-center h-full gap-6 px-8">
            {/* Logo in Menu */}
            <Image
              src="/Logo.png"
              alt="GOLDRIDGE Logo"
              width={120}
              height={120}
              className="w-32 h-32 mb-8 drop-shadow-[0_8px_30px_rgba(255,215,0,0.6)]"
            />

            {/* Menu Items */}
            {allNavItems.map((item) => (
              <NavButton key={item} item={item} onClick={() => setMobileMenuOpen(false)} />
            ))}

            {/* Brand Name */}
            <div className="mt-8 text-center">
              <h3 className="font-cinzel text-2xl font-black tracking-[4px] text-gold-gradient mb-2">
                GOLDRIDGE
              </h3>
              <p className="text-white text-xs tracking-wider">
                Gold and Silver Testing<br />
                Laboratory LLC
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
