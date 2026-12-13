import React from 'react';

/**
 * Hand-crafted die-cut sticker SVG of a faceless curly-haired boy in streetwear.
 * Serves as the built-in Chapter 01 illustration when `ASSETS.chapter1BoySticker` is null.
 * Styled to match the black-ink linework and white die-cut sticker outline of the uploaded stickers.
 */
export function StreetwearBoySticker({ className = 'w-56 h-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 330"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Illustrated curly-haired boy in streetwear sticker"
    >
      {/* Die-cut outer sticker glow & border */}
      <g filter="url(#stickerShadow)">
        <path
          d="M130 22 C164 20 184 44 176 74 C178 86 173 98 164 106 L186 116 C204 126 212 148 214 188 L216 226 C216 238 202 246 190 242 L185 304 C184 316 144 318 136 306 L130 278 L124 306 C116 318 76 316 75 304 L70 242 C58 246 44 238 44 226 L46 188 C48 148 56 126 74 116 L96 106 C87 98 82 86 84 74 C76 44 96 20 130 22 Z"
          fill="#FFFDF8"
          stroke="#E7DDD0"
          strokeWidth="12"
          strokeLinejoin="round"
        />
      </g>

      {/* Legs / relaxed charcoal streetwear trousers */}
      <path
        d="M84 218 L78 296 C78 302 114 304 118 296 L128 248 L132 248 L142 296 C146 304 182 302 182 296 L176 218 Z"
        fill="#2E2A2B"
        stroke="#1C191A"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Pant crease highlights */}
      <path d="M96 238 L92 284" stroke="#4A4446" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M164 238 L168 284" stroke="#4A4446" strokeWidth="2.5" strokeLinecap="round" />

      {/* Vintage sneakers */}
      <path
        d="M74 295 C72 306 78 312 96 312 L117 312 C121 312 122 304 118 297 Z"
        fill="#F5EFE5"
        stroke="#1C191A"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M142 297 C138 304 139 312 143 312 L164 312 C182 312 188 306 186 295 Z"
        fill="#F5EFE5"
        stroke="#1C191A"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M84 306 L112 306" stroke="#7D233B" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M148 306 L176 306" stroke="#7D233B" strokeWidth="2.5" strokeLinecap="round" />

      {/* Oversized streetwear hoodie / sweatshirt in warm cream & burgundy trim */}
      <path
        d="M78 122 C60 132 52 154 50 192 L49 224 C49 232 62 235 72 230 L76 190 L76 226 C76 232 184 232 184 226 L184 190 L188 230 C198 235 211 232 211 224 L210 192 C208 154 200 132 182 122 L152 110 L108 110 Z"
        fill="#EFE6D8"
        stroke="#1C191A"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Sleeves shading & ribbed cuffs */}
      <path d="M74 156 L76 196" stroke="#1C191A" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M186 156 L184 196" stroke="#1C191A" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M90 196 L170 196 L166 224 L94 224 Z" fill="#E3D5C1" stroke="#1C191A" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Burgundy subtle varsity stripe on chest */}
      <path d="M86 158 L174 158" stroke="#7D233B" strokeWidth="4" strokeLinecap="round" />
      <path d="M108 143 L152 143" stroke="#9A7A62" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 5" />

      {/* Hands tucked casually */}
      <ellipse cx="61" cy="233" rx="9" ry="7" fill="#E6B997" stroke="#1C191A" strokeWidth="2.8" />
      <ellipse cx="199" cy="233" rx="9" ry="7" fill="#E6B997" stroke="#1C191A" strokeWidth="2.8" />

      {/* Hoodie collar & drawstrings */}
      <path
        d="M105 110 C114 124 146 124 155 110"
        fill="#DCCBB5"
        stroke="#1C191A"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M120 120 L118 148" stroke="#1C191A" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M140 120 L142 146" stroke="#1C191A" strokeWidth="2.2" strokeLinecap="round" />

      {/* Neck & faceless head */}
      <rect x="117" y="96" width="26" height="20" rx="8" fill="#E1B18D" stroke="#1C191A" strokeWidth="3" />
      <path
        d="M96 66 C96 46 164 46 164 66 L162 86 C160 102 146 110 130 110 C114 110 100 102 98 86 Z"
        fill="#E9BE9C"
        stroke="#1C191A"
        strokeWidth="3.2"
      />
      {/* Ears */}
      <circle cx="96" cy="78" r="6" fill="#E1B18D" stroke="#1C191A" strokeWidth="2.8" />
      <circle cx="164" cy="78" r="6" fill="#E1B18D" stroke="#1C191A" strokeWidth="2.8" />

      {/* Curly dark hair volume */}
      <path
        d="M92 73 C84 62 88 45 100 39 C104 28 122 23 135 28 C148 22 165 30 168 44 C178 52 175 68 166 74 C162 61 153 56 144 59 C136 53 122 54 115 61 C106 58 98 64 92 73 Z"
        fill="#241E1F"
        stroke="#141112"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Curl texture highlights */}
      <path d="M108 42 C113 36 122 36 125 42" stroke="#483E40" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M135 37 C142 33 151 35 154 42" stroke="#483E40" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M118 51 C124 46 133 47 137 52" stroke="#483E40" strokeWidth="2.2" strokeLinecap="round" />

      {/* Subtle tiny sparkle near collar */}
      <path d="M210 88 L213 96 L221 99 L213 102 L210 110 L207 102 L199 99 L207 96 Z" fill="#7D233B" />

      <defs>
        <filter id="stickerShadow" x="28" y="10" width="204" height="320" filterUnits="userSpaceOnUse">
          <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#54182A" floodOpacity="0.14" />
        </filter>
      </defs>
    </svg>
  );
}

