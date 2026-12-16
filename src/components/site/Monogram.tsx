interface MonogramProps {
  className?: string;
  /** Accessible name; omit when the mark is decorative. */
  title?: string;
}

/**
 * EL monogram: the E and the L stand on one continuous baseline,
 * so the two letters read as a single signature.
 */
export default function Monogram({ className = '', title }: MonogramProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      fill="currentColor"
    >
      <path d="M14 18h38v11H26v14.5h21v11H26V71h36V18h12v53h14v11H14z" />
    </svg>
  );
}
