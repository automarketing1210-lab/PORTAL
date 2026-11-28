const fs = require("fs");
const path = require("path");

const knownJpgMap = {
  // Existing first 12
  "neon-drift": "/covers/neon-drift.jpg",
  "skyline-raider": "/covers/skyline-raider.jpg",
  "prism-shift": "/covers/prism-shift.jpg",
  "hover-arena": "/covers/hover-arena.jpg",
  "strike-point": "/covers/strike-point-new.jpg",
  "turbo-league": "/covers/turbo-league-new.jpg",
  "block-bloom": "/covers/block-bloom-new.jpg",
  "zero-zone": "/covers/zero-zone-new.jpg",
  "circuit-sprint": "/covers/circuit-sprint.jpg",
  "portal-paws": "/covers/portal-paws.jpg",
  "goal-rush": "/covers/goal-rush.jpg",
  "pixel-frontier": "/covers/pixel-frontier.jpg",

  // Action 01-11
  "action-01": "/covers/neon-riptide.jpg",
  "action-02": "/covers/ember-vault.jpg",
  "action-03": "/covers/skyhook.jpg",
  "action-04": "/covers/mossblade.jpg",
  "action-05": "/covers/prismatic-siege.jpg",
  "action-06": "/covers/drifting-lantern.jpg",
  "action-07": "/covers/iron-garden.jpg",
  "action-08": "/covers/veil-runner.jpg",
  "action-09": "/covers/tideforge.jpg",
  "action-10": "/covers/solar-spiral.jpg",
  "action-11": "/covers/floral-contour.jpg",

  // Adventure
  "adventure-01": "/covers/tideglass-cartographer.jpg",
  "adventure-02": "/covers/ember-garden.jpg",
  "adventure-03": "/covers/lunar-nomad.jpg",
  "adventure-04": "/covers/echo-lantern.jpg",
  "adventure-05": "/covers/frostwind-kite.jpg",
  "adventure-06": "/covers/root-awakening.jpg",
  "adventure-07": "/covers/clockwork-tern.jpg",
  "adventure-08": "/covers/prismatic-vault.jpg",

  // Arcade
  "arcade-01": "/covers/cloud-courier.jpg",
  "arcade-02": "/covers/jelly-kingdom.jpg",
  "arcade-03": "/covers/quantum-dash.jpg",
  "arcade-04": "/covers/neon-pinball.jpg",
  "arcade-05": "/covers/chrono-leap.jpg",

  // Board
  "board-01": "/covers/copper-tide.jpg",
  "board-06": "/covers/moonlight-reaper.jpg",
  "board-07": "/covers/scrap-titan.jpg",
  "board-09": "/covers/whisper-falls.jpg",
  "board-10": "/covers/astral-forge.jpg",

  // Card
  "card-08": "/covers/star-loom.jpg",
  "card-10": "/covers/iron-citadel.jpg",
  "card-11": "/covers/chroma-beats.jpg",

  // Clicker
  "clicker-01": "/covers/mist-forge.jpg",
  "clicker-08": "/covers/rune-breaker.jpg",
  "clicker-11": "/covers/harvest-home.jpg",

  // Driving
  "driving-01": "/covers/solaris-drift.jpg",
  "driving-02": "/covers/shadow-shinobi.jpg",
  "driving-03": "/covers/hyper-loop.jpg",
  "driving-04": "/covers/sky-corsair.jpg",
  "driving-05": "/covers/dune-phantom.jpg",
  "driving-06": "/covers/storm-piercer.jpg",
  "driving-07": "/covers/turbo-wake.jpg",

  // IO
  "io-01": "/covers/moss-guardians.jpg",
  "io-05": "/covers/glitch-runner.jpg",
  "io-07": "/covers/crystal-hollow.jpg",
  "io-10": "/covers/coral-dominion.jpg",

  // Puzzle
  "puzzle-01": "/covers/spectral-tide.jpg",
  "puzzle-08": "/covers/gravity-vault.jpg",
  "puzzle-09": "/covers/neon-sprout.jpg",

  // Shooting
  "shooting-01": "/covers/void-miner.jpg",
  "shooting-05": "/covers/vortex-strike.jpg",
  "shooting-11": "/covers/nova-breaker.jpg",

  // Simulation
  "simulation-05": "/covers/nightfall-hunter.jpg",
  "simulation-07": "/covers/sky-mirage.jpg",
  "simulation-09": "/covers/lava-warden.jpg",
  "simulation-11": "/covers/moonpetal-farm.jpg",

  // Sports
  "sports-01": "/covers/neon-kites.jpg",
  "sports-04": "/covers/overdrive-rally.jpg",
  "sports-08": "/covers/cyber-ronin.jpg",

  // Strategy
  "strategy-01": "/covers/atlas-tides.jpg",
  "strategy-03": "/covers/dragon-siege.jpg",
  "strategy-06": "/covers/titan-tower.jpg",

  // Trivia
  "trivia-02": "/covers/shadow-velocity.jpg",
  "trivia-05": "/covers/mecha-rampage.jpg",
  "trivia-07": "/covers/rust-horizon.jpg",
  "trivia-11": "/covers/frostbite-peak.jpg",

  // Word
  "word-01": "/covers/mystic-grove.jpg",
  "word-06": "/covers/neon-blade-zero.jpg",
  "word-07": "/covers/relic-hunter.jpg",
  "word-09": "/covers/cosmic-alchemist.jpg",
  "word-11": "/covers/abyssal-echo.jpg",
  "word-12": "/covers/aero-blitz.jpg",
};

