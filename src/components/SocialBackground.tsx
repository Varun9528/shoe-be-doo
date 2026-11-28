import React from 'react';

export const SocialBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none bg-[#08080A]"
    >
      {/* Multi-layer editorial studio lighting (lightweight CSS gradients, no heavy blur filters) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 55% at 50% -8%, rgba(255,255,255,0.11) 0%, rgba(201,179,140,0.05) 34%, rgba(8,8,10,0) 70%), radial-gradient(ellipse 55% 42% at 88% 22%, rgba(220,38,38,0.12) 0%, transparent 65%), radial-gradient(ellipse 60% 45% at 10% 82%, rgba(255,255,255,0.05) 0%, transparent 65%)',
        }}
      />

      {/* Repeating sneaker outsole herringbone pattern + fine editorial blueprint mesh */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.075]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="sbd-tread" width="56" height="56" patternUnits="userSpaceOnUse">
            <path
              d="M0 14L28 28L56 14M0 42L28 56L56 42"
              fill="none"
              stroke="rgba(255,255,255,0.65)"
              strokeWidth="0.9"
            />
            <path d="M56 0H0V56" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#sbd-tread)" />
      </svg>

      {/* Large architectural high-top sneaker outline artwork on top-right */}
      <svg
        viewBox="0 0 420 260"
        className="social-float-slow absolute -right-24 top-16 w-[300px] text-white/[0.12] sm:-right-12 sm:top-20 sm:w-[440px] lg:right-4 lg:w-[540px]"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Outer sneaker silhouette */}
        <path
          d="M44 196h318c17 0 28-10 28-24 0-17-22-27-56-34l-78-17-46-54c-8-9-21-7-28 4l-18 29c-21 8-45 2-58-15l-15 47c-29 6-52 21-62 44v20Z"
          strokeWidth="1.6"
        />
        {/* Midsole & outsole tread grooves */}
        <path d="M40 212h348v18H40z" strokeWidth="1.5" />
        <path d="M62 230v-8M92 230v-8M122 230v-8M152 230v-8M212 230v-8M242 230v-8M272 230v-8M302 230v-8M332 230v-8" strokeWidth="1.3" />
        {/* Panel stitching + Swoosh-inspired dynamic sweep */}
        <path d="M98 192c46-12 96-38 148-84" strokeDasharray="4 4" strokeWidth="1.2" />
        <path d="M206 78l24 25M222 96l26 18M240 112l26 12" stroke="#DC2626" strokeOpacity="0.65" strokeWidth="1.8" />
        {/* Metallic eyelets */}
        <circle cx="212" cy="83" r="3" fill="#C9B38C" fillOpacity="0.55" stroke="none" />
        <circle cx="228" cy="99" r="3" fill="#C9B38C" fillOpacity="0.55" stroke="none" />
        <circle cx="244" cy="115" r="3" fill="#C9B38C" fillOpacity="0.55" stroke="none" />
      </svg>

      {/* Left flank sole tread blueprint column */}
      <svg
        viewBox="0 0 130 380"
        className="absolute -left-10 top-[28%] hidden w-28 text-white/[0.09] md:block lg:left-4 lg:w-36"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      >
        <rect x="15" y="12" width="100" height="356" rx="48" />
        <rect x="25" y="24" width="80" height="332" rx="40" strokeDasharray="5 5" strokeOpacity="0.6" />
        <path d="M32 70l33 15 33-15M32 104l33 15 33-15M32 138l33 15 33-15M32 224l33-15 33 15M32 258l33-15 33 15M32 292l33-15 33 15" />
        <circle cx="65" cy="182" r="14" stroke="#DC2626" strokeOpacity="0.55" />
      </svg>

      {/* Die-cut rotating circular streetwear campaign stamp (top-left) */}
      <svg
        viewBox="0 0 140 140"
        className="social-float absolute -left-5 top-20 w-24 text-[#DC2626]/40 sm:left-8 sm:top-24 sm:w-32"
        fill="none"
        stroke="currentColor"
      >
        <circle cx="70" cy="70" r="56" strokeDasharray="6 5" strokeWidth="1.5" />
        <circle cx="70" cy="70" r="42" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        <path
          d="M70 28l9 30 30 12-30 12-9 30-9-30-30-12 30-12 9-30Z"
          fill="currentColor"
          fillOpacity="0.18"
          strokeWidth="1.4"
        />
      </svg>

      {/* Bottom-right sneaker lace stitch illustration & hand-drawn arrow */}
      <svg
        viewBox="0 0 280 170"
        className="social-float-slow absolute bottom-8 right-0 w-44 text-white/[0.11] sm:right-10 sm:w-72"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      >
        <path d="M22 44c38 0 54 34 92 34s54-34 92-34" />
        <path d="M22 86c38 0 54-34 92-34s54 34 92 34" stroke="#C9B38C" strokeOpacity="0.5" />
        <path d="M40 138c46-12 94-7 140 11" strokeDasharray="5 6" />
        <path d="M168 139l16 11-18 8" stroke="#DC2626" strokeOpacity="0.7" />
      </svg>

      {/* Subtle architectural frame lines */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="pointer-events-none fixed inset-y-0 left-4 hidden w-px bg-gradient-to-b from-transparent via-white/[0.08] to-transparent xl:block" />
      <div className="pointer-events-none fixed inset-y-0 right-4 hidden w-px bg-gradient-to-b from-transparent via-white/[0.08] to-transparent xl:block" />

      {/* Rotated streetwear campaign tape along bottom left */}
      <div className="absolute -left-24 bottom-24 hidden -rotate-6 border-y border-white/15 bg-black/55 px-12 py-1.5 font-display text-[11px] font-extrabold uppercase tracking-[0.42em] text-white/20 lg:block">
        SHOE BE DOO · STEP INTO YOUR STYLE · SNEAKER WORLD ·
      </div>
    </div>
  );
};
