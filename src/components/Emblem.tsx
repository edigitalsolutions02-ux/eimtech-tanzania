export function TcraEmblem({ className = 'h-12 w-12' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer institutional seal ring */}
      <circle cx="32" cy="32" r="30" fill="#0B4DA2" stroke="#F4B400" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="25" fill="#0B3E87" stroke="#ffffff" strokeWidth="0.8" strokeOpacity="0.3" />

      {/* National shield inspired by official Tanzanian heraldic colors */}
      <path
        d="M21 17h22v16c0 9.5-5.8 14.8-11 17-5.2-2.2-11-7.5-11-17V17z"
        fill="#FFFFFF"
        stroke="#F4B400"
        strokeWidth="1.5"
      />
      {/* Quadrant fills reflecting Tanzania national palette */}
      <clipPath id="tcraShieldClip">
        <path d="M22.5 18.5h19v14.2c0 8.2-4.8 12.8-9.5 14.8-4.7-2-9.5-6.6-9.5-14.8V18.5z" />
      </clipPath>
      <g clipPath="url(#tcraShieldClip)">
        <rect x="20" y="18" width="24" height="8" fill="#F4B400" />
        <rect x="20" y="26" width="24" height="8" fill="#0F172A" />
        <rect x="20" y="34" width="24" height="15" fill="#1256B5" />
        <path d="M20 42 L44 26" stroke="#1EB53A" strokeWidth="5" />
        {/* Stylized telecommunications signal arcs */}
        <path d="M26 30.5a8.5 8.5 0 0 1 12 0" stroke="#FFD11A" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M28.5 33.5a5 5 0 0 1 7 0" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <circle cx="32" cy="36.5" r="2" fill="#FFD11A" />
      </g>

      {/* Stylized torch crest above shield */}
      <path d="M32 10l2.2 4.4-2.2 1.6-2.2-1.6L32 10z" fill="#FFD11A" />
      {/* Base signal wings */}
      <path d="M14 34c2 8 8 14 18 17 10-3 16-9 18-17" stroke="#FFD11A" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

export function IsoBadge({ label, dark = false }: { label: string; dark?: boolean }) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 px-3 py-1.5 rounded border text-xs font-medium whitespace-nowrap ${
        dark
          ? 'border-white/25 bg-white/10 text-white'
          : 'border-[#0B4DA2]/20 bg-[#EAF2FC] text-[#0B4DA2]'
      }`}
    >
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
        <circle
          cx="12"
          cy="12"
          r="9.5"
          stroke={dark ? '#FFD11A' : '#0B4DA2'}
          strokeWidth="1.8"
        />
        <path
          d="M8.5 12.5l2.2 2.2 4.8-5.2"
          stroke={dark ? '#FFD11A' : '#00A35A'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-mono tracking-tight">{label}</span>
    </div>
  );
}

export function TanzaniaRibbon() {
  return <div className="tanzania-ribbon w-full" aria-hidden="true" />;
}