const categoryPalettes = {
  Экшен: {
    bg1: "#1a0812",
    bg2: "#2a0d1d",
    bg3: "#070409",
    prim: "#ff2a5f",
    sec: "#ff7300",
    badgeBg: "rgba(255,42,95,0.2)",
    glow: "#ff2a5f",
  },
  Приключения: {
    bg1: "#061a15",
    bg2: "#0d2b24",
    bg3: "#040c09",
    prim: "#10b981",
    sec: "#06b6d4",
    badgeBg: "rgba(16,185,129,0.2)",
    glow: "#10b981",
  },
  Аркадные: {
    bg1: "#190829",
    bg2: "#280d44",
    bg3: "#080314",
    prim: "#d946ef",
    sec: "#06b6d4",
    badgeBg: "rgba(217,70,239,0.2)",
    glow: "#d946ef",
  },
  Настольные: {
    bg1: "#1c120c",
    bg2: "#2d1a0f",
    bg3: "#0b0704",
    prim: "#f59e0b",
    sec: "#eab308",
    badgeBg: "rgba(245,158,11,0.2)",
    glow: "#f59e0b",
  },
  Карточные: {
    bg1: "#0f0f29",
    bg2: "#191845",
    bg3: "#060614",
    prim: "#6366f1",
    sec: "#a855f7",
    badgeBg: "rgba(99,102,241,0.2)",
    glow: "#6366f1",
  },
  Кликеры: {
    bg1: "#171808",
    bg2: "#272a0c",
    bg3: "#0a0a03",
    prim: "#84cc16",
    sec: "#eab308",
    badgeBg: "rgba(132,204,22,0.2)",
    glow: "#84cc16",
  },
  Гонки: {
    bg1: "#061321",
    bg2: "#0b2038",
    bg3: "#02070e",
    prim: "#06b6d4",
    sec: "#f43f5e",
    badgeBg: "rgba(6,182,212,0.2)",
    glow: "#06b6d4",
  },
  ".io": {
    bg1: "#071c1b",
    bg2: "#0d302f",
    bg3: "#020a09",
    prim: "#14b8a6",
    sec: "#84cc16",
    badgeBg: "rgba(20,184,166,0.2)",
    glow: "#14b8a6",
  },
  Головоломки: {
    bg1: "#130b24",
    bg2: "#20123e",
    bg3: "#06030d",
    prim: "#a855f7",
    sec: "#06b6d4",
    badgeBg: "rgba(168,85,247,0.2)",
    glow: "#a855f7",
  },
  Стрелялки: {
    bg1: "#1a1208",
    bg2: "#2b1c0b",
    bg3: "#0b0602",
    prim: "#f97316",
    sec: "#ef4444",
    badgeBg: "rgba(249,115,22,0.2)",
    glow: "#f97316",
  },
  Симуляторы: {
    bg1: "#081622",
    bg2: "#0d2438",
    bg3: "#03080e",
    prim: "#0ea5e9",
    sec: "#10b981",
    badgeBg: "rgba(14,165,233,0.2)",
    glow: "#0ea5e9",
  },
  Спорт: {
    bg1: "#071c14",
    bg2: "#0c2e21",
    bg3: "#020b08",
    prim: "#22c55e",
    sec: "#eab308",
    badgeBg: "rgba(34,197,94,0.2)",
    glow: "#22c55e",
  },
  Стратегии: {
    bg1: "#0a1324",
    bg2: "#11203d",
    bg3: "#04070e",
    prim: "#3b82f6",
    sec: "#f43f5e",
    badgeBg: "rgba(59,130,246,0.2)",
    glow: "#3b82f6",
  },
  Викторины: {
    bg1: "#190b24",
    bg2: "#29113b",
    bg3: "#09030e",
    prim: "#c084fc",
    sec: "#f59e0b",
    badgeBg: "rgba(192,132,252,0.2)",
    glow: "#c084fc",
  },
  Слова: {
    bg1: "#0b1c1c",
    bg2: "#123030",
    bg3: "#030c0c",
    prim: "#2dd4bf",
    sec: "#facc15",
    badgeBg: "rgba(45,212,191,0.2)",
    glow: "#2dd4bf",
  },
};

