const tubes = [
  { x: 392, cap: '#0088cc', fill: '#a0002c', level: 352 },
  { x: 434, cap: '#e9b44c', fill: '#e8c98a', level: 366 },
  { x: 476, cap: '#0088cc', fill: '#a0002c', level: 344 },
  { x: 518, cap: '#4f9d77', fill: '#a0002c', level: 372 },
  { x: 560, cap: '#e9b44c', fill: '#e8c98a', level: 356 },
];

/* Benchtop analyser and a rack of sample tubes, lit from the upper left. */
export default function LabIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 520" className={className} aria-hidden="true">
      <circle cx="330" cy="270" r="250" fill="#94122f" />
      <rect x="-700" y="462" width="2000" height="58" fill="#600018" />
      <path d="M60 462H640L640 480H110Z" fill="#480012" />

      {/* analyser */}
      <path d="M52 128q0-28 28-28H322q28 0 28 28V462H52Z" fill="#f4f8fb" />
      <path d="M306 100h16q28 0 28 28V462H306Z" fill="#c3d3df" />
      <path d="M52 128q0-28 28-28H322q28 0 28 28v14H52Z" fill="#fff" />
      <rect x="52" y="142" width="298" height="5" fill="#a9bdcc" />
      <rect x="80" y="172" width="200" height="124" rx="10" fill="#002244" />
      <rect x="88" y="180" width="184" height="108" rx="5" fill="#003366" />
      <path d="M100 248h32l10-32 16 52 13-36 8 16h79" fill="none" stroke="#cfeaf7" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M100 198h54" stroke="#6fbfe3" strokeWidth="6" strokeLinecap="round" />
      <rect x="80" y="322" width="200" height="96" rx="10" fill="#8fa7b8" />
      <path d="M80 332q0-10 10-10H270q10 0 10 10v10H80Z" fill="#6d8799" />
      {[104, 146, 188, 230].map((x) => (
        <g key={x}>
          <rect x={x} y="352" width="24" height="66" fill="#eaf5fb" />
          <rect x={x} y="378" width="24" height="40" fill="#a0002c" />
          <rect x={x - 3} y="342" width="30" height="16" rx="4" fill="#0088cc" />
        </g>
      ))}
      <rect x="80" y="416" width="200" height="10" rx="3" fill="#dbe6ed" />
      <circle cx="328" cy="190" r="9" fill="#4f9d77" />
      <rect x="319" y="216" width="18" height="44" rx="5" fill="#8fa7b8" />
      <rect x="52" y="446" width="298" height="16" fill="#8fa7b8" />

      {/* sample tubes */}
      {tubes.map((t) => (
        <g key={t.x}>
          <path d={`M${t.x} 290h28v136a14 14 0 0 1-28 0Z`} fill="#eaf5fb" />
          <path d={`M${t.x} ${t.level}h28V426a14 14 0 0 1-28 0Z`} fill={t.fill} />
          <rect x={t.x + 5} y="300" width="5" height="120" rx="2.5" fill="#fff" opacity=".6" />
          <rect x={t.x - 4} y="266" width="36" height="32" rx="6" fill={t.cap} />
          <path d={`M${t.x + 20} 266h6q6 0 6 6v20q0 6-6 6h-6Z`} fill="#002244" opacity=".25" />
        </g>
      ))}
      <rect x="374" y="318" width="232" height="18" rx="4" fill="#0a4a86" />
      <rect x="374" y="398" width="232" height="64" rx="6" fill="#003366" />
      <path d="M374 404q0-6 6-6H600q6 0 6 6v6H374Z" fill="#0a4a86" />
      <path d="M374 330h12v76h-12ZM594 330h12v76h-12Z" fill="#002244" />
    </svg>
  );
}
