/**
 * The mark: a jaali lattice over a diagonal band of saffron, white and green.
 *
 * Deliberately NOT the national flag and NOT the state emblem. Both are
 * restricted - the Flag Code and the Emblems and Names Act 1950 cover the flag
 * and the chakra, and the State Emblem of India (Prohibition of Improper Use)
 * Act 2005 covers the lion capital. The three colours themselves are not
 * restricted, so a diagonal in those tones reads as India with nothing to
 * argue about. No chakra, no flag proportions, no pole.
 */
export default function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img"
         aria-label="Atulya Bharat" className="logo">
      <defs>
        <clipPath id="ab-r"><rect width="64" height="64" rx="14" /></clipPath>
        <clipPath id="ab-in"><rect x="7" y="7" width="50" height="50" rx="7" /></clipPath>
      </defs>
      <g clipPath="url(#ab-r)">
        <rect width="64" height="64" fill="#FBF8F2" />
        <g transform="rotate(-45 32 32)">
          <rect x="-30" y="-14" width="124" height="32" fill="#D98022" />
          <rect x="-30" y="18" width="124" height="24" fill="#FFFFFF" />
          <rect x="-30" y="42" width="124" height="32" fill="#2E7D52" />
        </g>
        <g clipPath="url(#ab-in)" stroke="#231F1B" strokeWidth="2.6" fill="none">
        <path d="M-120 -24 L-8 88" />
        <path d="M-120 88 L-8 -24" />
        <path d="M-104 -24 L8 88" />
        <path d="M-104 88 L8 -24" />
        <path d="M-88 -24 L24 88" />
        <path d="M-88 88 L24 -24" />
        <path d="M-72 -24 L40 88" />
        <path d="M-72 88 L40 -24" />
        <path d="M-56 -24 L56 88" />
        <path d="M-56 88 L56 -24" />
        <path d="M-40 -24 L72 88" />
        <path d="M-40 88 L72 -24" />
        <path d="M-24 -24 L88 88" />
        <path d="M-24 88 L88 -24" />
        <path d="M-8 -24 L104 88" />
        <path d="M-8 88 L104 -24" />
        <path d="M8 -24 L120 88" />
        <path d="M8 88 L120 -24" />
        <path d="M24 -24 L136 88" />
        <path d="M24 88 L136 -24" />
        <path d="M40 -24 L152 88" />
        <path d="M40 88 L152 -24" />
        <path d="M56 -24 L168 88" />
        <path d="M56 88 L168 -24" />
        <path d="M72 -24 L184 88" />
        <path d="M72 88 L184 -24" />
        </g>
        <rect x="6" y="6" width="52" height="52" rx="8" fill="none"
              stroke="#231F1B" strokeWidth="3" />
      </g>
    </svg>
  );
}
