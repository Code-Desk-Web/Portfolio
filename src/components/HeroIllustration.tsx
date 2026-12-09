import { Laptop, Palette, Smartphone, Sparkles, WandSparkles } from 'lucide-react';

export function HeroIllustration() {
  return (
    <div
      className="relative flex aspect-square w-full max-w-[168px] items-center justify-center sm:max-w-[320px] md:max-w-[380px] lg:max-w-[430px]"
      aria-label="Free-floating minimal web development and design symbols over a soft blush glow"
      role="img"
    >
      {/* Soft blush ambient glow behind free-floating symbols */}
      <div
        aria-hidden="true"
        className="animate-breathe-glow pointer-events-none absolute -inset-4 -z-10 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(252,231,243,0.95)_0%,rgba(244,114,182,0.28)_44%,rgba(253,242,244,0.52)_68%,transparent_82%)] blur-2xl sm:-inset-8"
      />
      <div
        aria-hidden="true"
        className="animate-float-drift-ne pointer-events-none absolute top-4 right-4 -z-10 h-20 w-24 rounded-full bg-[#FCE7F3]/85 blur-xl sm:h-36 sm:w-44 sm:blur-2xl"
      />
      <div
        aria-hidden="true"
        className="animate-float-drift-nw pointer-events-none absolute bottom-4 left-4 -z-10 h-16 w-24 rounded-full bg-[#FDF2F4]/90 blur-xl sm:h-32 sm:w-40 sm:blur-2xl"
      />

      {/* 1. Sleek Laptop / Browser Outline (Centerpiece, completely frameless) */}
      <div
        style={{ animationDelay: '0s' }}
        className="animate-float-gentle absolute top-[32%] left-[30%] text-[#EC4899] drop-shadow-[0_12px_22px_rgba(244,114,182,0.38)]"
      >
        <Laptop className="h-12 w-12 stroke-[1.25] sm:h-24 sm:w-24 lg:h-28 lg:w-28" aria-hidden="true" />
      </div>

      {/* 2. </> Symbol (Top Left — Pastel Pink) */}
      <div
        style={{ animationDelay: '-1.1s' }}
        className="animate-float-drift-ne absolute top-[10%] left-[8%] font-mono text-lg font-medium tracking-tighter text-[#F472B6] drop-shadow-[0_10px_18px_rgba(244,114,182,0.42)] select-none sm:text-3xl lg:text-4xl"
      >
        &lt;/&gt;
      </div>

      {/* 3. { } Curly Braces Symbol (Top Right — Rose Gold) */}
      <div
        style={{ animationDelay: '-2.4s' }}
        className="animate-float-drift-nw absolute top-[14%] right-[12%] font-mono text-lg font-medium text-[#D98880] drop-shadow-[0_10px_18px_rgba(217,136,128,0.36)] select-none sm:text-3xl lg:text-4xl"
      >
        &#123; &#125;
      </div>

      {/* 4. Sparkling Wand / Cursor (Upper-Middle Right — Vivid Pastel Rose) */}
      <div
        style={{ animationDelay: '-0.6s' }}
        className="animate-float-cloud-slow absolute top-[40%] right-[6%] text-[#EC4899] drop-shadow-[0_10px_18px_rgba(236,72,153,0.32)]"
      >
        <WandSparkles className="h-6 w-6 stroke-[1.4] sm:h-11 sm:w-11 lg:h-12 lg:w-12" aria-hidden="true" />
      </div>

      {/* 5. Paint Palette Icon (Bottom Left — Rose Gold) */}
      <div
        style={{ animationDelay: '-1.9s' }}
        className="animate-float-drift-nw absolute bottom-[16%] left-[10%] text-[#E09F94] drop-shadow-[0_10px_20px_rgba(224,159,148,0.38)]"
      >
        <Palette className="h-7 w-7 stroke-[1.4] sm:h-12 sm:w-12 lg:h-14 lg:w-14" aria-hidden="true" />
      </div>

      {/* 6. Smartphone Screen Outline (Bottom Right — Pastel Pink) */}
      <div
        style={{ animationDelay: '-2.9s' }}
        className="animate-float-drift-ne absolute right-[18%] bottom-[10%] text-[#F472B6] drop-shadow-[0_10px_20px_rgba(244,114,182,0.38)]"
      >
        <Smartphone className="h-6 w-6 stroke-[1.35] sm:h-11 sm:w-11 lg:h-12 lg:w-12" aria-hidden="true" />
      </div>

      {/* 7. Tiny Minimal Sparkle Accents */}
      <div
        style={{ animationDelay: '-1.5s' }}
        className="animate-float-cloud-mid pointer-events-none absolute top-[22%] left-[48%] text-[#F472B6]/85 drop-shadow-[0_6px_12px_rgba(244,114,182,0.35)]"
      >
        <Sparkles className="h-3.5 w-3.5 stroke-[1.5] sm:h-5 sm:w-5" aria-hidden="true" />
      </div>

      <div
        style={{ animationDelay: '-3.4s' }}
        className="animate-float-cloud-drift pointer-events-none absolute bottom-[26%] left-[44%] text-[#D98880]/85 drop-shadow-[0_6px_12px_rgba(217,136,128,0.32)]"
      >
        <Sparkles className="h-3 w-3 stroke-[1.5] sm:h-4 sm:w-4" aria-hidden="true" />
      </div>
    </div>
  );
}
