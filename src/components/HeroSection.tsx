import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import { HeroIllustration } from './HeroIllustration';

interface HeroSectionProps {
  onViewWork: () => void;
}

const HEADLINE_TEXT = "I'm Nada Ashraf";
const SUBTITLE_TEXT = 'Web Developer';
const BIO_TEXT =
  'Passionate about web designing and developing, crafting modern, high-converting digital experiences that bring ambitious brands to life with elegance and precision.';
const TITLE_TEXT = `${HEADLINE_TEXT} ${SUBTITLE_TEXT}`;
const FULL_TEXT = `${TITLE_TEXT} ${BIO_TEXT}`;

// Ensures the hero intro runs strictly once per page load and stays permanently visible
let hasHeroIntroCompleted = false;

function getCharDelay(index: number): number {
  const currentChar = FULL_TEXT[index];
  const prevChar = index > 0 ? FULL_TEXT[index - 1] : '';
  const isInBio = index > TITLE_TEXT.length;

  if (index === 0) return 220;
  if (index === HEADLINE_TEXT.length || index === TITLE_TEXT.length) return 220;
  if (isInBio) {
    if (prevChar === ',' || prevChar === '.') return 140;
    if (currentChar === ' ') return 16;
    return 18 + ((index * 7) % 12);
  }
  if (currentChar === ' ') return 42;
  if (currentChar >= 'A' && currentChar <= 'Z') return 86;
  return 54 + ((index * 13) % 24);
}

function BlinkingCursor() {
  return (
    <motion.span
      aria-hidden="true"
      animate={{ opacity: [1, 1, 0, 0] }}
      transition={{
        duration: 0.9,
        repeat: Infinity,
        times: [0, 0.48, 0.5, 1],
        ease: 'linear',
      }}
      className="ml-0.5 inline-block font-sans font-light text-[#F472B6] select-none"
    >
      |
    </motion.span>
  );
}

export function HeroSection({ onViewWork }: HeroSectionProps) {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const shouldSkipIntro = hasHeroIntroCompleted || prefersReducedMotion;

  const [typedCount, setTypedCount] = useState<number>(() =>
    shouldSkipIntro ? FULL_TEXT.length : 0
  );
  const [buttonEntered, setButtonEntered] = useState<boolean>(() => shouldSkipIntro);

  // Single-run useEffect: executes the typewriter + button entrance strictly once on initial page load
  useEffect(() => {
    if (hasHeroIntroCompleted || prefersReducedMotion) {
      hasHeroIntroCompleted = true;
      setTypedCount(FULL_TEXT.length);
      setButtonEntered(true);
      return;
    }

    let cancelled = false;
    let currentIndex = 0;
    let timerId: number | undefined;

    const scheduleNext = () => {
      if (cancelled) return;
      if (currentIndex >= FULL_TEXT.length) {
        hasHeroIntroCompleted = true;
        setButtonEntered(true);
        return;
      }

      const delay = getCharDelay(currentIndex);
      timerId = window.setTimeout(() => {
        if (cancelled) return;
        currentIndex += 1;
        setTypedCount(currentIndex);
        scheduleNext();
      }, delay);
    };

    scheduleNext();

    return () => {
      cancelled = true;
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
    };
  }, [prefersReducedMotion]);

  // Split typed progress cleanly across headline, role subtitle, and bio paragraph
  const subtitleStart = HEADLINE_TEXT.length + 1;
  const bioStart = TITLE_TEXT.length + 1;

  const visibleHeadline = FULL_TEXT.slice(0, Math.min(typedCount, HEADLINE_TEXT.length));
  const visibleSubtitle =
    typedCount > subtitleStart
      ? FULL_TEXT.slice(subtitleStart, Math.min(typedCount, TITLE_TEXT.length))
      : '';
  const visibleBio = typedCount > bioStart ? FULL_TEXT.slice(bioStart, typedCount) : '';

  const cursorOnHeadline = typedCount <= HEADLINE_TEXT.length;
  const cursorOnSubtitle = typedCount > HEADLINE_TEXT.length && typedCount <= TITLE_TEXT.length;
  const cursorOnBio = typedCount > TITLE_TEXT.length;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#FDF2F4]/65 via-white to-white pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      {/* Subtle ambient pastel rose aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#F472B6]/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-12 items-center gap-4 px-4 sm:gap-8 sm:px-6 lg:gap-14 lg:px-8">
        {/* Left Side: Editorial Typography & CTA */}
        <motion.div
          initial={shouldSkipIntro ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="col-span-7 flex flex-col items-start"
        >
          {/* Soft-pink pill badge */}
          <span className="mb-3 inline-flex items-center rounded-full border border-[rgba(244,114,182,0.3)] bg-[#FDF2F4] px-3 py-1 text-[11px] font-medium tracking-wide text-[#BE185D] sm:mb-6 sm:px-4 sm:py-1.5 sm:text-xs">
            Hello to My World
          </span>

          <h1
            aria-label={TITLE_TEXT}
            className="min-h-[1.08em] font-display text-[1.75rem] font-semibold leading-[1.08] tracking-[-0.015em] text-[#1F172A] sm:text-5xl lg:text-[4rem] text-balance"
          >
            <span aria-hidden="true">
              {visibleHeadline}
              {cursorOnHeadline && <BlinkingCursor />}
            </span>
          </h1>

          <p
            aria-hidden="true"
            className="mt-2 min-h-[1.4em] font-display text-base font-medium italic tracking-wide text-[#DB2777] sm:mt-4 sm:text-2xl lg:text-[1.75rem]"
          >
            {visibleSubtitle}
            {cursorOnSubtitle && <BlinkingCursor />}
          </p>

          <p
            aria-label={BIO_TEXT}
            className="relative mt-2.5 max-w-xl text-xs font-light leading-[1.6] text-[#475569] sm:mt-6 sm:text-base sm:leading-[1.8] lg:text-[17px]"
          >
            <span className="invisible select-none" aria-hidden="true">
              {BIO_TEXT}
            </span>
            <span className="absolute inset-0" aria-hidden="true">
              {visibleBio}
              {cursorOnBio && <BlinkingCursor />}
            </span>
          </p>

          <motion.div
            initial={shouldSkipIntro ? false : { opacity: 0, x: -60 }}
            animate={buttonEntered ? { opacity: 1, x: 0 } : { opacity: 0, x: -60 }}
            transition={{
              type: 'spring',
              stiffness: 250,
              damping: 20,
              mass: 0.9,
            }}
            className={`mt-5 flex items-center gap-4 sm:mt-10 ${
              buttonEntered ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <motion.button
              type="button"
              onClick={onViewWork}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="group inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[rgba(244,114,182,0.4)] bg-[#F472B6] px-4 py-2 text-xs font-semibold text-white shadow-[0_12px_28px_-8px_rgba(244,114,182,0.5)] transition-all duration-200 hover:border-[#EC4899] hover:bg-[#EC4899] hover:shadow-[0_16px_36px_-6px_rgba(236,72,153,0.55)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EC4899] whitespace-nowrap shrink-0 cursor-pointer sm:min-h-[48px] sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-sm"
            >
              <span>View My Work</span>
              <ArrowDownRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 sm:h-4 sm:w-4"
                aria-hidden="true"
              />
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Right Side: Dreamy Floating Coding & Web Design Illustration Scene */}
        <motion.div
          initial={shouldSkipIntro ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="col-span-5 relative flex justify-end"
        >
          <HeroIllustration />
        </motion.div>
      </div>
    </section>
  );
}
