export default function Divider() {
  return (
    <div className="flex items-center justify-center gap-3 text-gold-dark" aria-hidden="true">
      <span className="h-px w-10 bg-current opacity-50" />
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path
          d="M9 2 C 11 5, 11 8, 9 10 C 7 8, 7 5, 9 2 Z"
          fill="currentColor"
          opacity="0.7"
        />
        <circle cx="9" cy="9" r="2" fill="currentColor" />
      </svg>
      <span className="h-px w-10 bg-current opacity-50" />
    </div>
  );
}
