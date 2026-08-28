import { motion } from "framer-motion";
import { useState } from "react";
import FloralOrnament from "./ui/FloralOrnament";
import type { InvitationConfig } from "../types/invitation";

interface EnvelopeProps {
  config: InvitationConfig;
  onOpen: () => void;
  /** fired synchronously on click, before the opening animation — use this to start audio so it stays inside the user-gesture window browsers require */
  onOpenStart?: () => void;
}

const paperGradient = "linear-gradient(135deg, #faf5ea 0%, #f3e8d3 45%, #ecdcbd 100%)";

const bottomCorners = [
  { key: "bl", pos: "bottom-0 left-0", rotate: "-rotate-90 scale-x-[-1]" },
  { key: "br", pos: "bottom-0 right-0", rotate: "rotate-180" },
];

export default function Envelope({ config, onOpen, onOpenStart }: EnvelopeProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleClick = () => {
    if (isOpening) return;
    setIsOpening(true);
    onOpenStart?.();
    window.setTimeout(onOpen, 1000);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center px-5"
      style={{
        background:
          "radial-gradient(circle at 50% 40%, #f3e8d6 0%, #e6d3b4 55%, #cdb182 100%)",
      }}
      initial={{ opacity: 1 }}
      animate={{ opacity: isOpening ? 0 : 1 }}
      transition={{ duration: 0.6, delay: isOpening ? 0.75 : 0 }}
    >
      <div
        className="relative aspect-[3/5] w-full max-w-sm"
        style={{ perspective: "1600px" }}
      >
        <button
          type="button"
          onClick={handleClick}
          aria-label="Open the wedding invitation"
          disabled={isOpening}
          className="relative block h-full w-full cursor-pointer overflow-visible rounded-md border border-beige-dark/40 bg-cream shadow-[0_25px_60px_-15px_rgba(74,58,42,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          {/* card body / paper texture (always visible underneath) */}
          <div className="absolute inset-0 overflow-hidden rounded-md">
            <div className="absolute inset-0" style={{ background: paperGradient }} />

            {/* X fold guide lines */}
            <motion.svg
              viewBox="0 0 100 166"
              className="absolute inset-0 h-full w-full text-beige-dark"
              animate={{ opacity: isOpening ? 0.25 : 0.6 }}
              transition={{ duration: 0.4 }}
            >
              <line x1="0" y1="0" x2="50" y2="83" stroke="currentColor" strokeWidth="0.5" />
              <line x1="100" y1="0" x2="50" y2="83" stroke="currentColor" strokeWidth="0.5" />
              <line x1="0" y1="166" x2="50" y2="83" stroke="currentColor" strokeWidth="0.5" />
              <line x1="100" y1="166" x2="50" y2="83" stroke="currentColor" strokeWidth="0.5" />
            </motion.svg>

            {/* bottom floral corners — stay in place, this is the envelope body */}
            {bottomCorners.map((c) => (
              <div key={c.key} className={`absolute ${c.pos} h-1/2 w-1/2`}>
                <FloralOrnament tone="text-gold-dark" className={`h-full w-full ${c.rotate}`} />
              </div>
            ))}
          </div>

          {/* top flap — hinges along the top edge and lifts open like a real envelope */}
          <motion.div
            className="absolute inset-0 overflow-hidden rounded-t-md"
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 50%)",
              transformOrigin: "top center",
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
              background: paperGradient,
            }}
            animate={{ rotateX: isOpening ? -165 : 0 }}
            transition={{ duration: 0.85, delay: isOpening ? 0.1 : 0, ease: [0.45, 0, 0.4, 1] }}
          >
            <div className="absolute left-0 top-0 h-1/2 w-1/2">
              <FloralOrnament tone="text-gold-dark" className="h-full w-full" />
            </div>
            <div className="absolute right-0 top-0 h-1/2 w-1/2 scale-x-[-1]">
              <FloralOrnament tone="text-gold-dark" className="h-full w-full" />
            </div>
            {/* fold shadow near the hinge for a subtle 3D read */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{ background: "linear-gradient(to bottom, transparent 55%, rgba(74,58,42,0.16) 100%)" }}
            />
          </motion.div>

          {/* wax seal */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <motion.div
              className="relative flex h-20 w-20 items-center justify-center rounded-full shadow-[0_6px_14px_rgba(74,58,42,0.45)]"
              style={{
                background: "radial-gradient(circle at 35% 30%, #e3c07f, #b68a4e 55%, #8f6a37 100%)",
              }}
              animate={
                isOpening
                  ? { scale: [1, 1.15, 0], rotate: [0, 8, 24], opacity: [1, 1, 0] }
                  : { scale: 1, rotate: 0, opacity: 1 }
              }
              transition={{ duration: 0.5, ease: "easeIn" }}
            >
              <span className="rounded-full border border-cream/40 px-1 py-1 font-script text-2xl leading-none text-cream">
                {config.coupleNames.monogram}
              </span>
            </motion.div>

            <motion.div
              className="flex flex-col items-center gap-1 text-center"
              animate={{ opacity: isOpening ? 0 : 1 }}
              transition={{ duration: 0.3 }}
            >
              <p className="font-serif text-lg italic text-ink-soft">
                {config.coupleNames.partnerOne} &amp; {config.coupleNames.partnerTwo}
              </p>
              <p className="animate-shimmer text-[11px] uppercase tracking-[0.3em] text-gold-dark">
                Tap to open
              </p>
            </motion.div>
          </div>
        </button>
      </div>
    </motion.div>
  );
}
