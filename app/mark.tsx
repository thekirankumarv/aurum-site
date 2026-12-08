export function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" aria-hidden>
      <defs>
        <linearGradient id="mark" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#FBE7B0" />
          <stop offset="0.45" stopColor="#E5C07B" />
          <stop offset="1" stopColor="#B9862C" />
        </linearGradient>
      </defs>
      <path d="M120 416 L256 96 L392 416" fill="none" stroke="url(#mark)" strokeWidth={56} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M190 318 L236 280 L272 304 L364 212" fill="none" stroke="#FFF1CC" strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={364} cy={212} r={22} fill="#FFF1CC" />
    </svg>
  );
}
