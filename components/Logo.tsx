'use client';

export default function Logo() {
  return (
    <svg
      className="w-44 h-44 animate-logo-glow transition-transform duration-500 hover:rotate-[10deg] hover:scale-105"
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#FFD700', stopOpacity: 1 }} />
          <stop offset="50%" style={{ stopColor: '#FFA500', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#DAA520', stopOpacity: 1 }} />
        </linearGradient>
        <linearGradient id="goldHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#FFFACD', stopOpacity: 0.8 }} />
          <stop offset="100%" style={{ stopColor: '#FFD700', stopOpacity: 0.2 }} />
        </linearGradient>
        <filter id="metallic">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
          <feOffset dx="1" dy="1" result="offsetblur"/>
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.5"/>
          </feComponentTransfer>
          <feMerge>
            <feMergeNode/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      {/* Outer Circle */}
      <circle
        cx="100"
        cy="100"
        r="85"
        fill="none"
        stroke="url(#goldGradient)"
        strokeWidth="8"
        filter="url(#metallic)"
      />

      {/* Inner decorative circles */}
      <circle
        cx="100"
        cy="100"
        r="72"
        fill="none"
        stroke="url(#goldGradient)"
        strokeWidth="3"
        opacity="0.6"
      />

      {/* G Shape integrated with circular design */}
      <path
        d="M 60 100 A 40 40 0 1 1 100 140 L 100 100 L 125 100"
        fill="none"
        stroke="url(#goldGradient)"
        strokeWidth="12"
        strokeLinecap="round"
        filter="url(#metallic)"
      />

      {/* Flask */}
      <g transform="translate(100, 60)">
        {/* Flask neck */}
        <rect x="-8" y="0" width="16" height="25" fill="url(#goldGradient)" opacity="0.9"/>
        {/* Flask body */}
        <ellipse cx="0" cy="40" rx="22" ry="28" fill="url(#goldGradient)" opacity="0.9"/>
        {/* Liquid inside */}
        <ellipse cx="0" cy="45" rx="18" ry="20" fill="#FFA500" opacity="0.7"/>
        {/* Flask shine */}
        <ellipse cx="-8" cy="38" rx="8" ry="12" fill="url(#goldHighlight)" opacity="0.5"/>
      </g>

      {/* Highlight arc */}
      <path
        d="M 40 70 A 70 70 0 0 1 110 30"
        fill="none"
        stroke="#FFFACD"
        strokeWidth="2"
        opacity="0.4"
      />
    </svg>
  );
}
