interface MusicToggleProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export default function MusicToggle({ isPlaying, onToggle }: MusicToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? "Pause music" : "Play music"}
      className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-gold-dark/60 bg-cream/90 text-gold-dark shadow-[0_6px_16px_rgba(74,58,42,0.25)] backdrop-blur transition hover:bg-cream"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        className={isPlaying ? "animate-[spin_5s_linear_infinite]" : ""}
      >
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="12" cy="12" r="2.4" fill="currentColor" />
      </svg>
      {!isPlaying && (
        <span className="absolute inset-0 flex items-center justify-center">
          <svg width="10" height="10" viewBox="0 0 10 10" className="text-gold-dark">
            <line x1="1" y1="1" x2="9" y2="9" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </span>
      )}
    </button>
  );
}
