export type PlanVariant = 'wedding' | 'concert' | 'gala' | 'bazaar'

const COLS = [235, 315, 395, 605, 685, 765]
const ROWS = [222, 300, 378, 456]
const POLES = [140, 260, 380, 500, 620, 740, 860]

function Table({ x, y }: { x: number; y: number }) {
  return (
    <g>
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2
        return (
          <circle
            key={i}
            cx={(x + Math.cos(a) * 29).toFixed(1)}
            cy={(y + Math.sin(a) * 29).toFixed(1)}
            r="4.5"
            fill="#fff"
            stroke="#30343B"
            strokeWidth=".8"
          />
        )
      })}
      <circle cx={x} cy={y} r="20" fill="#fff" stroke="#30343B" strokeWidth="1" />
    </g>
  )
}

function BlueprintFrame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 1000 560" role="img" aria-label={label}>
      <defs>
        <pattern id="vp-dots" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".9" fill="#D8DAD3" />
        </pattern>
        <pattern id="vp-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V6" stroke="#2F5BEA" strokeWidth="1.2" />
        </pattern>
      </defs>
      <rect width="1000" height="560" fill="url(#vp-dots)" />
      {children}
    </svg>
  )
}

function WeddingPlan() {
  return (
    <BlueprintFrame label="Denah tenda roder 20 kali 30 meter dengan panggung, 24 meja bundar, meja prasmanan, dan jalur karpet ke pintu masuk">
      <g stroke="#9A9EA5" strokeWidth=".8">
        <path d="M140 28H860M140 22V34M860 22V34" />
        <path d="M108 52V528M102 52H114M102 528H114" />
      </g>
      <rect x="474" y="16" width="52" height="16" fill="#FCFCFA" />
      <text x="500" y="28" textAnchor="middle">30 m</text>
      <text x="0" y="0" textAnchor="middle" transform="translate(98 290) rotate(-90)">20 m</text>
      <rect x="140" y="52" width="720" height="476" fill="#FCFCFA" stroke="#23272E" strokeWidth="1.4" />
      <rect x="148" y="60" width="704" height="460" fill="none" stroke="#23272E" strokeWidth=".7" />
      <path d="M140 52H860" stroke="#2F5BEA" strokeWidth="3" />
      <rect x="468" y="518" width="64" height="14" fill="#FCFCFA" />
      <path d="M470 528V498A30 30 0 0 1 500 528M530 528V498A30 30 0 0 0 500 528" fill="none" stroke="#30343B" strokeWidth=".8" />
      {POLES.flatMap((x) =>
        [52, 528].map((y) => (
          <rect key={`${x}-${y}`} x={x - 7} y={y - 7} width="14" height="14" fill="url(#vp-hatch)" stroke="#2F5BEA" strokeWidth="1.2" />
        )),
      )}
      <rect x="380" y="70" width="240" height="88" fill="#EEF0F4" stroke="#23272E" strokeWidth="1" />
      <rect x="384" y="74" width="232" height="6" fill="#2F5BEA" />
      <path d="M488 158V170H512V158M488 164H512" fill="none" stroke="#30343B" strokeWidth=".8" />
      <text x="500" y="122" textAnchor="middle">Panggung 6 × 4 m</text>
      <text className="pl-s" x="388" y="150">01</text>
      <rect x="486" y="172" width="28" height="346" fill="#F6DEDB" stroke="#D93636" strokeWidth=".7" strokeDasharray="4 3" />
      <rect x="160" y="230" width="26" height="232" fill="#fff" stroke="#23272E" strokeWidth="1" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="165" y={244 + i * 44} width="16" height="24" rx="3" fill="#EEF0F4" stroke="#30343B" strokeWidth=".7" />
      ))}
      <text className="pl-s" x="0" y="0" transform="translate(206 346) rotate(-90)" textAnchor="middle">03 Prasmanan</text>
      {COLS.flatMap((x) => ROWS.map((y) => <Table key={`${x}-${y}`} x={x} y={y} />))}
      <text className="pl-s" x="218" y="186">02 Area tamu</text>
      <text className="pl-s" x="500" y="552" textAnchor="middle">04 Pintu masuk</text>
      <text className="pl-s" x="878" y="290">Dinding PVC</text>
    </BlueprintFrame>
  )
}

