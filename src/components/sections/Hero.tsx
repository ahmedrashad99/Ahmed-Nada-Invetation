import { motion } from "framer-motion";
import FloralOrnament from "../ui/FloralOrnament";
import type { InvitationConfig } from "../../types/invitation";

interface HeroProps {
  config: InvitationConfig;
}

const weddingDateFormatted = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

export default function Hero({ config }: HeroProps) {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-cream px-6 pt-24 pb-16 text-center">
      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-6 text-xs uppercase tracking-[0.4em] text-gold-dark"
      >
        {config.tagline}
      </motion.p>

      {/* arch photo frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[22rem] overflow-hidden rounded-t-[999px] rounded-b-2xl border-4 border-cream shadow-[0_25px_50px_-15px_rgba(74,58,42,0.4)]"
        style={{ aspectRatio: "3 / 4" }}
      >
        <img
          src={config.hero.coupleImage || config.hero.backgroundImage}
          alt={`${config.coupleNames.partnerOne} and ${config.coupleNames.partnerTwo}`}
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />

        <div className="pointer-events-none absolute -top-3 -left-6 h-24 w-24 opacity-90">
          <FloralOrnament tone="text-cream" className="h-full w-full drop-shadow" />
        </div>
        <div className="pointer-events-none absolute -top-3 -right-6 h-24 w-24 scale-x-[-1] opacity-90">
          <FloralOrnament tone="text-cream" className="h-full w-full drop-shadow" />
        </div>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="mt-8 font-script text-5xl leading-none text-ink sm:text-6xl"
      >
        {config.coupleNames.partnerOne}
        <span className="mx-3 font-serif italic text-gold">&amp;</span>
        {config.coupleNames.partnerTwo}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.6 }}
        className="mt-4 font-serif text-lg italic text-ink-soft"
      >
        {weddingDateFormatted(config.weddingDateISO)}
      </motion.p>

      <motion.div
        className="absolute bottom-8 flex flex-col items-center gap-2 text-gold-dark"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-[10px] uppercase tracking-[0.35em]">Scroll</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M2 5 L8 11 L14 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>
    </section>
  );
}
