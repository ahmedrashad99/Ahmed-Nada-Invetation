interface FloralOrnamentProps {
  className?: string;
  /** tailwind text-color class controlling the fill, e.g. "text-gold" */
  tone?: string;
}

/**
 * A stylised floral spray drawn for the top-left corner. Flip/rotate via
 * className transforms to reuse it in any of the four corners.
 */
export default function FloralOrnament({ className = "", tone = "text-beige-dark" }: FloralOrnamentProps) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      className={`${tone} ${className}`}
      style={{ filter: "drop-shadow(1px 1.5px 1px rgba(74,58,42,0.18)) drop-shadow(-1px -1px 0.5px rgba(255,255,255,0.65))" }}
    >
      {/* trailing stem */}
      <path
        d="M20 20 C 60 55, 90 85, 120 130 S 170 190, 210 210"
        stroke="currentColor"
        strokeWidth="1.4"
        opacity="0.55"
      />
      <path d="M60 60 C 75 75, 85 90, 90 110" stroke="currentColor" strokeWidth="1" opacity="0.45" />
      <path d="M95 105 C 115 115, 130 130, 140 150" stroke="currentColor" strokeWidth="1" opacity="0.45" />

      {/* leaves along the stem */}
      {[
        { x: 55, y: 70, r: -20 },
        { x: 85, y: 105, r: 10 },
        { x: 130, y: 150, r: -15 },
        { x: 160, y: 175, r: 20 },
      ].map((leaf, i) => (
        <ellipse
          key={i}
          cx={leaf.x}
          cy={leaf.y}
          rx="14"
          ry="6"
          fill="currentColor"
          opacity="0.4"
          transform={`rotate(${leaf.r} ${leaf.x} ${leaf.y})`}
        />
      ))}

      {/* primary bloom */}
      <g transform="translate(38 38)">
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <ellipse
            key={angle}
            cx="0"
            cy="-14"
            rx="9"
            ry="15"
            fill="currentColor"
            opacity="0.55"
            transform={`rotate(${angle})`}
          />
        ))}
        <circle r="7" fill="currentColor" opacity="0.75" />
      </g>

      {/* satellite bloom */}
      <g transform="translate(112 128) scale(0.6)">
        {[0, 72, 144, 216, 288].map((angle) => (
          <ellipse
            key={angle}
            cx="0"
            cy="-14"
            rx="9"
            ry="15"
            fill="currentColor"
            opacity="0.5"
            transform={`rotate(${angle})`}
          />
        ))}
        <circle r="7" fill="currentColor" opacity="0.7" />
      </g>

      {/* small bud */}
      <g transform="translate(178 188) scale(0.4)">
        {[0, 90, 180, 270].map((angle) => (
          <ellipse
            key={angle}
            cx="0"
            cy="-14"
            rx="9"
            ry="15"
            fill="currentColor"
            opacity="0.45"
            transform={`rotate(${angle})`}
          />
        ))}
        <circle r="7" fill="currentColor" opacity="0.65" />
      </g>
    </svg>
  );
}