function ConcertPlan() {
  return (
    <BlueprintFrame label="Denah konser musik lapangan dengan panggung utama 12 kali 8 meter, rigging truss, LED screen, barikade penonton, FOH, dan genset">
      {/* Dimensi area konser */}
      <g stroke="#9A9EA5" strokeWidth=".8">
        <path d="M130 28H870M130 22V34M870 22V34" />
        <path d="M100 52V528M94 52H106M94 528H106" />
      </g>
      <rect x="466" y="16" width="68" height="16" fill="#FCFCFA" />
      <text x="500" y="28" textAnchor="middle">45 m</text>
      <text x="0" y="0" textAnchor="middle" transform="translate(90 290) rotate(-90)">30 m</text>

      {/* Batas lapangan konser */}
      <rect x="130" y="52" width="740" height="476" fill="#FCFCFA" stroke="#23272E" strokeWidth="1.2" strokeDasharray="6 4" />

      {/* Panggung Utama 12 x 8 m + Sayap Sound System */}
      <rect x="330" y="70" width="340" height="122" fill="#EEF0F4" stroke="#23272E" strokeWidth="1.5" />
      {/* LED Screen belakang panggung */}
      <rect x="370" y="76" width="260" height="12" fill="#2F5BEA" />
      <text x="500" y="106" textAnchor="middle" fontSize="11" fill="#2F5BEA">LED Screen 8 × 4 m</text>
      {/* Rigging truss */}
      <rect x="330" y="70" width="340" height="122" fill="none" stroke="#2F5BEA" strokeWidth="2.5" />
      {[330, 443, 556, 656].map((x) => (
        <rect key={x} x={x} y="70" width="14" height="14" fill="url(#vp-hatch)" stroke="#2F5BEA" strokeWidth="1.2" />
      ))}
      <text x="500" y="146" textAnchor="middle">Panggung Utama 12 × 8 m</text>
      <text className="pl-s" x="340" y="182">01 Stage &amp; Truss</text>

      {/* Sayap Line Array Sound System Kiri & Kanan */}
      <rect x="266" y="88" width="52" height="72" fill="#fff" stroke="#23272E" strokeWidth="1.2" />
      <rect x="682" y="88" width="52" height="72" fill="#fff" stroke="#23272E" strokeWidth="1.2" />
      <circle cx="292" cy="112" r="10" fill="#EEF0F4" stroke="#23272E" />
      <circle cx="292" cy="138" r="10" fill="#EEF0F4" stroke="#23272E" />
      <circle cx="708" cy="112" r="10" fill="#EEF0F4" stroke="#23272E" />
      <circle cx="708" cy="138" r="10" fill="#EEF0F4" stroke="#23272E" />
      <text className="pl-s" x="292" y="176" textAnchor="middle">Sound L</text>
      <text className="pl-s" x="708" y="176" textAnchor="middle">Sound R</text>

      {/* Barikade Pengaman & Jalur Kru */}
      <path d="M230 218H770" stroke="#D93636" strokeWidth="2.5" strokeDasharray="8 4" />
      <text className="pl-s" x="500" y="210" textAnchor="middle" fill="#D93636">02 Barikade &amp; Jalur Keamanan</text>

      {/* Area Penonton Festival */}
      <rect x="220" y="236" width="560" height="190" rx="10" fill="#F8F8F5" stroke="#D3D6CE" strokeWidth="1" />
      {Array.from({ length: 18 }, (_, i) => {
        const x = 252 + (i % 9) * 62
        const y = 268 + Math.floor(i / 9) * 44
        return <circle key={i} cx={x} cy={y} r="6" fill="none" stroke="#9A9EA5" strokeWidth="1" />
      })}
      <text x="500" y="365" textAnchor="middle">Area Penonton Festival (± 1.500 orang)</text>

      {/* FOH Mixer & Lighting Control */}
      <rect x="440" y="444" width="120" height="58" fill="#EEF0F4" stroke="#2F5BEA" strokeWidth="1.4" />
      <text x="500" y="472" textAnchor="middle">FOH Sound</text>
      <text className="pl-s" x="500" y="490" textAnchor="middle">03 Mixer &amp; Lighting</text>

      {/* Area Genset & Backstage */}
      <rect x="148" y="72" width="90" height="64" fill="#fff" stroke="#23272E" strokeWidth="1" />
      <text className="pl-s" x="193" y="108" textAnchor="middle">Genset 3×20kVA</text>
      <rect x="762" y="72" width="90" height="64" fill="#fff" stroke="#23272E" strokeWidth="1" />
      <text className="pl-s" x="807" y="108" textAnchor="middle">Backstage</text>

      {/* Pintu Masuk Penonton */}
      <path d="M260 528H340M660 528H740" stroke="#D93636" strokeWidth="3" />
      <text className="pl-s" x="300" y="550" textAnchor="middle">04 Gate Masuk A</text>
      <text className="pl-s" x="700" y="550" textAnchor="middle">05 Gate Masuk B</text>
    </BlueprintFrame>
  )
}