function escapeXml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getCenterpieceSvg(title, category, prim, sec) {
  const t = title.toLowerCase();

  // Wave / Sea / Island / Ocean
  if (
    t.includes("прилив") ||
    t.includes("риф") ||
    t.includes("остров") ||
    t.includes("мор") ||
    t.includes("вод") ||
    t.includes("течен")
  ) {
    return `
      <g transform="translate(600, 310)">
        <circle r="140" fill="none" stroke="${prim}" stroke-width="2" stroke-opacity="0.3" stroke-dasharray="10 6" />
        <circle r="115" fill="none" stroke="${sec}" stroke-width="3" stroke-opacity="0.5" />
        <path d="M-90,30 Q-45,-40 0,20 T90,20 T180,30" fill="none" stroke="${prim}" stroke-width="8" stroke-linecap="round" filter="url(#glow)" />
        <path d="M-80,60 Q-40,0 0,50 T80,50 T160,60" fill="none" stroke="${sec}" stroke-width="6" stroke-linecap="round" opacity="0.8" />
        <polygon points="0,-90 35,-20 85,-20 40,15 55,75 0,40 -55,75 -40,15 -85,-20 -35,-20" fill="none" stroke="${prim}" stroke-width="4" stroke-opacity="0.9" />
        <circle cx="0" cy="0" r="18" fill="${sec}" filter="url(#glow)" />
      </g>
    `;
  }

  // Garden / Moss / Tree / Forest / Seed
  if (
    t.includes("сад") ||
    t.includes("мох") ||
    t.includes("рощ") ||
    t.includes("корен") ||
    t.includes("семя") ||
    t.includes("спор") ||
    t.includes("кельп")
  ) {
    return `
      <g transform="translate(600, 310)">
        <circle r="130" fill="none" stroke="${prim}" stroke-width="2" stroke-opacity="0.4" stroke-dasharray="8 6" />
        <!-- Glowing Sacred Tree / Lotus -->
        <path d="M0,90 Q-20,20 -60,0 Q-20,-40 0,-100 Q20,-40 60,0 Q20,20 0,90 Z" fill="${prim}" fill-opacity="0.25" stroke="${prim}" stroke-width="5" filter="url(#glow)" />
        <path d="M0,70 Q-15,10 -40,-10 Q0,-50 0,-80 Q0,-50 40,-10 Q15,10 0,70 Z" fill="${sec}" fill-opacity="0.4" stroke="${sec}" stroke-width="3" />
        <circle cx="-50" cy="-30" r="12" fill="${sec}" filter="url(#glow)" />
        <circle cx="50" cy="-30" r="12" fill="${sec}" filter="url(#glow)" />
        <circle cx="0" cy="-105" r="14" fill="${prim}" filter="url(#glow)" />
        <line x1="0" y1="90" x2="0" y2="120" stroke="${prim}" stroke-width="6" stroke-linecap="round" />
      </g>
    `;
  }

  // Gear / Mechanism / Forge / Anvil / Clockwork
  if (
    t.includes("шестерен") ||
    t.includes("заводн") ||
    t.includes("кузн") ||
    t.includes("механич") ||
    t.includes("тягач") ||
    t.includes("суд")
  ) {
    return `
      <g transform="translate(600, 310)">
        <circle r="130" fill="none" stroke="${sec}" stroke-width="2" stroke-opacity="0.3" stroke-dasharray="12 8" />
        <!-- Gear outer -->
        <circle r="85" fill="none" stroke="${prim}" stroke-width="18" stroke-dasharray="26 18" stroke-linecap="butt" filter="url(#glow)" />
        <circle r="60" fill="none" stroke="${sec}" stroke-width="6" />
        <circle r="25" fill="${prim}" />
        <circle r="12" fill="#070409" />
        <!-- Cross arms -->
        <line x1="-50" y1="0" x2="50" y2="0" stroke="${sec}" stroke-width="6" />
        <line x1="0" y1="-50" x2="0" y2="50" stroke="${sec}" stroke-width="6" />
        <!-- Floating spark particles -->
        <polygon points="-80,-80 -70,-90 -60,-80 -70,-70" fill="${prim}" filter="url(#glow)" />
        <polygon points="90,-70 100,-80 110,-70 100,-60" fill="${sec}" filter="url(#glow)" />
        <polygon points="80,90 90,80 100,90 90,100" fill="${prim}" filter="url(#glow)" />
      </g>
    `;
  }

  // Lantern / Fire / Ember / Solar / Sun
  if (
    t.includes("фонар") ||
    t.includes("угл") ||
    t.includes("пепел") ||
    t.includes("солн") ||
    t.includes("плам") ||
    t.includes("искр") ||
    t.includes("кальдер")
  ) {
    return `
      <g transform="translate(600, 310)">
        <!-- Radial sun rays -->
        <circle r="140" fill="none" stroke="${prim}" stroke-width="3" stroke-opacity="0.3" stroke-dasharray="4 8" />
        <polygon points="0,-120 20,-30 110,0 20,30 0,120 -20,30 -110,0 -20,-30" fill="${prim}" fill-opacity="0.25" stroke="${prim}" stroke-width="4" filter="url(#glow)" />
        <!-- Flame core -->
        <path d="M0,60 C-40,60 -60,20 -30,-20 C-10,-50 0,-90 0,-90 C0,-90 10,-50 30,-20 C60,20 40,60 0,60 Z" fill="${sec}" fill-opacity="0.8" stroke="${prim}" stroke-width="5" filter="url(#glow)" />
        <circle cx="0" cy="15" r="22" fill="#ffffff" filter="url(#glow)" />
      </g>
    `;
  }

  // Cloud / Wing / Wind / Sky / Air
  if (
    t.includes("облак") ||
    t.includes("ветер") ||
    t.includes("крыл") ||
    t.includes("неб") ||
    t.includes("полет") ||
    t.includes("парус")
  ) {
    return `
      <g transform="translate(600, 310)">
        <ellipse cx="0" cy="0" rx="140" ry="90" fill="none" stroke="${prim}" stroke-width="2" stroke-opacity="0.3" stroke-dasharray="10 8" />
        <!-- Futuristic sleek wings -->
        <path d="M-130,-40 Q-50,-80 0,-20 Q50,-80 130,-40 Q70,40 0,15 Q-70,40 -130,-40 Z" fill="${prim}" fill-opacity="0.3" stroke="${prim}" stroke-width="6" filter="url(#glow)" />
        <path d="M-90,-10 Q-30,-40 0,0 Q30,-40 90,-10 Q40,30 0,10 Q-40,30 -90,-10 Z" fill="${sec}" fill-opacity="0.6" stroke="${sec}" stroke-width="4" />
        <!-- Arrow pointer -->
        <polygon points="0,-90 18,-40 -18,-40" fill="${sec}" filter="url(#glow)" />
        <circle cx="0" cy="5" r="16" fill="#ffffff" filter="url(#glow)" />
      </g>
    `;
  }

  // Moon / Astral / Star / Aurora / Night
  if (
    t.includes("лун") ||
    t.includes("звезд") ||
    t.includes("аврор") ||
    t.includes("ноч") ||
    t.includes("эхо") ||
    t.includes("мотылек")
  ) {
    return `
      <g transform="translate(600, 310)">
        <!-- Crescent & stars -->
        <circle r="130" fill="none" stroke="${prim}" stroke-width="2" stroke-opacity="0.3" stroke-dasharray="6 6" />
        <path d="M20,-90 A90,90 0 1 0 90,40 A75,75 0 1 1 20,-90 Z" fill="${prim}" fill-opacity="0.4" stroke="${prim}" stroke-width="6" filter="url(#glow)" />
        <!-- Diamond 4-point star -->
        <polygon points="55,-40 65,-25 80,-35 68,-10 80,15 58,5 45,25 45,-5 25,-15 45,-25" fill="${sec}" stroke="${sec}" stroke-width="3" filter="url(#glow)" />
        <circle cx="-50" cy="50" r="8" fill="${sec}" filter="url(#glow)" />
        <circle cx="-20" cy="-60" r="6" fill="${prim}" filter="url(#glow)" />
      </g>
    `;
  }

  // Crystal / Prism / Glass / Gem / Mirror
  if (
    t.includes("кристалл") ||
    t.includes("призм") ||
    t.includes("стекл") ||
    t.includes("зеркал") ||
    t.includes("рубин") ||
    t.includes("жемчуж")
  ) {
    return `
      <g transform="translate(600, 310)">
        <polygon points="0,-120 90,-40 70,80 -70,80 -90,-40" fill="none" stroke="${prim}" stroke-width="2" stroke-opacity="0.4" stroke-dasharray="10 5" />
        <!-- Faceted Prism -->
        <polygon points="0,-100 80,-30 60,70 -60,70 -80,-30" fill="${prim}" fill-opacity="0.25" stroke="${prim}" stroke-width="5" filter="url(#glow)" />
        <polygon points="0,-100 0,70 -60,70 -80,-30" fill="${sec}" fill-opacity="0.4" stroke="${sec}" stroke-width="3" />
        <polygon points="0,-100 50,0 0,70" fill="#ffffff" fill-opacity="0.3" stroke="${prim}" stroke-width="2" />
        <!-- Refraction laser line -->
        <line x1="-120" y1="0" x2="120" y2="0" stroke="${sec}" stroke-width="4" stroke-dasharray="14 8" filter="url(#glow)" />
      </g>
    `;
  }

  // Shooting / Volley / Shield / Target / Combat
  if (
    t.includes("залп") ||
    t.includes("пул") ||
    t.includes("снаряд") ||
    t.includes("вспышк") ||
    t.includes("контур") ||
    t.includes("груз") ||
    category === "Стрелялки"
  ) {
    return `
      <g transform="translate(600, 310)">
        <!-- Crosshair & Radar rings -->
        <circle r="120" fill="none" stroke="${prim}" stroke-width="2" stroke-opacity="0.3" stroke-dasharray="10 6" />
        <circle r="85" fill="none" stroke="${sec}" stroke-width="4" stroke-opacity="0.7" />
        <circle r="40" fill="none" stroke="${prim}" stroke-width="3" filter="url(#glow)" />
        <!-- Reticle cross lines -->
        <line x1="-135" y1="0" x2="-60" y2="0" stroke="${prim}" stroke-width="5" stroke-linecap="round" />
        <line x1="60" y1="0" x2="135" y2="0" stroke="${prim}" stroke-width="5" stroke-linecap="round" />
        <line x1="0" y1="-135" x2="0" y2="-60" stroke="${prim}" stroke-width="5" stroke-linecap="round" />
        <line x1="0" y1="60" x2="0" y2="135" stroke="${prim}" stroke-width="5" stroke-linecap="round" />
        <!-- Center laser dot -->
        <circle cx="0" cy="0" r="14" fill="${prim}" filter="url(#glow)" />
        <circle cx="0" cy="0" r="6" fill="#ffffff" />
      </g>
    `;
  }

  // Cards / Deck / Arcana
  if (
    category === "Карточные" ||
    t.includes("карт") ||
    t.includes("пакт") ||
    t.includes("колод") ||
    t.includes("парламент")
  ) {
    return `
      <g transform="translate(600, 310)">
        <circle r="130" fill="none" stroke="${prim}" stroke-width="2" stroke-opacity="0.3" stroke-dasharray="8 8" />
        <!-- Back card rotated left -->
        <rect x="-85" y="-95" width="110" height="160" rx="14" fill="#0c0d21" stroke="${sec}" stroke-width="3" stroke-opacity="0.6" transform="rotate(-15)" />
        <!-- Front card rotated right -->
        <rect x="-25" y="-85" width="110" height="160" rx="14" fill="#141538" stroke="${prim}" stroke-width="5" filter="url(#glow)" transform="rotate(12)" />
        <!-- Card Emblem -->
        <g transform="rotate(12) translate(30,-5)">
          <polygon points="0,-35 25,0 0,35 -25,0" fill="${prim}" filter="url(#glow)" />
          <circle cx="0" cy="0" r="10" fill="${sec}" />
        </g>
      </g>
    `;
  }

  // Board game / Dice / Chess
  if (
    category === "Настольные" ||
    t.includes("совет") ||
    t.includes("колодец") ||
    t.includes("маскарад")
  ) {
    return `
      <g transform="translate(600, 310)">
        <!-- D20 Isometric Die -->
        <polygon points="0,-110 95,-55 95,55 0,110 -95,55 -95,-55" fill="${prim}" fill-opacity="0.2" stroke="${prim}" stroke-width="5" filter="url(#glow)" />
        <line x1="0" y1="-110" x2="0" y2="110" stroke="${sec}" stroke-width="3" />
        <line x1="-95" y1="-55" x2="95" y2="55" stroke="${sec}" stroke-width="3" />
        <line x1="-95" y1="55" x2="95" y2="-55" stroke="${sec}" stroke-width="3" />
        <polygon points="0,-110 0,110 -95,55 -95,-55" fill="${prim}" fill-opacity="0.15" />
        <!-- Rune in center -->
        <circle cx="0" cy="0" r="28" fill="${sec}" fill-opacity="0.8" filter="url(#glow)" />
        <text x="0" y="8" fill="#000000" font-size="24" font-weight="900" text-anchor="middle">20</text>
      </g>
    `;
  }

  // Word / Glyph / Scroll / Book / Lexicon
  if (
    category === "Слова" ||
    t.includes("слов") ||
    t.includes("глиф") ||
    t.includes("букв") ||
    t.includes("стан") ||
    t.includes("осад")
  ) {
    return `
      <g transform="translate(600, 310)">
        <circle r="130" fill="none" stroke="${prim}" stroke-width="2" stroke-opacity="0.3" stroke-dasharray="10 6" />
        <!-- Open Mystic Tome / Glyph Scroll -->
        <path d="M-90,-60 Q-45,-40 0,-60 Q45,-40 90,-60 L90,60 Q45,80 0,60 Q-45,80 -90,60 Z" fill="${prim}" fill-opacity="0.25" stroke="${prim}" stroke-width="5" filter="url(#glow)" />
        <line x1="0" y1="-60" x2="0" y2="60" stroke="${sec}" stroke-width="4" />
        <!-- Glowing Runic Glyphs -->
        <text x="-45" y="-10" fill="${sec}" font-size="28" font-weight="bold" text-anchor="middle" filter="url(#glow)">А</text>
        <text x="-45" y="30" fill="${prim}" font-size="24" font-weight="bold" text-anchor="middle">Ω</text>
        <text x="45" y="-10" fill="${prim}" font-size="28" font-weight="bold" text-anchor="middle" filter="url(#glow)">Я</text>
        <text x="45" y="30" fill="${sec}" font-size="24" font-weight="bold" text-anchor="middle">✦</text>
        <!-- Magic Feather Quill -->
        <path d="M60,-80 Q85,-115 105,-125 Q95,-95 75,-65 Z" fill="${sec}" filter="url(#glow)" />
      </g>
    `;
  }

  // Sports / Sweep / Hoop / Ball / Challenge
  if (
    category === "Спорт" ||
    t.includes("свип") ||
    t.includes("подач") ||
    t.includes("спуск") ||
    t.includes("клюшк") ||
    t.includes("коньк")
  ) {
    return `
      <g transform="translate(600, 310)">
        <circle r="130" fill="none" stroke="${sec}" stroke-width="2" stroke-opacity="0.3" stroke-dasharray="8 6" />
        <!-- Kinetic dynamic sports emblem -->
        <circle cx="0" cy="0" r="75" fill="${prim}" fill-opacity="0.25" stroke="${prim}" stroke-width="6" filter="url(#glow)" />
        <path d="M-60,-45 Q0,-15 60,-45" fill="none" stroke="${sec}" stroke-width="5" stroke-linecap="round" />
        <path d="M-60,45 Q0,15 60,45" fill="none" stroke="${sec}" stroke-width="5" stroke-linecap="round" />
        <line x1="-75" y1="0" x2="75" y2="0" stroke="${sec}" stroke-width="5" />
        <!-- Velocity wings -->
        <polygon points="-110,-15 -75,-30 -85,0" fill="${prim}" filter="url(#glow)" />
        <polygon points="110,-15 75,-30 85,0" fill="${prim}" filter="url(#glow)" />
      </g>
    `;
  }

  // Strategy / Citadel / Caravan / Hive
  if (
    category === "Стратегии" ||
    t.includes("монахи") ||
    t.includes("союз") ||
    t.includes("улей") ||
    t.includes("пастух") ||
    t.includes("рубеж")
  ) {
    return `
      <g transform="translate(600, 310)">
        <circle r="130" fill="none" stroke="${prim}" stroke-width="2" stroke-opacity="0.3" stroke-dasharray="10 8" />
        <!-- Fortress Shield / Citadel Crest -->
        <polygon points="0,-100 85,-45 70,55 0,105 -70,55 -85,-45" fill="${prim}" fill-opacity="0.25" stroke="${prim}" stroke-width="6" filter="url(#glow)" />
        <!-- Bastion crenellation -->
        <path d="M-45,-40 L-45,-15 L-25,-15 L-25,-40 L-5,-40 L-5,-15 L15,-15 L15,-40 L35,-40 L35,-15 L45,-15 L45,-40" fill="none" stroke="${sec}" stroke-width="4" stroke-linejoin="round" />
        <polygon points="0,-10 25,25 0,60 -25,25" fill="${sec}" filter="url(#glow)" />
      </g>
    `;
  }

  // Default Arcade / Sci-Fi Emblem
  return `
    <g transform="translate(600, 310)">
      <circle r="130" fill="none" stroke="${prim}" stroke-width="2" stroke-opacity="0.3" stroke-dasharray="10 6" />
      <polygon points="0,-95 80,-45 80,45 0,95 -80,45 -80,-45" fill="${prim}" fill-opacity="0.25" stroke="${prim}" stroke-width="6" filter="url(#glow)" />
      <circle cx="0" cy="0" r="50" fill="${sec}" fill-opacity="0.4" stroke="${sec}" stroke-width="4" />
      <polygon points="0,-35 30,15 -30,15" fill="${prim}" filter="url(#glow)" />
      <circle cx="0" cy="3" r="10" fill="#ffffff" filter="url(#glow)" />
    </g>
  `;
}

