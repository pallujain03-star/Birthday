import React, { useState } from 'react';
import { Camera } from 'lucide-react';
import { WashiTape } from './ScrapbookIllustrations';

interface PolaroidFrameProps {
  src?: string | null;
  alt: string;
  caption?: string;
  subcaption?: string;
  rotation?: string;
  tapeVariant?: 'rose' | 'cream' | 'burgundy';
  tapePosition?: 'top-center' | 'top-left' | 'top-right';
  isSticker?: boolean;
  customVisual?: React.ReactNode;
  placeholderTitle?: string;
  placeholderNote?: string;
  aspectClass?: string;
  className?: string;
}

export function PolaroidFrame({
  src,
  alt,
  caption,
  subcaption,
  rotation = '-rotate-2',
  tapeVariant = 'rose',
  tapePosition = 'top-center',
  isSticker = true,
  customVisual,
  placeholderTitle = 'Photograph Slot',
  placeholderNote = 'Replaceable via src/config/content.ts',
  aspectClass = 'aspect-[4/4.3]',
  className = '',
}: PolaroidFrameProps) {
  const [imgError, setImgError] = useState(false);

  const tapePosClass =
    tapePosition === 'top-left'
      ? '-top-3 left-6 -rotate-12'
      : tapePosition === 'top-right'
        ? '-top-3 right-6 rotate-12'
        : '-top-3 left-1/2 -translate-x-1/2 -rotate-2';

  const hasValidImage = Boolean(src) && !imgError;

  return (
    <figure
      className={`relative bg-[#FFFDF8] p-3.5 pb-5 sm:p-4 sm:pb-6 border border-[#DCCBB5]/80 polaroid-shadow transition-transform duration-300 hover:rotate-0 ${rotation} ${className}`}
    >
      <WashiTape variant={tapeVariant} className={`absolute z-10 ${tapePosClass}`} />

      <div
        className={`relative w-full overflow-hidden border border-[#DCCBB5]/70 ${aspectClass} ${
          isSticker
            ? 'bg-gradient-to-b from-[#F9F4EB] to-[#EFE5D5] flex items-center justify-center p-3'
            : 'bg-[#F3EADD]'
        }`}
      >
        {hasValidImage ? (
          <img
            src={src!}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className={
              isSticker
                ? 'max-h-full max-w-full object-contain drop-shadow-[0_10px_14px_rgba(40,37,37,0.16)]'
                : 'w-full h-full object-cover'
            }
          />
        ) : customVisual ? (
          <div className="w-full h-full flex items-center justify-center p-2">{customVisual}</div>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-center p-5 bg-[radial-gradient(circle_at_center,rgba(255,253,248,0.9),rgba(235,223,205,0.75))]">
            <div className="w-12 h-12 rounded-full border border-dashed border-[#7D233B]/45 flex items-center justify-center text-[#7D233B]/75 mb-3">
              <Camera className="w-5 h-5" />
            </div>
            <p className="font-serif text-sm font-semibold text-[#54182A]">{placeholderTitle}</p>
            <p className="mt-1 text-xs text-[#9A7A62] max-w-[200px] leading-relaxed">{placeholderNote}</p>
          </div>
        )}
      </div>

      {(caption || subcaption) && (
        <figcaption className="mt-3.5 text-center px-1">
          {caption && <p className="font-hand text-xl sm:text-2xl text-[#282525] leading-snug">{caption}</p>}
          {subcaption && <p className="mt-0.5 text-xs text-[#9A7A62]">{subcaption}</p>}
        </figcaption>
      )}
    </figure>
  );
}
