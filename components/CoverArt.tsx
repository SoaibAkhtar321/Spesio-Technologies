import type { Project } from '@/src/content/site';

/**
 * Drawn cover art for each project, no stock or AI imagery.
 * Each motif hints at the product: a map grid, a pickup queue, embroidery, chat and calls.
 */
export function CoverArt({ project }: { project: Project }) {
  const [accent, deep] = project.hue;
  const id = project.slug;
  return (
    <div className="art" style={{ background: deep }}>
      <svg
        viewBox="0 0 800 620"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={`Illustration for ${project.name}, ${project.type.toLowerCase()} for ${project.category.toLowerCase()}`}
      >
        <defs>
          <radialGradient id={`g-${id}`} cx="70%" cy="30%" r="75%">
            <stop offset="0" stopColor={accent} stopOpacity="0.35" />
            <stop offset="0.6" stopColor={accent} stopOpacity="0.05" />
            <stop offset="1" stopColor={deep} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="800" height="620" fill={`url(#g-${id})`} />
        {project.motif === 'map' && <MapMotif accent={accent} />}
        {project.motif === 'queue' && <QueueMotif accent={accent} />}
        {project.motif === 'thread' && <ThreadMotif accent={accent} />}
        {project.motif === 'chat' && <ChatMotif accent={accent} />}
        {project.motif === 'academy' && <AcademyMotif accent={accent} />}
        {project.motif === 'marketplace' && <MarketplaceMotif accent={accent} />}
      </svg>
    </div>
  );
}

function ChatMotif({ accent }: { accent: string }) {
  const wave = [14, 24, 34, 20, 38, 28, 16, 30, 22, 12];
  return (
    <g>
      {[250, 190, 130].map((r, i) => (
        <circle
          key={r}
          cx="230"
          cy="310"
          r={r}
          fill="none"
          stroke="#efece6"
          strokeOpacity={0.07 + i * 0.03}
          strokeDasharray="4 8"
        />
      ))}

      <rect x="430" y="64" width="246" height="492" rx="34" fill="#120e0b" stroke="#efece6" strokeOpacity="0.22" />
      <rect x="513" y="84" width="80" height="8" rx="4" fill="#efece6" fillOpacity="0.18" />

      <circle cx="476" cy="134" r="18" fill={accent} fillOpacity="0.28" stroke={accent} strokeOpacity="0.8" />
      <circle cx="476" cy="134" r="7" fill={accent} />
      <rect x="506" y="124" width="92" height="9" rx="4.5" fill="#efece6" fillOpacity="0.72" />
      <rect x="506" y="140" width="58" height="7" rx="3.5" fill="#efece6" fillOpacity="0.26" />

      <rect x="454" y="182" width="154" height="54" rx="16" fill="#efece6" fillOpacity="0.09" />
      <rect x="470" y="198" width="114" height="8" rx="4" fill="#efece6" fillOpacity="0.55" />
      <rect x="470" y="214" width="76" height="8" rx="4" fill="#efece6" fillOpacity="0.28" />

      <rect x="502" y="254" width="150" height="54" rx="16" fill={accent} fillOpacity="0.9" />
      <rect x="518" y="270" width="108" height="8" rx="4" fill="#120e0b" fillOpacity="0.82" />
      <rect x="518" y="286" width="68" height="8" rx="4" fill="#120e0b" fillOpacity="0.45" />

      <rect x="454" y="328" width="176" height="54" rx="16" fill="#efece6" fillOpacity="0.09" stroke={accent} strokeOpacity="0.35" />
      <circle cx="480" cy="355" r="13" fill={accent} />
      <path d="M477 349 L487 355 L477 361 Z" fill="#120e0b" />
      {wave.map((h, i) => (
        <rect
          key={i}
          x={504 + i * 11}
          y={355 - h / 2}
          width="5"
          height={h}
          rx="2.5"
          fill={i < 5 ? accent : '#efece6'}
          fillOpacity={i < 5 ? 0.95 : 0.3}
        />
      ))}

      <rect x="454" y="406" width="198" height="72" rx="16" fill="#efece6" fillOpacity="0.05" stroke="#efece6" strokeOpacity="0.16" />
      <rect x="470" y="422" width="46" height="40" rx="10" fill={accent} fillOpacity="0.22" stroke={accent} strokeOpacity="0.7" />
      <rect x="528" y="428" width="96" height="8" rx="4" fill="#efece6" fillOpacity="0.6" />
      <rect x="528" y="444" width="64" height="7" rx="3.5" fill={accent} fillOpacity="0.8" />

      <g transform="translate(178 265)">
        <circle r="44" fill={accent} fillOpacity="0.16" stroke={accent} strokeOpacity="0.65" />
        <circle r="14" fill={accent} />
      </g>
      <g transform="translate(292 365)">
        <circle r="36" fill="#87A96B" fillOpacity="0.16" stroke="#87A96B" strokeOpacity="0.65" />
        <circle r="11" fill="#87A96B" />
      </g>
      <path d="M214 294 Q 260 320 264 338" stroke="#efece6" strokeOpacity="0.45" strokeDasharray="3 6" fill="none" />
    </g>
  );
}

