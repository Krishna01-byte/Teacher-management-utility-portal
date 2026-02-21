export function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background Circle */}
      <circle cx="20" cy="20" r="18" fill="#E0F2FE" />
      
      {/* Gradient def */}
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#7C3AED', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#3B82F6', stopOpacity: 1 }} />
        </linearGradient>
      </defs>

      {/* Book/Document shape - represents teaching */}
      <path
        d="M12 8C11.4477 8 11 8.44772 11 9V31C11 31.5523 11.4477 32 12 32H28C28.5523 32 29 31.5523 29 31V9C29 8.44772 28.5523 8 28 8H12Z"
        fill="url(#logoGradient)"
        opacity="0.8"
      />

      {/* Bookmark/Ribbon */}
      <rect x="24" y="8" width="3" height="16" fill="#A78BFA" opacity="0.9" />

      {/* Lines representing text/content */}
      <line x1="16" y1="14" x2="24" y2="14" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="16" y1="18" x2="24" y2="18" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="16" y1="22" x2="22" y2="22" stroke="white" strokeWidth="1.5" strokeLinecap="round" />

      {/* Apple/Inspiration symbol - small star */}
      <circle cx="20" cy="28" r="2" fill="white" />
    </svg>
  );
}