function generateSvgCover(game) {
  const palette = categoryPalettes[game.category] || categoryPalettes["Экшен"];
  const titleEsc = escapeXml(game.title);
  const catEsc = escapeXml(game.category.toUpperCase());
  const year = game.year || 2026;
  const tagStr = escapeXml(
    (game.tags && game.tags.length
      ? game.tags.slice(0, 3).join(" · ")
      : game.category
    ).toUpperCase(),
  );

  const centerpiece = getCenterpieceSvg(game.title, game.category, palette.prim, palette.sec);

  // Background pattern choice
  const patterns = `
    <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
      <path d="M 60 0 L 0 0 0 60" fill="none" stroke="${palette.prim}" stroke-width="1" stroke-opacity="0.07" />
    </pattern>
    <pattern id="dots" width="40" height="40" patternUnits="userSpaceOnUse">
      <circle cx="20" cy="20" r="2" fill="${palette.sec}" fill-opacity="0.12" />
    </pattern>
  `;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750" width="1200" height="750">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${palette.bg1}" />
      <stop offset="50%" stop-color="${palette.bg2}" />
      <stop offset="100%" stop-color="${palette.bg3}" />
    </linearGradient>
    <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${palette.prim}" stop-opacity="0" />
      <stop offset="25%" stop-color="${palette.prim}" />
      <stop offset="75%" stop-color="${palette.sec}" />
      <stop offset="100%" stop-color="${palette.sec}" stop-opacity="0" />
    </linearGradient>
    <radialGradient id="glowSpot" cx="50%" cy="40%" r="55%">
      <stop offset="0%" stop-color="${palette.glow}" stop-opacity="0.32" />
      <stop offset="50%" stop-color="${palette.sec}" stop-opacity="0.1" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="vignette" cx="50%" cy="50%" r="70%">
      <stop offset="60%" stop-color="#000000" stop-opacity="0" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0.85" />
    </radialGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="8" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <filter id="shadow">
      <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#000000" flood-opacity="0.9" />
    </filter>
    ${patterns}
  </defs>

  <!-- Background base -->
  <rect width="1200" height="750" fill="url(#bgGrad)" />
  <rect width="1200" height="750" fill="url(#grid)" />
  <rect width="1200" height="750" fill="url(#dots)" />
  <rect width="1200" height="750" fill="url(#glowSpot)" />

  <!-- Diagonal speed streaks -->
  <line x1="0" y1="200" x2="1200" y2="350" stroke="${palette.prim}" stroke-width="1.5" stroke-opacity="0.15" />
  <line x1="0" y1="400" x2="1200" y2="550" stroke="${palette.sec}" stroke-width="1.5" stroke-opacity="0.12" />

  <!-- Tech framing border -->
  <rect x="25" y="25" width="1150" height="700" rx="16" fill="none" stroke="${palette.prim}" stroke-width="1.5" stroke-opacity="0.3" />
  <!-- Corner brackets -->
  <path d="M 25 65 L 25 25 L 65 25" fill="none" stroke="${palette.prim}" stroke-width="4" />
  <path d="M 1175 65 L 1175 25 L 1135 25" fill="none" stroke="${palette.prim}" stroke-width="4" />
  <path d="M 25 685 L 25 725 L 65 725" fill="none" stroke="${palette.prim}" stroke-width="4" />
  <path d="M 1175 685 L 1175 725 L 1135 725" fill="none" stroke="${palette.prim}" stroke-width="4" />

  <!-- Category Badge -->
  <g transform="translate(60, 65)">
    <rect width="170" height="34" rx="8" fill="${palette.badgeBg}" stroke="${palette.prim}" stroke-width="1.5" stroke-opacity="0.7" />
    <circle cx="20" cy="17" r="5" fill="${palette.prim}" filter="url(#glow)" />
    <text x="36" y="23" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="900" letter-spacing="2">${catEsc}</text>
  </g>

  <!-- Portal watermark badge -->
  <g transform="translate(1010, 65)">
    <rect width="130" height="34" rx="8" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)" stroke-width="1" />
    <text x="65" y="22" fill="#ffffff" fill-opacity="0.8" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800" text-anchor="middle" letter-spacing="1.5">GAMEHAVEN</text>
  </g>

  <!-- Central Emblem Artwork -->
  ${centerpiece}

  <!-- Title Section -->
  <g transform="translate(600, 560)" filter="url(#shadow)">
    <!-- Divider accent line -->
    <rect x="-350" y="-70" width="700" height="3" fill="url(#accentGrad)" />
    <!-- Game Title -->
    <text x="0" y="0" fill="#ffffff" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="52" font-weight="900" text-anchor="middle" letter-spacing="1.5">${titleEsc}</text>
    <!-- Tagline pill -->
    <text x="0" y="44" fill="${palette.sec}" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" text-anchor="middle" letter-spacing="3">✦ ${tagStr} · ${year} ✦</text>
  </g>

  <!-- Vignette overlay -->
  <rect width="1200" height="750" fill="url(#vignette)" pointer-events="none" />
