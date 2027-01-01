/** Lanskap perbukitan hijau di belakang hero (ilustrasi, bukan foto). Butiran halus dibuat dengan filter noise. */
export function Landscape() {
  return (
    <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="ls-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4F3EF" /><stop offset=".55" stopColor="#E8EBE1" /><stop offset="1" stopColor="#DDE3D2" /></linearGradient>
        <linearGradient id="ls-h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CBD4BA" /><stop offset="1" stopColor="#B4C19B" /></linearGradient>
        <linearGradient id="ls-h2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ADBF82" /><stop offset="1" stopColor="#869F55" /></linearGradient>
        <linearGradient id="ls-h3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8BA55A" /><stop offset="1" stopColor="#62803A" /></linearGradient>
        <linearGradient id="ls-h4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6F8E43" /><stop offset="1" stopColor="#4B6927" /></linearGradient>
        <radialGradient id="ls-sun" cx=".78" cy=".35" r=".6"><stop offset="0" stopColor="#fff" stopOpacity=".45" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <filter id="ls-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer><feFuncA type="table" tableValues="0 .16" /></feComponentTransfer>
        </filter>
      </defs>
      <rect width="1600" height="1000" fill="url(#ls-sky)" />
      <path d="M0 390C200 340 420 310 640 338S1080 410 1300 338 1520 296 1600 306V1000H0Z" fill="url(#ls-h1)" />
      <path d="M0 480C260 410 540 390 800 440S1220 530 1600 410V1000H0Z" fill="url(#ls-h2)" />
      <path d="M0 600C300 520 620 530 920 610S1370 720 1600 660V1000H0Z" fill="url(#ls-h3)" />
      <path d="M0 780C390 710 790 740 1190 810S1500 860 1600 840V1000H0Z" fill="url(#ls-h4)" />
      <path d="M0 480C260 410 540 390 800 440" fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="3" />
      <path d="M920 610C1070 652 1230 700 1370 712" fill="none" stroke="#fff" strokeOpacity=".2" strokeWidth="3" />
      <rect width="1600" height="1000" fill="url(#ls-sun)" />
      <rect width="1600" height="1000" filter="url(#ls-grain)" />
    </svg>
  )
}