function GalaPlan() {
  return (
    <BlueprintFrame label="Denah gala dinner perusahaan untuk 300 tamu dengan layar LED lebar, panggung penghargaan, dan meja bundar VIP">
      <g stroke="#9A9EA5" strokeWidth=".8">
        <path d="M140 28H860M140 22V34M860 22V34" />
        <path d="M108 52V528M102 52H114M102 528H114" />
      </g>
      <rect x="474" y="16" width="52" height="16" fill="#FCFCFA" />
      <text x="500" y="28" textAnchor="middle">35 m</text>
      <text x="0" y="0" textAnchor="middle" transform="translate(98 290) rotate(-90)">25 m</text>

      <rect x="140" y="52" width="720" height="476" fill="#FCFCFA" stroke="#23272E" strokeWidth="1.4" />
      {/* Panggung Gala & LED Lebar */}
      <rect x="310" y="68" width="380" height="90" fill="#EEF0F4" stroke="#23272E" strokeWidth="1.2" />
      <rect x="340" y="74" width="320" height="10" fill="#2F5BEA" />
      <rect x="486" y="132" width="28" height="20" fill="#fff" stroke="#23272E" strokeWidth="1" />
      <text x="500" y="114" textAnchor="middle">Panggung &amp; LED 6 × 4 m</text>
      <text className="pl-s" x="320" y="148">01 Panggung &amp; Podium</text>

      {/* Meja VIP Depan */}
      {[275, 425, 575, 725].map((x) => (
        <Table key={`vip-${x}`} x={x} y={214} />
      ))}
      <text className="pl-s" x="500" y="262" textAnchor="middle" fill="#2F5BEA">02 Barisan Meja VIP / Direksi</text>

      {/* Meja Tamu Gala */}
      {[235, 340, 445, 555, 660, 765].flatMap((x) =>
        [314, 396, 474].map((y) => <Table key={`g-${x}-${y}`} x={x} y={y} />),
      )}

      {/* Jalur Karpet & Booth Foto */}
      <rect x="486" y="274" width="28" height="254" fill="#F6DEDB" stroke="#D93636" strokeWidth=".7" strokeDasharray="4 3" />
      <rect x="156" y="74" width="90" height="44" fill="#fff" stroke="#23272E" strokeWidth="1" />
      <text className="pl-s" x="201" y="100" textAnchor="middle">Photo Booth</text>
      <rect x="754" y="74" width="90" height="44" fill="#fff" stroke="#23272E" strokeWidth="1" />
      <text className="pl-s" x="799" y="100" textAnchor="middle">FOH Lighting</text>
      <text className="pl-s" x="500" y="552" textAnchor="middle">03 Pintu Masuk &amp; Registrasi</text>
    </BlueprintFrame>
  )
}

function BazaarPlan() {
  return (
    <BlueprintFrame label="Denah pameran dan bazar UMKM dengan 40 booth tenda bazar 3 kali 3 meter, jalur pengunjung berkarpet, dan genset">
      <g stroke="#9A9EA5" strokeWidth=".8">
        <path d="M130 28H870M130 22V34M870 22V34" />
        <path d="M100 52V528M94 52H106M94 528H106" />
      </g>
      <rect x="466" y="16" width="68" height="16" fill="#FCFCFA" />
      <text x="500" y="28" textAnchor="middle">40 m</text>
      <text x="0" y="0" textAnchor="middle" transform="translate(90 290) rotate(-90)">30 m</text>

      <rect x="130" y="52" width="740" height="476" fill="#FCFCFA" stroke="#23272E" strokeWidth="1.2" />

      {/* Panggung Mini / Info di Atas */}
      <rect x="370" y="68" width="260" height="58" fill="#EEF0F4" stroke="#23272E" strokeWidth="1.1" />
      <text x="500" y="102" textAnchor="middle">Area Info &amp; Mini Stage</text>

      {/* Jalur Pengunjung Berkarpet */}
      <rect x="275" y="144" width="60" height="364" fill="#F6DEDB" stroke="#D93636" strokeWidth=".7" strokeDasharray="4 3" />
      <rect x="665" y="144" width="60" height="364" fill="#F6DEDB" stroke="#D93636" strokeWidth=".7" strokeDasharray="4 3" />
      <text className="pl-s" x="305" y="330" textAnchor="middle" transform="rotate(-90 305 330)">Jalur Pengunjung</text>
      <text className="pl-s" x="695" y="330" textAnchor="middle" transform="rotate(-90 695 330)">Jalur Pengunjung</text>

      {/* Deretan Booth Tenda Bazar 3x3 m */}
      {[155, 365, 515, 755].flatMap((x) =>
        [156, 224, 292, 360, 428].map((y) => (
          <g key={`bz-${x}-${y}`}>
            <rect x={x} y={y} width="90" height="54" fill="#fff" stroke="#2F5BEA" strokeWidth="1.2" />
            <line x1={x} y1={y} x2={x + 90} y2={y + 54} stroke="#D8DAD3" strokeWidth=".8" />
            <line x1={x + 90} y1={y} x2={x} y2={y + 54} stroke="#D8DAD3" strokeWidth=".8" />
          </g>
        )),
      )}
      <text className="pl-s" x="500" y="512" textAnchor="middle">01 Deretan 40 Booth Tenda Bazar (3 × 3 m) + Meja &amp; Kursi</text>

      {/* Genset */}
      <rect x="155" y="70" width="90" height="46" fill="#EEF0F4" stroke="#23272E" strokeWidth="1" />
      <text className="pl-s" x="200" y="97" textAnchor="middle">Genset Utama</text>
    </BlueprintFrame>
  )
}

export function VenuePlan({ variant = 'wedding' }: { variant?: PlanVariant }) {
  if (variant === 'concert') return <ConcertPlan />
  if (variant === 'gala') return <GalaPlan />
  if (variant === 'bazaar') return <BazaarPlan />
  return <WeddingPlan />
}
