export function OddlyMascot({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Oddly mascot"
      fill="none"
    >
      <rect width="64" height="64" rx="18" fill="#5E8557" />
      <rect x="4" y="4" width="56" height="52" rx="15" fill="#6F9A67" />
      <circle cx="32" cy="31" r="16" fill="#FCF9F2" />
      <circle cx="26" cy="28" r="2.8" fill="#2E251F" />
      <circle cx="38" cy="28" r="2.8" fill="#2E251F" />
      <circle cx="21" cy="33" r="2.2" fill="#DFAA90" opacity="0.65" />
      <circle cx="43" cy="33" r="2.2" fill="#DFAA90" opacity="0.65" />
      <path d="M25.5 35.5c2 3 11 3 13 0" stroke="#C26743" strokeWidth="3" strokeLinecap="round" />
      <circle cx="46" cy="16" r="5" fill="#E7C77A" />
    </svg>
  );
}