function MapMotif({ accent }: { accent: string }) {
  const lines = [];
  for (let i = 0; i < 18; i++) {
    lines.push(
      <path
        key={`h${i}`}
        d={`M-20 ${40 + i * 36} Q 400 ${20 + i * 36 + Math.sin(i) * 30} 820 ${50 + i * 36}`}
        stroke="#efece6"
        strokeOpacity="0.09"
        fill="none"
      />,
    );
  }
  for (let i = 0; i < 22; i++) {
    lines.push(
      <path
        key={`v${i}`}
        d={`M${i * 40} -20 Q ${i * 40 + Math.cos(i) * 24} 310 ${i * 40 - 10} 640`}
        stroke="#efece6"
        strokeOpacity="0.07"
        fill="none"
      />,
    );
  }
  const plots = [
    [470, 170, 120, 80],
    [600, 250, 90, 110],
    [420, 280, 150, 70],
    [540, 380, 110, 90],
  ];
  return (
    <g>
      {lines}
      {plots.map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} fill={accent} fillOpacity={0.08 + i * 0.05} stroke={accent} strokeOpacity="0.8" />
      ))}
      {[
        [530, 210],
        [645, 305],
        [495, 315],
        [595, 425],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r="16" fill={accent} fillOpacity="0.2" />
          <circle r="6" fill={accent} />
        </g>
      ))}
    </g>
  );
}

function QueueMotif({ accent }: { accent: string }) {
  const slots = ['12:00', '12:15', '12:30', '12:45', '13:00'];
  return (
    <g fontFamily="JetBrains Mono, monospace">
      <rect x="430" y="70" width="230" height="470" rx="34" fill="#0b0b0c" stroke="#efece6" strokeOpacity="0.2" />
      <rect x="500" y="88" width="90" height="10" rx="5" fill="#efece6" fillOpacity="0.15" />
      {slots.map((s, i) => (
        <g key={s} transform={`translate(452 ${130 + i * 74})`}>
          <rect width="186" height="58" rx="12" fill={i === 1 ? accent : '#efece6'} fillOpacity={i === 1 ? 1 : 0.06} />
          <text x="16" y="35" fontSize="15" fill={i === 1 ? '#0b0b0c' : '#efece6'} fillOpacity={i === 1 ? 1 : 0.6}>
            {s}
          </text>
          <rect x="96" y="25" width="74" height="8" rx="4" fill={i === 1 ? '#0b0b0c' : '#efece6'} fillOpacity={0.25} />
          <rect x="96" y="25" width={[60, 74, 44, 22, 10][i]} height="8" rx="4" fill={i === 1 ? '#0b0b0c' : accent} fillOpacity={0.8} />
        </g>
      ))}
      {Array.from({ length: 9 }).map((_, i) => (
        <circle key={i} cx={120 + i * 34} cy={340} r="9" fill={accent} fillOpacity={1 - i * 0.1} />
      ))}
      <path d="M80 340 H 420" stroke={accent} strokeOpacity="0.25" strokeDasharray="2 8" />
    </g>
  );
}