</svg>`;
}

// 1. Read games.ts
const gamesFilePath = path.join(__dirname, "../src/lib/games.ts");
const content = fs.readFileSync(gamesFilePath, "utf8");

// Parse game objects
const gameMatches = [...content.matchAll(/(\{\s*slug:\s*"([^"]+)",[\s\S]*?\})/g)];
console.log(`Loaded ${gameMatches.length} game matches.`);

const coversDir = path.join(__dirname, "../public/covers");
if (!fs.existsSync(coversDir)) {
  fs.mkdirSync(coversDir, { recursive: true });
}

let updatedContent = content;
let jpgCount = 0;
let svgCount = 0;

gameMatches.forEach((match) => {
  const fullBlock = match[1];
  const slug = match[2];

  // Extract game details
  const title = fullBlock.match(/title:\s*"([^"]+)"/)?.[1] || "";
  const category = fullBlock.match(/category:\s*"([^"]+)"/)?.[1] || "";
  const tagsMatch = fullBlock.match(/tags:\s*\[([^\]]+)\]/);
  const tags = tagsMatch ? tagsMatch[1].split(",").map((s) => s.replace(/"/g, "").trim()) : [];
  const year = parseInt(fullBlock.match(/year:\s*(\d+)/)?.[1] || "2026", 10);
  const oldImage = fullBlock.match(/image:\s*"([^"]+)"/)?.[1] || "";

  let newImage = "";

  if (knownJpgMap[slug]) {
    newImage = knownJpgMap[slug];
    jpgCount++;
  } else {
    // Generate SVG cover
    const svgFileName = `${slug}.svg`;
    const svgFilePath = path.join(coversDir, svgFileName);
    const svgContent = generateSvgCover({ slug, title, category, tags, year });
    fs.writeFileSync(svgFilePath, svgContent, "utf8");
    newImage = `/covers/${svgFileName}`;
    svgCount++;
  }

  // Replace image in fullBlock
  if (oldImage !== newImage) {
    const newBlock = fullBlock.replace(`image: "${oldImage}"`, `image: "${newImage}"`);
    updatedContent = updatedContent.replace(fullBlock, newBlock);
  }
});

fs.writeFileSync(gamesFilePath, updatedContent, "utf8");
console.log(`Successfully updated src/lib/games.ts!`);
console.log(`Total games updated: ${gameMatches.length}`);
console.log(`- JPG covers assigned: ${jpgCount}`);
console.log(`- SVG covers generated: ${svgCount}`);
