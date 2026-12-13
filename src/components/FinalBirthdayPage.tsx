import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Heart, MailOpen, Sparkles, X } from 'lucide-react';
import { ASSETS, SITE_CONTENT, type ScrapbookPhoto } from '../config/content';
import { PolaroidFrame } from './PolaroidFrame';
import {
  BirthdayCakeIllustration,
  HandDrawnHeart,
  HandDrawnStar,
  PaperClipIcon,
  StreetwearBoySticker,
  VintageStamp,
  WashiTape,
} from './ScrapbookIllustrations';
import { sound } from '../utils/sound';

const FLOATING_PIECES = [
  { id: 1, left: '6%', delay: 0, duration: 7.5, kind: 'heart' },
  { id: 2, left: '16%', delay: 1.1, duration: 8.2, kind: 'star' },
  { id: 3, left: '28%', delay: 0.4, duration: 7.8, kind: 'heart' },
  { id: 4, left: '42%', delay: 1.8, duration: 8.6, kind: 'star' },
  { id: 5, left: '58%', delay: 0.7, duration: 7.4, kind: 'heart' },
  { id: 6, left: '72%', delay: 1.4, duration: 8.4, kind: 'star' },
  { id: 7, left: '84%', delay: 0.2, duration: 7.9, kind: 'heart' },
  { id: 8, left: '93%', delay: 2.1, duration: 8.1, kind: 'star' },
];

