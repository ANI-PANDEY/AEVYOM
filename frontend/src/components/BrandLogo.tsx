interface BrandLogoProps {
  darkText?: boolean;
  compact?: boolean;
}

export function BrandLogo({ darkText = true, compact = false }: BrandLogoProps) {
  return (
    <a
      href="#top"
      className="inline-flex items-center gap-2.5 -ml-0.5 group focus:outline-none shrink-0"
      aria-label="AEVYOM Technologies Home"
    >
      {/* Exact 3-Ribbon AEVYOM 'A' Mark (Cyan, Orange, Royal Violet) */}
      <svg
        width="38"
        height="34"
        viewBox="0 0 41 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      >
        <defs>
          <linearGradient id="aevyom-cyan" x1="2" y1="35" x2="22" y2="3" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#0891B2" />
          </linearGradient>
          <linearGradient id="aevyom-orange" x1="11" y1="35" x2="27" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FB923C" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
          <linearGradient id="aevyom-violet" x1="19" y1="35" x2="40" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#5B21B6" />
          </linearGradient>
        </defs>

        {/* Outer Cyan Ribbon */}
        <path
          d="M2.5 34.5L17.4 4.8C18.3 3.1 20.7 3.1 21.7 4.7L25.4 10.6L21.3 13.3L19.5 10.4L7.7 34.5H2.5Z"
          fill="url(#aevyom-cyan)"
        />

        {/* Middle Orange Ribbon */}
        <path
          d="M11.6 34.5L21.8 14.3C22.7 12.6 25.1 12.6 26.1 14.2L29.6 19.7L25.6 22.3L23.8 19.5L16.7 34.5H11.6Z"
          fill="url(#aevyom-orange)"
        />

        {/* Inner Royal Violet Triangle-Loop */}
        <path
          d="M20.8 34.5L27.1 22.1C28.0 20.4 30.4 20.4 31.3 22.1L38.4 34.5H20.8ZM27.4 30.2H31.8L29.2 25.6L27.4 30.2Z"
          fill="url(#aevyom-violet)"
        />
      </svg>

      {/* Wordmark: AEVYOM + — TECHNOLOGIES — */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-extrabold tracking-[0.04em] text-[17px] ${
            darkText ? 'text-[#11183D] dark:text-white' : 'text-white'
          }`}
        >
          AEVYOM
        </span>
        {!compact && (
          <div className="mt-1 flex items-center gap-1.5">
            <span className="h-[1.5px] w-3 bg-[#F59E0B] rounded-full" />
            <span
              className={`font-mono text-[8.5px] font-semibold tracking-[0.22em] ${
                darkText ? 'text-[#1E293B] dark:text-slate-300' : 'text-slate-300'
              }`}
            >
              TECHNOLOGIES
            </span>
            <span className="h-[1.5px] w-3 bg-[#F59E0B] rounded-full" />
          </div>
        )}
      </div>
    </a>
  );
}

export function AmazexMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Amazex Logo"
      className="shrink-0"
    >
      <defs>
        <filter id="amazex-cyan-shadow" x="-15%" y="-15%" width="140%" height="145%">
          <feDropShadow dx="0" dy="2.5" stdDeviation="2.2" floodColor="#000000" floodOpacity="0.32" />
        </filter>
      </defs>

      {/* Right Orange Ribbon (uniform bold thickness matching left leg) */}
      <line
        x1="52"
        y1="15"
        x2="83"
        y2="74"
        stroke="#F97316"
        strokeWidth="21"
        strokeLinecap="round"
      />

      {/* Bottom-Right Deep Teal Lobe */}
      <path
        d="M57.5 68.5 C68.0 66.8 85.0 67.2 94.6 74.2 C98.2 76.8 97.6 83.2 92.8 87.2 C86.4 92.5 76.5 92.2 68.5 85.8 C62.5 81.0 58.2 75.5 55.2 71.2 L57.5 68.5 Z"
        fill="#0884A6"
      />

      {/* Left Royal Violet / Indigo Ribbon (exact same bold thickness) */}
      <line
        x1="50"
        y1="15"
        x2="17"
        y2="75"
        stroke="#4A178C"
        strokeWidth="21"
        strokeLinecap="round"
      />

      {/* Bottom-Left Bright Cyan Swoop */}
      <path
        d="M6.2 77.6 C14.5 69.2 41.0 65.8 62.4 67.6 C65.8 67.9 66.5 71.6 63.8 73.8 C50.5 84.4 33.2 94.8 23.8 95.6 C15.2 96.4 1.2 82.8 6.2 77.6 Z"
        fill="#19D3EE"
        filter="url(#amazex-cyan-shadow)"
      />
    </svg>
  );
}

export function SahajoMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Sahajo Logo"
      className="shrink-0"
    >
      <defs>
        <linearGradient id="sahajo-cyan" x1="35" y1="6" x2="65" y2="94" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#14DFEE" />
          <stop offset="100%" stopColor="#00C4DF" />
        </linearGradient>
        <linearGradient id="sahajo-orange" x1="10" y1="30" x2="42" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF8C00" />
          <stop offset="100%" stopColor="#F45D01" />
        </linearGradient>
        <linearGradient id="sahajo-purple" x1="58" y1="26" x2="90" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5E00A8" />
          <stop offset="100%" stopColor="#8500C4" />
        </linearGradient>
      </defs>

      {/* Left Orange Wing (with crisp gap from Cyan S) */}
      <path
        d="M26 24 C17 34 9 43 9 50 C9 57 18 66 27 73 C33 77 41 73 41 66 C41 61 36 55 32 49 C28 43 26 34 26 24 Z"
        fill="url(#sahajo-orange)"
      />

      {/* Right Royal Violet Wing (exact 180-deg rotational symmetry) */}
      <path
        d="M74 76 C83 66 91 57 91 50 C91 43 82 34 73 27 C67 23 59 27 59 34 C59 39 64 45 68 51 C72 57 74 66 74 76 Z"
        fill="url(#sahajo-purple)"
      />

      {/* Center Flowing Cyan 'S' Ribbon */}
      <path
        d="M73 22 C63 7 38 7 30 22 C24 33 30 44 41 53 C51 61 56 67 52 75 C48 82 35 83 27 78 C37 93 62 93 70 78 C76 67 70 56 59 47 C49 39 44 33 48 25 C52 18 65 17 73 22 Z"
        fill="url(#sahajo-cyan)"
      />
    </svg>
  );
}
