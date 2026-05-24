import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export default function Logo({ className = "h-14 w-14" }: LogoProps) {
  return (
    <div className="flex items-center select-none">
      {/* High-Fidelity Vector SVG of the actual CCC logo */}
      <svg
        className={`${className} filter drop-shadow-[0_4px_12px_rgba(239,68,68,0.35)] transition-all duration-300 hover:scale-105`}
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Defs block: Reflective chrome and metallic gold/silver gradients */}
        <defs>
          <linearGradient id="chromeGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="20%" stopColor="#f5f5f5" />
            <stop offset="40%" stopColor="#c0c0c0" />
            <stop offset="48%" stopColor="#666666" />
            <stop offset="52%" stopColor="#222222" />
            <stop offset="58%" stopColor="#999999" />
            <stop offset="80%" stopColor="#e5e5e5" />
            <stop offset="100%" stopColor="#8c8c8c" />
          </linearGradient>

          <linearGradient id="crestMetallic" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="30%" stopColor="#d5d5d5" />
            <stop offset="50%" stopColor="#9a9a9a" />
            <stop offset="70%" stopColor="#e2e2e2" />
            <stop offset="100%" stopColor="#777777" />
          </linearGradient>

          <radialGradient id="glowGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>

          {/* Reusable "letter-c" definition inside <defs> for absolute precision and symmetry */}
          <g id="letter-c">
            {/* Thick Outer Chrome 3D Face */}
            <path
              d="M 15 35 
                 L 45 10 
                 H 115 
                 L 125 20 
                 L 95 45 
                 H 60 
                 V 65 
                 H 95 
                 L 125 90 
                 L 115 100 
                 H 45 
                 L 15 75 
                 Z"
              fill="url(#chromeGradient)"
              stroke="#000000"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            {/* Inner White/Silver Polish Reflection line */}
            <path
              d="M 19 36 
                 L 46 14 
                 H 110 
                 L 88 38 
                 H 54 
                 V 72 
                 H 88 
                 L 110 96 
                 H 46 
                 L 19 74 
                 Z"
              fill="none"
              stroke="#ffffff"
              strokeWidth="1.5"
              opacity="0.8"
            />
          </g>
        </defs>

        {/* 1. Outer Diamond Shield Frame (Metallic/Chrome bevel) */}
        <path
          d="M 110 50 L 390 50 L 460 110 L 460 135 L 250 420 L 40 135 L 40 110 Z"
          fill="url(#crestMetallic)"
          stroke="#111111"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* 2. Inner Shield Filling (Glossy Dark Slate/Black) */}
        <path
          d="M 120 62 L 380 62 L 442 115 L 442 135 L 250 398 L 58 135 L 58 115 Z"
          fill="#080808"
        />

        {/* 3. Red Accent Trim Line along Inner Edge */}
        <path
          d="M 124 67 L 376 67 L 436 118 L 436 132 L 250 392 L 64 132 L 64 118 Z"
          fill="none"
          stroke="#ef4444"
          strokeWidth="2.5"
        />

        {/* 4. Sleek Futuristic Sports Car Silhouette (Neon Red Line overlay) */}
        <g stroke="#ef4444" strokeLinecap="round" fill="none">
          {/* Main sleek canopy/roof curvature */}
          <path
            d="M 140 115 
               C 160 100, 190 85, 230 85 
               C 245 85, 255 90, 265 95 
               C 285 85, 315 85, 340 100 
               C 355 106, 365 115, 370 115"
            strokeWidth="4"
          />
          {/* Rear spoiler / rear wing highlight */}
          <path
            d="M 130 115 C 135 110, 140 108, 145 108"
            strokeWidth="2.5"
          />
          {/* Bottom chassis outline shadow curve */}
          <path
            d="M 145 112 C 160 120, 340 120, 360 112"
            strokeWidth="2"
          />
        </g>

        {/* 5. Triple "CCC" Metallic Masterpiece Characters */}
        <use href="#letter-c" x="45" y="130" />
        <use href="#letter-c" x="185" y="130" />
        <use href="#letter-c" x="325" y="130" />

        {/* 6. Primary "CAR CARE COLLISION" Banner Badge */}
        <g>
          {/* Black Banner Backdrop with White Border */}
          <polygon
            points="20,245 480,245 455,305 45,305"
            fill="#000000"
            stroke="#ffffff"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Inset Red Detail Trim */}
          <polygon
            points="25,249 475,249 451,301 49,301"
            fill="none"
            stroke="#ef4444"
            strokeWidth="1.8"
          />
          {/* Bold, wide typographic text matching brand */}
          <text
            x="250"
            y="287"
            fill="#ffffff"
            fontSize="32"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, sans-serif"
            letterSpacing="2"
            textAnchor="middle"
          >
            CAR CARE COLLISION
          </text>
        </g>

        {/* 7. Secondary Slogan Banner "YOUR CAR'S BEST FRIEND" */}
        <g>
          {/* Tapered black badge container */}
          <polygon
            points="55,305 445,305 385,345 115,345"
            fill="#000000"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Chrome/Silver styled text slogan */}
          <text
            x="250"
            y="330"
            fill="#ffffff"
            fontSize="15.5"
            fontWeight="800"
            fontFamily="system-ui, -apple-system, sans-serif"
            letterSpacing="3"
            textAnchor="middle"
          >
            YOUR CAR'S BEST FRIEND
          </text>
        </g>

        {/* 8. Vertical Open Wrench Detail at bottom tip */}
        <g transform="translate(236, 350) scale(0.95)" stroke="#000000" strokeWidth="1">
          <path
            d="M 15 0 
               C 10 0, 5 4, 3 9 
               C 2 11, 2 13, 4 15 
               L 11 22 
               C 10 23, 9 24, 8 26 
               L 8 40 
               C 8 42, 10 44, 12 44 
               L 18 44 
               C 20 44, 22 42, 22 40 
               L 22 26 
               C 21 24, 20 23, 19 22 
               L 26 15 
               C 28 13, 28 11, 27 9 
               C 25 4, 20 0, 15 0 Z 
               M 15 4 
               C 18 4, 20 6, 21 9 
               L 17 11 
               C 16 10, 14 10, 13 11 
               L 9 9 
               C 10 6, 12 4, 15 4 Z"
            fill="url(#chromeGradient)"
          />
        </g>

        {/* 9. Glowing Lens Flare / Bevel Sparkle (Top-Right crest boundary) */}
        <g transform="translate(358, 72)">
          <circle cx="15" cy="15" r="15" fill="url(#glowGradient)" opacity="0.5" />
          <path d="M 15 0 L 17.5 12.5 L 30 15 L 17.5 17.5 L 15 30 L 12.5 17.5 L 0 15 L 12.5 12.5 Z" fill="#ffffff" />
          <circle cx="15" cy="15" r="3" fill="#ffffff" />
        </g>
      </svg>
    </div>
  );
}
