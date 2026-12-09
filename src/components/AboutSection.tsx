import { motion } from 'motion/react';
import { PORTFOLIO_PHOTOS } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-[rgba(244,114,182,0.14)] bg-gradient-to-b from-white via-[#FDF2F4]/45 to-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          {/* Circular profile photo with dreamy pink blur/halo glow */}
          <div className="relative mb-10 flex items-center justify-center">
            <div
              aria-hidden="true"
              className="animate-breathe-glow pointer-events-none absolute -inset-7 rounded-full bg-[radial-gradient(circle,rgba(252,231,243,0.95)_0%,rgba(244,114,182,0.45)_46%,transparent_74%)] blur-2xl"
            />
            <div className="relative rounded-full border-2 border-[rgba(244,114,182,0.35)] bg-white p-1.5 shadow-[0_0_50px_rgba(244,114,182,0.35)]">
              <ResilientImage
                src={PORTFOLIO_PHOTOS.aboutPhoto}
                alt="Nada Ashraf profile photo"
                fallbackTitle="NA"
                className="h-44 w-44 rounded-full sm:h-52 sm:w-52"
                imgClassName="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          <p className="text-sm font-medium tracking-wide text-[#BE185D]">
            About Me
          </p>

          <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.015em] text-[#1F172A] sm:text-4xl text-balance">
            Engineering Precision Meets{' '}
            <span className="font-medium italic text-[#BE185D]">Modern Aesthetics</span>
          </h2>

          <p className="mt-6 text-base font-light leading-[1.85] text-[#334155] sm:text-[17px]">
            I am Nada Ashraf, a Communications Engineering graduate from the Higher Institute of
            Engineering and Technology in New Damietta. Alongside my engineering background, I
            discovered my true passion in web design and development—blending technical precision
            with modern aesthetics to build professional, user-friendly websites and e-commerce
            stores that help brands stand out and grow.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
