interface SilhouetteAvatarProps {
  src: string | null;
  alt: string;
  slotIndex?: number;
}

/**
 * Menampilkan foto pengurus asli jika tersedia, atau siluet hitam (bayang-bayangan)
 * yang bersih dan proporsional untuk slot yang belum terisi.
 */
export function SilhouetteAvatar({ src, alt, slotIndex }: SilhouetteAvatarProps) {
  if (src) {
    return (
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#181A1F]">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className="relative aspect-[3/4] w-full overflow-hidden bg-gradient-to-b from-[#2A2D33] via-[#1C1E23] to-[#111316]"
      role="img"
      aria-label={`Siluet, foto belum tersedia: ${alt}`}
    >
      {/* Subtle overhead editorial light */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(65% 48% at 50% 18%, rgba(245, 245, 243, 0.09) 0%, rgba(255, 105, 13, 0.04) 42%, transparent 78%)',
        }}
        aria-hidden="true"
      />
      {/* Pure dark shadow silhouette (bayang-bayangan) */}
      <svg
        viewBox="0 0 240 320"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
        preserveAspectRatio="xMidYMax meet"
      >
        <defs>
          <linearGradient id={`rim-${slotIndex ?? 0}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#08090B" />
            <stop offset="100%" stopColor="#040506" />
          </linearGradient>
        </defs>
        {/* Head */}
        <ellipse cx="120" cy="112" rx="40" ry="48" fill={`url(#rim-${slotIndex ?? 0})`} />
        {/* Neck */}
        <path d="M98 152 L142 152 L147 188 L93 188 Z" fill={`url(#rim-${slotIndex ?? 0})`} />
        {/* Shoulders & torso */}
        <path
          d="M28 320 C30 250 56 202 93 184 L120 198 L147 184 C184 202 210 250 212 320 Z"
          fill={`url(#rim-${slotIndex ?? 0})`}
        />
      </svg>
      {/* Delicate bottom fade */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#111316] to-transparent"
        aria-hidden="true"
      />
    </div>
  );
}