function ThreadMotif({ accent }: { accent: string }) {
  const petals = Array.from({ length: 12 });
  return (
    <g transform="translate(560 270)">
      {[200, 150, 100].map((r, k) => (
        <circle key={r} r={r} fill="none" stroke={accent} strokeOpacity={0.15 + k * 0.1} strokeDasharray="3 7" />
      ))}
      {petals.map((_, i) => (
        <path
          key={i}
          transform={`rotate(${i * 30})`}
          d="M0 0 C 30 -40, 30 -100, 0 -130 C -30 -100, -30 -40, 0 0 Z"
          fill="none"
          stroke={accent}
          strokeOpacity="0.85"
          strokeDasharray="4 5"
        />
      ))}
      <circle r="16" fill={accent} />
      <g>
        {petals.map((_, i) => (
          <circle key={i} cx={Math.cos((i * Math.PI) / 6) * 175} cy={Math.sin((i * Math.PI) / 6) * 175} r="4" fill={accent} />
        ))}
      </g>
    </g>
  );
}

function AcademyMotif({ accent }: { accent: string }) {
  return (
    <g>
      {[240, 180, 120].map((r, i) => (
        <circle
          key={r}
          cx="540"
          cy="310"
          r={r}
          fill="none"
          stroke={accent}
          strokeOpacity={0.12 + i * 0.08}
          strokeDasharray="4 8"
        />
      ))}
      <rect x="420" y="190" width="240" height="240" rx="22" fill="#091942" stroke={accent} strokeOpacity="0.65" />
      <rect x="454" y="232" width="172" height="14" rx="7" fill={accent} fillOpacity="0.85" />
      <rect x="454" y="264" width="132" height="10" rx="5" fill="#efece6" fillOpacity="0.45" />
      <rect x="454" y="288" width="154" height="10" rx="5" fill="#efece6" fillOpacity="0.28" />
      <rect x="454" y="328" width="76" height="30" rx="8" fill={accent} fillOpacity="0.9" />
      <rect x="542" y="328" width="84" height="30" rx="8" fill="#efece6" fillOpacity="0.14" stroke="#efece6" strokeOpacity="0.3" />
    </g>
  );
}

function MarketplaceMotif({ accent }: { accent: string }) {
  const tiles = [
    [400, 150], [532, 150],
    [400, 270], [532, 270],
    [400, 390], [532, 390],
  ];
  return (
    <g>
      {[260, 195, 130].map((r, i) => (
        <circle
          key={r}
          cx="526"
          cy="320"
          r={r}
          fill="none"
          stroke={accent}
          strokeOpacity={0.12 + i * 0.06}
          strokeDasharray="4 8"
        />
      ))}
      {tiles.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect
            width="116"
            height="102"
            rx="14"
            fill="#122c22"
            stroke={accent}
            strokeOpacity={i === 0 || i === 5 ? 0.85 : 0.4}
          />
          <rect x="14" y="16" width="38" height="38" rx="8" fill={accent} fillOpacity={0.22 + (i % 3) * 0.14} />
          <rect x="14" y="66" width="80" height="8" rx="4" fill="#efece6" fillOpacity="0.65" />
          <rect x="14" y="82" width="52" height="6" rx="3" fill={accent} fillOpacity="0.7" />
        </g>
      ))}
      <path d="M120 310 H380" stroke={accent} strokeOpacity="0.28" strokeDasharray="3 7" />
      <circle cx="170" cy="310" r="24" fill={accent} fillOpacity="0.16" stroke={accent} strokeOpacity="0.7" />
      <circle cx="170" cy="310" r="8" fill={accent} />
    </g>
  );
}