export function WashiTape({
  variant = 'rose',
  className = '',
}: {
  variant?: 'rose' | 'cream' | 'burgundy';
  className?: string;
}) {
  const variantClass =
    variant === 'rose'
      ? 'washi-tape-rose'
      : variant === 'burgundy'
        ? 'washi-tape-burgundy'
        : 'washi-tape-cream';

  return (
    <div
      aria-hidden="true"
      className={`h-6 w-24 pointer-events-none select-none opacity-90 ${variantClass} ${className}`}
    />
  );
}

export function VintageStamp({
  topText = 'ARCHIVE',
  mainText = '01',
  bottomText = 'MEMORY',
  className = '',
}: {
  topText?: string;
  mainText?: string;
  bottomText?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`inline-flex flex-col items-center justify-center w-20 h-24 bg-[#FFFDF8] border-2 border-dashed border-[#7D233B]/45 p-1.5 shadow-sm select-none ${className}`}
    >
      <div className="w-full h-full border border-[#7D233B]/55 flex flex-col items-center justify-between py-1.5 px-1 text-[#7D233B]">
        <span className="text-[9px] font-mono tracking-widest uppercase">{topText}</span>
        <span className="font-serif text-xl font-bold leading-none">{mainText}</span>
        <span className="text-[8px] font-mono tracking-wider uppercase text-[#9A7A62]">{bottomText}</span>
      </div>
    </div>
  );
}