export function FinalBirthdayPage() {
  const data = SITE_CONTENT.finalBirthday;
  const photos = ASSETS.scrapbookPhotos;

  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [showOneLastThing, setShowOneLastThing] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleOpenEnvelope = () => {
    if (envelopeOpen) return;
    sound.playEnvelopeOpen();
    setEnvelopeOpen(true);
  };

  const handleOneLastThing = () => {
    sound.playSuccess();
    setShowOneLastThing(true);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      else if (e.key === 'ArrowRight') {
        setLightboxIndex((i) => (i === null ? null : (i + 1) % photos.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, photos.length]);

  const activePhoto: ScrapbookPhoto | null =
    lightboxIndex !== null ? photos[lightboxIndex] : null;

  return (
    <article className="relative overflow-hidden pb-20">
      {/* Gentle falling scrapbook hearts & stars (compositor-only, respects reduced motion) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {FLOATING_PIECES.map((piece) => (
          <motion.div
            key={piece.id}
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: '105vh', opacity: [0, 0.55, 0.45, 0] }}
            transition={{
              duration: piece.duration,
              delay: piece.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{ left: piece.left }}
            className="absolute top-0"
          >
            {piece.kind === 'heart' ? (
              <HandDrawnHeart className="w-5 h-5 text-[#7D233B]/45" />
            ) : (
              <HandDrawnStar className="w-4 h-4 text-[#9A7A62]/55" />
            )}
          </motion.div>
        ))}
      </div>

      {/* Warm Glowing Fairy String Lights Header */}
      <div aria-hidden="true" className="relative z-10 w-full overflow-hidden pt-1">
        <svg viewBox="0 0 1200 72" fill="none" className="w-full h-14 sm:h-16" preserveAspectRatio="none">
          <path
            d="M0 10 Q150 54 300 22 Q450 -4 600 30 Q750 62 900 22 Q1050 -6 1200 26"
            stroke="#9A7A62"
            strokeWidth="1.5"
            strokeOpacity="0.6"
          />
          {[120, 240, 360, 480, 600, 720, 840, 960, 1080].map((x, idx) => {
            const y = idx % 2 === 0 ? 34 : 22;
            return (
              <g key={x}>
                <circle cx={x} cy={y} r="14" fill="#F4C77B" fillOpacity="0.28" />
                <circle cx={x} cy={y} r="4.5" fill="#FFF7D6" stroke="#D49A4A" strokeWidth="1.2" />
              </g>
            );
          })}
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 space-y-16">
        {/* Hero Celebration Scrapbook Spread */}
        <motion.section
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative bg-[#FFFDF8] border border-[#DCCBB5] p-7 sm:p-11 md:p-14 vintage-card-shadow"
        >
          <WashiTape variant="rose" className="absolute -top-3 left-10 -rotate-4" />
          <WashiTape variant="burgundy" className="absolute -top-3 right-12 rotate-3 hidden sm:block" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs text-[#9A7A62] tracking-wide">
                FINAL MEMORY UNLOCKED · ALL 6 CHAPTERS COMPLETED
              </p>

              <h1 className="mt-4 font-hand text-5xl sm:text-6xl md:text-7xl font-bold text-[#7D233B] leading-[1.06]">
                {data.heading}
              </h1>

              <div className="mt-6 space-y-3.5 text-base sm:text-lg text-[#282525]/85 leading-relaxed max-w-2xl">
                {data.supportingParagraphs.map((para, i) => (
                  <p key={i} className={i === 2 ? 'font-serif italic text-[#54182A] text-xl' : ''}>
                    {para}
                  </p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center justify-center">
              <BirthdayCakeIllustration className="w-48 sm:w-56 h-auto" />
              <p className="mt-1 font-hand text-2xl text-[#9A7A62]">Make a wish, Soumya</p>
            </div>
          </div>
        </motion.section>

        {/* Interactive Wax-Sealed Envelope → Handwritten Birthday Letter */}
        <section aria-label="Personal birthday letter" className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            {!envelopeOpen ? (
              <motion.div
                key="sealed-envelope"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                <button
                  type="button"
                  onClick={handleOpenEnvelope}
                  className="group relative w-full max-w-xl mx-auto block bg-[#EFE3D3] border-2 border-[#DCCBB5] rounded-md pt-14 pb-12 px-6 sm:px-10 vintage-card-shadow hover:border-[#7D233B]/60 transition-all"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-24 overflow-hidden pointer-events-none"
                  >
                    <svg viewBox="0 0 600 120" preserveAspectRatio="none" className="w-full h-full">
                      <polygon
                        points="0,0 600,0 300,115"
                        fill="#F9F2E8"
                        stroke="#DCCBB5"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>

                  <div className="relative z-10 w-16 h-16 mx-auto rounded-full bg-[#7D233B] group-hover:bg-[#54182A] text-[#FFFDF8] border-4 border-[#D6A1A1]/50 shadow-md flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                    <span className="font-serif italic text-2xl font-bold">S</span>
                  </div>

                  <p className="mt-6 font-serif text-2xl font-bold text-[#54182A]">
                    For Soumya — Open Your Letter
                  </p>
                  <p className="mt-2 font-hand text-2xl text-[#7D233B]">{data.envelopePrompt}</p>

                  <span className="mt-6 inline-flex items-center gap-2 bg-[#7D233B] group-hover:bg-[#54182A] text-[#FFFDF8] px-6 py-2.5 rounded-md text-sm font-medium transition-colors">
                    <MailOpen className="w-4 h-4" />
                    <span>Break the Seal & Read</span>
                  </span>
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="opened-letter"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="relative notebook-paper border border-[#DCCBB5] p-7 sm:p-11 pl-14 sm:pl-16 vintage-card-shadow"
              >
                <WashiTape variant="cream" className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-1" />
                <VintageStamp
                  topText="FOR YOU"
                  mainText="♥"
                  bottomText="ALWAYS"
                  className="hidden sm:inline-flex absolute top-6 right-6 rotate-6"
                />

                <p className="font-hand text-3xl sm:text-4xl font-bold text-[#7D233B]">
                  {data.letterSalutation}
                </p>

                <div className="mt-6 space-y-5 text-base sm:text-[17px] text-[#282525]/90 leading-[1.85]">
                  {data.letterParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-9 pt-5 border-t border-dashed border-[#DCCBB5]">
                  <p className="font-hand text-2xl text-[#9A7A62]">{data.letterSignOff}</p>
                  <p className="font-hand text-3xl sm:text-4xl font-bold text-[#7D233B] mt-1">
                    {data.letterSignature}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Handmade Real-Photo Scrapbook Spread (8 Polaroids + Click-to-Zoom Lightbox) */}
        <section
          aria-label="Our real photo scrapbook spread"
          className="relative bg-[#FAF4EA] border border-[#DCCBB5] p-6 sm:p-10 md:p-12 vintage-card-shadow"
        >
          <PaperClipIcon className="w-7 h-14 text-[#7D233B]/70 absolute -top-5 left-8 -rotate-12 hidden sm:block" />
          <VintageStamp
            topText="US"
            mainText="08"
            bottomText="MEMORIES"
            className="hidden md:inline-flex absolute -top-6 right-8 rotate-6"
          />

          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="font-mono text-xs text-[#9A7A62] tracking-wide">
              OUR SCRAPBOOK PAGES · TAP ANY PHOTO TO VIEW FULL SIZE
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#54182A]">
              Little Pieces of Us, Taped Together
            </h2>
            <p className="mt-2 font-hand text-2xl text-[#7D233B]">
              Every smile, every festival night, and every quiet moment in between.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-7 items-start">
            {photos.map((photo, index) => {
              const verticalOffset =
                index % 4 === 1
                  ? 'lg:mt-7'
                  : index % 4 === 2
                    ? 'lg:mt-2'
                    : index % 4 === 3
                      ? 'lg:mt-9'
                      : '';
              const tapePosClass =
                photo.tapePosition === 'top-left'
                  ? '-top-3 left-5 -rotate-12'
                  : photo.tapePosition === 'top-right'
                    ? '-top-3 right-5 rotate-12'
                    : '-top-3 left-1/2 -translate-x-1/2 -rotate-2';

              return (
                <motion.button
                  key={photo.id}
                  type="button"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: (index % 4) * 0.06 }}
                  onClick={() => {
                    sound.playTap();
                    setLightboxIndex(index);
                  }}
                  className={`group text-left w-full relative bg-[#FFFDF8] p-3 pb-5 border border-[#DCCBB5]/90 polaroid-shadow transition-all duration-300 hover:rotate-0 hover:-translate-y-1.5 hover:z-20 ${photo.rotation} ${verticalOffset}`}
                >
                  <WashiTape variant={photo.tapeVariant} className={`absolute z-10 ${tapePosClass}`} />
                  <div className="relative w-full aspect-[4/4.6] overflow-hidden bg-[#EFE5D5] border border-[#DCCBB5]/60">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.04] ${
                        photo.imgClassName ?? 'object-cover object-center'
                      }`}
                    />
                  </div>
                  <div className="mt-3 px-1 flex items-center justify-between gap-2">
                    <p className="font-hand text-xl sm:text-2xl text-[#282525] leading-snug">
                      {photo.caption}
                    </p>
                    <HandDrawnHeart className="w-4 h-4 text-[#7D233B]/70 shrink-0" />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* Chapter Illustrated Keepsake Strip */}
        <section aria-label="Chapter keepsake illustrations">
          <div className="text-center mb-8">
            <p className="font-mono text-xs text-[#9A7A62]">CHAPTER KEEPSAKES</p>
            <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-[#54182A]">
              The Illustrated Archive You Unlocked
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 items-start">
            <PolaroidFrame
              src={ASSETS.chapter1BoySticker}
              alt="Chapter 01 first glance boy in black sweatshirt illustration"
              caption="01 · That first eye interaction"
              rotation="-rotate-2"
              tapeVariant="rose"
              isSticker={true}
              customVisual={<StreetwearBoySticker className="h-52 w-auto" />}
            />

            <PolaroidFrame
              src={ASSETS.chapter2HandsSticker}
              alt="Chapter 02 intertwined hands illustration"
              caption="02 · White & grey in the canteen"
              rotation="rotate-2"
              tapeVariant="cream"
              isSticker={true}
            />

            <PolaroidFrame
              src={ASSETS.chapter4PitParkingPhoto}
              alt="Chapter 04 pit parking area SUV couple illustration"
              caption="04 · Pit parking afternoon"
              rotation="-rotate-1"
              tapeVariant="rose"
              isSticker={false}
            />

            <PolaroidFrame
              src={ASSETS.chapter5PartyNightPhoto ?? ASSETS.chapter4CoupleSticker}
              alt="Chapter 05 couple illustration in plum and black"
              caption="05 · The party we skipped"
              rotation="rotate-1"
              tapeVariant="burgundy"
              isSticker={!ASSETS.chapter5PartyNightPhoto}
            />

            <PolaroidFrame
              src={ASSETS.chapter6FriendsSticker}
              alt="Chapter 06 Parul University friends group sticker"
              caption="06 · Our gang & laughter"
              rotation="-rotate-2"
              tapeVariant="cream"
              isSticker={true}
            />
          </div>
        </section>

        {/* Final Interaction: "One Last Thing..." */}
        <section className="max-w-2xl mx-auto text-center pt-4">
          {!showOneLastThing ? (
            <button
              type="button"
              onClick={handleOneLastThing}
              className="inline-flex items-center gap-2.5 bg-[#54182A] hover:bg-[#7D233B] text-[#FFFDF8] px-8 py-4 rounded-md font-serif text-lg font-semibold transition-all shadow-md hover:shadow-lg whitespace-nowrap"
            >
              <Sparkles className="w-5 h-5 text-[#D6A1A1]" />
              <span>{data.oneLastThingButton}</span>
            </button>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative bg-[#54182A] text-[#FFFDF8] border border-[#7D233B] rounded-md p-8 sm:p-10 vintage-card-shadow"
            >
              <div className="w-11 h-11 rounded-full bg-[#7D233B] border border-[#D6A1A1]/50 flex items-center justify-center mx-auto mb-4">
                <Heart className="w-5 h-5 text-[#D6A1A1] fill-[#D6A1A1]" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#FFFDF8]">
                {data.oneLastThingTitle}
              </h3>
              <p className="mt-4 font-hand text-2xl sm:text-3xl text-[#F5EFE5] leading-relaxed">
                {data.oneLastThingMessage}
              </p>
              <p className="mt-6 font-mono text-xs text-[#D6A1A1]">
                END OF ARCHIVE · MADE WITH LOVE BY PALAK FOR SOUMYA
              </p>
            </motion.div>
          )}
        </section>
      </div>

      {/* Fullscreen Lightbox for viewing any real Polaroid photo up close */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-[#1B1417]/88 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photo viewer"
              className="fixed top-4 right-4 z-50 w-11 h-11 rounded-full bg-[#FFFDF8] text-[#54182A] hover:bg-[#F5EFE5] flex items-center justify-center shadow-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                sound.playTap();
                setLightboxIndex((lightboxIndex - 1 + photos.length) % photos.length);
              }}
              aria-label="Previous photo"
              className="hidden sm:flex fixed left-5 z-50 w-11 h-11 rounded-full bg-[#FFFDF8]/95 text-[#54182A] hover:bg-[#FFFDF8] items-center justify-center shadow-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FFFDF8] p-3.5 pb-5 sm:p-5 sm:pb-6 rounded-sm max-w-xl w-full max-h-[88vh] flex flex-col polaroid-shadow"
            >
              <div className="relative overflow-hidden bg-[#282525] flex-1 min-h-0 flex items-center justify-center max-h-[70vh]">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] w-auto object-contain"
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-3 px-1">
                <p className="font-hand text-2xl sm:text-3xl text-[#54182A] leading-snug">
                  {activePhoto.caption}
                </p>
                <span className="font-mono text-xs text-[#9A7A62] tabular-nums shrink-0">
                  {lightboxIndex + 1} / {photos.length}
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                sound.playTap();
                setLightboxIndex((lightboxIndex + 1) % photos.length);
              }}
              aria-label="Next photo"
              className="hidden sm:flex fixed right-5 z-50 w-11 h-11 rounded-full bg-[#FFFDF8]/95 text-[#54182A] hover:bg-[#FFFDF8] items-center justify-center shadow-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