export function PaperClipIcon({ className = 'w-8 h-14 text-[#7D233B]/70' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M25 18 V48 C25 56 11 56 11 48 V14 C11 6 29 6 29 14 V51 C29 62 7 62 7 51 V22"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HandDrawnStar({ className = 'w-5 h-5 text-[#7D233B]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 2.5 L16.8 10.6 L25.2 11.4 L18.5 16.6 L20.6 25 L14 20.1 L7.4 25 L9.5 16.6 L2.8 11.4 L11.2 10.6 Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HandDrawnHeart({ className = 'w-5 h-5 text-[#7D233B]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 26" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 23.2 C14 23.2 3.2 16.4 3.2 9.2 C3.2 5.4 6.1 3 9.3 3 C11.5 3 13.2 4.3 14 5.9 C14.8 4.3 16.5 3 18.7 3 C21.9 3 24.8 5.4 24.8 9.2 C24.8 16.4 14 23.2 14 23.2 Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BirthdayCakeIllustration({ className = 'w-52 h-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Hand-drawn vintage birthday cake with glowing candles"
    >
      {/* Plate */}
      <ellipse cx="130" cy="212" rx="102" ry="16" fill="#DCCBB5" stroke="#54182A" strokeWidth="2.5" />
      <ellipse cx="130" cy="208" rx="84" ry="10" fill="#FFFDF8" stroke="#9A7A62" strokeWidth="1.5" />

      {/* Bottom cake tier */}
      <path
        d="M58 148 L58 198 C58 206 202 206 202 198 L202 148 Z"
        fill="#FFFDF8"
        stroke="#54182A"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Burgundy ribbon around bottom tier */}
      <path d="M58 184 C94 191 166 191 202 184 L202 196 C166 203 94 203 58 196 Z" fill="#7D233B" />

      {/* Frosting drips on bottom tier */}
      <path
        d="M56 148 C56 138 204 138 204 148 C204 157 192 162 184 156 C176 150 170 166 160 162 C150 158 146 150 136 158 C126 166 116 154 106 158 C96 162 90 150 80 158 C70 166 56 157 56 148 Z"
        fill="#D6A1A1"
        stroke="#54182A"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Top cake tier */}
      <path
        d="M84 98 L84 142 C84 148 176 148 176 142 L176 98 Z"
        fill="#F5EFE5"
        stroke="#54182A"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Top frosting scalloped cream */}
      <path
        d="M82 98 C82 90 178 90 178 98 C178 106 166 110 158 105 C150 100 144 114 134 109 C124 104 118 114 108 108 C98 102 82 108 82 98 Z"
        fill="#FFFDF8"
        stroke="#54182A"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Berries / cherries */}
      <circle cx="98" cy="91" r="6" fill="#7D233B" stroke="#54182A" strokeWidth="1.8" />
      <circle cx="162" cy="91" r="6" fill="#7D233B" stroke="#54182A" strokeWidth="1.8" />
      <circle cx="72" cy="141" r="5" fill="#7D233B" stroke="#54182A" strokeWidth="1.6" />
      <circle cx="188" cy="141" r="5" fill="#7D233B" stroke="#54182A" strokeWidth="1.6" />

      {/* Three vintage striped candles */}
      {[106, 130, 154].map((x, idx) => (
        <g key={x}>
          <rect
            x={x - 5}
            y={idx === 1 ? 50 : 56}
            width="10"
            height={idx === 1 ? 42 : 36}
            rx="3"
            fill={idx === 1 ? '#7D233B' : '#FFFDF8'}
            stroke="#54182A"
            strokeWidth="2.2"
          />
          <line
            x1={x - 4}
            y1={idx === 1 ? 62 : 66}
            x2={x + 4}
            y2={idx === 1 ? 68 : 72}
            stroke={idx === 1 ? '#F5EFE5' : '#D6A1A1'}
            strokeWidth="2"
          />
          <line
            x1={x - 4}
            y1={idx === 1 ? 74 : 78}
            x2={x + 4}
            y2={idx === 1 ? 80 : 84}
            stroke={idx === 1 ? '#F5EFE5' : '#D6A1A1'}
            strokeWidth="2"
          />
          {/* Soft warm glow */}
          <circle
            cx={x}
            cy={idx === 1 ? 36 : 42}
            r="14"
            fill="#F4C77B"
            fillOpacity="0.3"
          />
          {/* Flame */}
          <path
            d={`M${x} ${idx === 1 ? 25 : 31} C${x + 6} ${idx === 1 ? 34 : 40} ${x + 5} ${idx === 1 ? 45 : 51} ${x} ${idx === 1 ? 46 : 52} C${x - 5} ${idx === 1 ? 45 : 51} ${x - 6} ${idx === 1 ? 34 : 40} ${x} ${idx === 1 ? 25 : 31} Z`}
            fill="#E79B3C"
            stroke="#7D233B"
            strokeWidth="1.5"
          />
          <ellipse cx={x} cy={idx === 1 ? 40 : 46} rx="2.2" ry="4" fill="#FFF7D6" />
        </g>
      ))}

      {/* Little celebratory stars */}
      <path d="M40 72 L42.5 79 L49.5 81.5 L42.5 84 L40 91 L37.5 84 L30.5 81.5 L37.5 79 Z" fill="#7D233B" fillOpacity="0.65" />
      <path d="M220 66 L222.5 73 L229.5 75.5 L222.5 78 L220 85 L217.5 78 L210.5 75.5 L217.5 73 Z" fill="#9A7A62" fillOpacity="0.7" />
    </svg>
  );
}
