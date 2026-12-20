import type {
  AnchorSideOption,
  LocalizedText,
  OpticsLang,
  OpticsPreset,
  OpticsSection,
  OpticsValues,
} from '../types/studio';

/* ==========================================================================
   1. I18N DICTIONARY (RU DEFAULT / EN)
   ========================================================================== */
export interface OpticsI18nStrings {
  presets: string;
  liveViewfinder: string;
  autoCopy: string;
  copyPrompt: string;
  mutate: string;
  reset: string;
  lock: string;
  locked: string;
  copied: string;
  mutated: string;
  resetDone: string;
  anchorSideLabel: string;
}

export const OPTICS_I18N: Record<OpticsLang, OpticsI18nStrings> = {
  ru: {
    presets: 'БЫСТРЫЕ ПРЕСЕТЫ',
    liveViewfinder: 'ЖИВОЙ ВИДОИСКАТЕЛЬ',
    autoCopy: 'АВТО-КОПИЯ',
    copyPrompt: 'КОПИРОВАТЬ ПРОМПТ',
    mutate: 'МУТИРОВАТЬ ↻',
    reset: 'СБРОС',
    lock: 'БЛОК',
    locked: 'ЗАБЛОК.',
    copied: 'ПРОМПТ СКОПИРОВАН',
    mutated: 'РАЗБЛОКИРОВАННЫЕ ОБНОВЛЕНЫ',
    resetDone: 'СБРОШЕНО К БАЗОВОМУ',
    anchorSideLabel: 'СТОРОНА ЯКОРЯ:',
  },
  en: {
    presets: 'QUICK PRESETS',
    liveViewfinder: 'LIVE COMPOSITE VIEWFINDER',
    autoCopy: 'AUTO-COPY',
    copyPrompt: 'COPY PROMPT',
    mutate: 'MUTATE ↻',
    reset: 'RESET',
    lock: 'LOCK',
    locked: 'LOCKED',
    copied: 'COPIED TO CLIPBOARD',
    mutated: 'UNLOCKED PARAMS MUTATED',
    resetDone: 'RESET TO DEFAULT',
    anchorSideLabel: 'ANCHOR SIDE:',
  },
};

export type { LocalizedText };

/* ==========================================================================
   2. COLOR TOKENS FOR DUAL GRAPHICS ENGINE (WIREFRAME vs 2D FLAT)
   ========================================================================== */
export const W = {
  fg: 'var(--svg-fg)',
  grid: 'var(--svg-grid)',
  muted: 'var(--svg-muted)',
  pink: 'var(--accent-pink)',
  cyan: 'var(--accent-cyan)',
  bg: 'var(--svg-bg)',
} as const;

export const F = {
  sky: 'var(--flat-sky)',
  ground: 'var(--flat-ground)',
  wall: 'var(--flat-wall)',
  shadow: 'var(--flat-shadow)',
  fig: 'var(--flat-fig)',
  coral: 'var(--flat-coral)',
  ochre: 'var(--flat-ochre)',
  teal: 'var(--flat-teal)',
} as const;

const S = (inner: string): string =>
  `<svg viewBox="0 0 160 100" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

/* ==========================================================================
   3. ALL 10 SECTIONS & 82 PARAMETERS WITH DUAL-MODE SVG RENDERERS
   ========================================================================== */
export const ANCHOR_SIDES: AnchorSideOption[] = [
  { id: 'left', label: { ru: 'СЛЕВА', en: 'LEFT' }, prompt: 'in the left foreground' },
  { id: 'right', label: { ru: 'СПРАВА', en: 'RIGHT' }, prompt: 'in the right foreground' },
  { id: 'bottom', label: { ru: 'СНИЗУ', en: 'BOTTOM' }, prompt: 'in the bottom foreground' },
  { id: 'both', label: { ru: 'С ОБЕИХ СТОРОН', en: 'BOTH SIDES' }, prompt: 'framing both foreground edges' },
];

export const OPTICS_SECTIONS: OpticsSection[] = [
  /* -------------------- 01. CAMERA ANGLE (15) -------------------- */
  {
    id: 'angle',
    num: '01',
    title: { ru: 'Ракурс камеры', en: 'Camera Angle' },
    short: { ru: 'Ракурс', en: 'Angle' },
    options: [
      {
        id: 'low-angle', badge: 'LOW', hud: 'LOW-ANGLE',
        label: { ru: 'Нижний ракурс', en: 'Low-Angle' }, sub: { ru: 'Снизу вверх', en: 'Looking upward' },
        prompt: 'Dramatic low-angle view looking upward',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><rect y="78" width="160" height="22" fill="${F.ground}"/><circle cx="116" cy="24" r="9" fill="${F.fig}"/><polygon points="104,35 128,35 124,78 108,78" fill="${F.fig}"/><polygon points="18,86 44,76 44,88" fill="${F.coral}"/><polygon points="44,76 116,24 116,78" fill="${F.ochre}" opacity="0.22"/>`)
          : S(`<line x1="8" y1="84" x2="152" y2="84" stroke="${W.grid}" stroke-width="1.2"/><rect x="18" y="72" width="16" height="10" fill="${W.cyan}"/><polygon points="34,75 42,71 42,83 34,79" fill="${W.cyan}"/><line x1="42" y1="74" x2="116" y2="22" stroke="${W.pink}" stroke-width="1.2" stroke-dasharray="3 2"/><circle cx="116" cy="26" r="7" fill="${W.fg}"/><path d="M108,36 L124,36 L121,84 L111,84 Z" fill="${W.fg}"/>`),
      },
      {
        id: 'worms-eye', badge: '90°↑', hud: "WORM'S-EYE",
        label: { ru: 'Взгляд червя', en: "Worm's-Eye" }, sub: { ru: 'Экстремально вверх', en: 'Extreme straight up' },
        prompt: "Extreme worm's-eye view looking sharply straight up",
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><polygon points="0,100 58,28 70,100" fill="${F.wall}"/><polygon points="160,100 102,28 90,100" fill="${F.ground}"/><circle cx="80" cy="22" r="10" fill="${F.ochre}"/><polygon points="50,100 72,52 88,52 110,100" fill="${F.fig}"/>`)
          : S(`<line x1="80" y1="12" x2="10" y2="96" stroke="${W.cyan}" stroke-width="1.2"/><line x1="80" y1="12" x2="150" y2="96" stroke="${W.cyan}" stroke-width="1.2"/><circle cx="80" cy="12" r="3" fill="${W.pink}"/><polygon points="36,96 62,48 98,48 124,96" fill="${W.fg}" opacity="0.2" stroke="${W.fg}" stroke-width="1.2"/><circle cx="80" cy="36" r="6" fill="${W.fg}"/>`),
      },
      {
        id: 'eye-level', badge: '0°', hud: 'EYE-LEVEL',
        label: { ru: 'Уровень глаз', en: 'Eye-Level' }, sub: { ru: 'Нейтральная ось', en: 'Neutral horizontal' },
        prompt: 'Eye-level perspective',
        svg: (flat) => flat
          ? S(`<rect width="160" height="58" fill="${F.sky}"/><rect y="58" width="160" height="42" fill="${F.ground}"/><circle cx="114" cy="36" r="8" fill="${F.fig}"/><rect x="105" y="46" width="18" height="38" fill="${F.fig}"/><rect x="20" y="31" width="18" height="11" fill="${F.teal}"/><rect x="38" y="35" width="60" height="3" fill="${F.coral}"/>`)
          : S(`<line x1="8" y1="84" x2="152" y2="84" stroke="${W.grid}" stroke-width="1.2"/><rect x="20" y="34" width="16" height="10" fill="${W.cyan}"/><line x1="36" y1="39" x2="112" y2="39" stroke="${W.pink}" stroke-width="1.2" stroke-dasharray="3 2"/><circle cx="118" cy="39" r="7" fill="${W.fg}"/><rect x="111" y="48" width="14" height="36" fill="${W.fg}"/>`),
      },
      {
        id: 'high-angle', badge: 'HIGH', hud: 'HIGH-ANGLE',
        label: { ru: 'Верхний ракурс', en: 'High-Angle' }, sub: { ru: 'Сверху вниз', en: 'Elevated down' },
        prompt: 'Elevated high-angle view looking downward',
        svg: (flat) => flat
          ? S(`<rect width="160" height="28" fill="${F.sky}"/><rect y="28" width="160" height="72" fill="${F.ground}"/><polygon points="18,16 42,16 36,28 18,26" fill="${F.teal}"/><polygon points="36,24 118,56 106,84" fill="${F.ochre}" opacity="0.22"/><circle cx="116" cy="54" r="7" fill="${F.fig}"/><rect x="108" y="63" width="16" height="22" fill="${F.fig}"/>`)
          : S(`<line x1="8" y1="84" x2="152" y2="84" stroke="${W.grid}" stroke-width="1.2"/><rect x="20" y="16" width="16" height="10" fill="${W.cyan}"/><line x1="36" y1="22" x2="114" y2="60" stroke="${W.pink}" stroke-width="1.2" stroke-dasharray="3 2"/><circle cx="118" cy="54" r="6" fill="${W.fg}"/><rect x="112" y="62" width="12" height="22" fill="${W.fg}"/>`),
      },
      {
        id: 'birds-eye', badge: '90°↓', hud: 'TOP-DOWN 90°',
        label: { ru: 'Зенит / Сверху 90°', en: "Bird's-Eye / Top-Down" }, sub: { ru: 'План строго сверху', en: '90° overhead zenith' },
        prompt: "90-degree top-down bird's-eye zenith view",
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.ground}"/><rect x="16" y="14" width="128" height="72" fill="${F.wall}"/><ellipse cx="86" cy="54" rx="22" ry="11" fill="${F.shadow}"/><ellipse cx="80" cy="50" rx="20" ry="10" fill="${F.fig}"/><circle cx="80" cy="50" r="7" fill="${F.coral}"/>`)
          : S(`<rect x="18" y="14" width="124" height="72" fill="none" stroke="${W.grid}" stroke-width="1"/><line x1="80" y1="14" x2="80" y2="86" stroke="${W.grid}"/><line x1="18" y1="50" x2="142" y2="50" stroke="${W.grid}"/><ellipse cx="80" cy="50" rx="18" ry="9" fill="${W.fg}"/><circle cx="80" cy="50" r="6" fill="${W.bg}" stroke="${W.pink}" stroke-width="1.5"/>`),
      },
      {
        id: 'dutch-angle', badge: 'TILT', hud: 'DUTCH ANGLE',
        label: { ru: 'Голландский угол', en: 'Dutch Angle (Tilted)' }, sub: { ru: 'Заваленный горизонт', en: 'Canted diagonal tilt' },
        prompt: 'Dynamic Dutch angle with a canted horizon',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><polygon points="0,78 160,34 160,100 0,100" fill="${F.ground}"/><g transform="rotate(-15 80 54)"><rect x="24" y="20" width="24" height="44" fill="${F.wall}"/><rect x="114" y="14" width="24" height="50" fill="${F.wall}"/><circle cx="80" cy="36" r="7" fill="${F.coral}"/><rect x="72" y="45" width="16" height="28" fill="${F.fig}"/></g>`)
          : S(`<g transform="rotate(-16 80 50)"><line x1="0" y1="58" x2="160" y2="58" stroke="${W.cyan}" stroke-width="1.5"/><rect x="22" y="22" width="22" height="36" fill="${W.grid}"/><rect x="116" y="16" width="24" height="42" fill="${W.grid}"/><circle cx="80" cy="40" r="6" fill="${W.fg}"/><rect x="74" y="48" width="12" height="24" fill="${W.fg}"/></g><rect x="12" y="10" width="136" height="80" fill="none" stroke="${W.pink}" stroke-width="1.2" stroke-dasharray="4 3"/>`),
      },
      {
        id: 'isometric', badge: 'ISO', hud: 'ISOMETRIC',
        label: { ru: 'Изометрия (3/4)', en: 'Isometric (3/4 Ortho)' }, sub: { ru: 'Ортогональная сетка', en: 'Parallel 30° ortho' },
        prompt: 'Clean isometric 3/4 orthographic projection',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.ground}"/><polygon points="80,16 126,38 80,60 34,38" fill="${F.ochre}"/><polygon points="34,38 80,60 80,88 34,66" fill="${F.teal}"/><polygon points="126,38 80,60 80,88 126,66" fill="${F.wall}"/>`)
          : S(`<polygon points="80,18 122,38 80,58 38,38" fill="${W.cyan}" opacity="0.2" stroke="${W.cyan}" stroke-width="1.2"/><polygon points="38,38 80,58 80,86 38,66" fill="${W.grid}" stroke="${W.fg}" stroke-width="1.2"/><polygon points="122,38 80,58 80,86 122,66" fill="${W.muted}" opacity="0.35" stroke="${W.fg}" stroke-width="1.2"/>`),
      },
      {
        id: 'cctv', badge: 'CCTV', hud: 'CCTV CAM',
        label: { ru: 'Камера CCTV', en: 'CCTV / Security Cam' }, sub: { ru: 'Угол наблюдения сверху', en: 'High corner surveillance' },
        prompt: 'High-corner CCTV security camera surveillance angle',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.ground}"/><polygon points="0,0 160,0 160,36 0,58" fill="${F.wall}"/><circle cx="20" cy="16" r="4" fill="${F.coral}"/><rect x="28" y="14" width="22" height="4" fill="${F.fig}"/><circle cx="96" cy="54" r="7" fill="${F.fig}"/><rect x="89" y="63" width="14" height="22" fill="${F.fig}"/>`)
          : S(`<rect x="10" y="10" width="140" height="80" fill="none" stroke="${W.grid}"/><circle cx="22" cy="20" r="3" fill="${W.pink}"/><line x1="28" y1="20" x2="46" y2="20" stroke="${W.fg}" stroke-width="1.5"/><line x1="16" y1="16" x2="144" y2="84" stroke="${W.cyan}" stroke-width="0.9" stroke-dasharray="3 3"/><circle cx="96" cy="58" r="6" fill="${W.fg}"/><rect x="90" y="66" width="12" height="16" fill="${W.fg}"/>`),
      },
      {
        id: 'peephole', badge: 'HOLE', hud: 'PEEPHOLE',
        label: { ru: 'Дверной глазок', en: 'Peephole (Door Viewer)' }, sub: { ru: 'Круглая маска', en: 'Circular spyhole' },
        prompt: 'Voyeuristic peephole door viewer perspective',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.shadow}"/><circle cx="80" cy="50" r="32" fill="${F.sky}"/><circle cx="80" cy="42" r="9" fill="${F.fig}"/><path d="M62,76 C62,56 98,56 98,76 Z" fill="${F.coral}"/>`)
          : S(`<rect width="160" height="100" fill="${W.grid}" opacity="0.65"/><circle cx="80" cy="50" r="30" fill="${W.bg}" stroke="${W.pink}" stroke-width="1.8"/><circle cx="80" cy="44" r="8" fill="${W.fg}"/><path d="M64,74 C64,56 96,56 96,74 Z" fill="${W.fg}"/>`),
      },
      {
        id: 'inverted', badge: '180°', hud: 'INVERTED 180°',
        label: { ru: 'Перевёрнутая 180°', en: 'Inverted 180° (Upside Down)' }, sub: { ru: 'Мир вверх ногами', en: 'Flipped gravity' },
        prompt: 'Disorienting inverted 180-degree upside-down camera angle',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><rect width="160" height="28" fill="${F.ground}"/><circle cx="80" cy="70" r="8" fill="${F.coral}"/><rect x="72" y="28" width="16" height="32" fill="${F.fig}"/>`)
          : S(`<line x1="0" y1="22" x2="160" y2="22" stroke="${W.cyan}" stroke-width="1.4"/><rect width="160" height="22" fill="${W.grid}" opacity="0.5"/><circle cx="80" cy="70" r="7" fill="${W.fg}"/><rect x="73" y="22" width="14" height="38" fill="${W.fg}"/>`),
      },
      {
        id: 'reflection', badge: 'MIRR', hud: 'REFLECTION',
        label: { ru: 'Отражение / Зеркало', en: 'Reflection / Mirror View' }, sub: { ru: 'Лужа, стекло, зеркало', en: 'Puddle or mirror' },
        prompt: 'Creative reflection shot viewed through a mirror or water puddle',
        svg: (flat) => flat
          ? S(`<rect width="160" height="54" fill="${F.sky}"/><rect y="54" width="160" height="46" fill="${F.teal}" opacity="0.45"/><circle cx="80" cy="28" r="7" fill="${F.fig}"/><rect x="73" y="37" width="14" height="17" fill="${F.fig}"/><circle cx="80" cy="80" r="7" fill="${F.fig}" opacity="0.45"/><rect x="73" y="54" width="14" height="17" fill="${F.fig}" opacity="0.45"/>`)
          : S(`<line x1="10" y1="54" x2="150" y2="54" stroke="${W.cyan}" stroke-width="1.6"/><circle cx="80" cy="30" r="6" fill="${W.fg}"/><rect x="74" y="38" width="12" height="16" fill="${W.fg}"/><circle cx="80" cy="78" r="6" fill="${W.pink}" opacity="0.55"/><rect x="74" y="54" width="12" height="16" fill="${W.pink}" opacity="0.55"/>`),
      },
      {
        id: 'ots', badge: 'OTS', hud: 'OVER-SHOULDER',
        label: { ru: 'Через плечо (OTS)', en: 'Over-the-Shoulder (OTS)' }, sub: { ru: 'Плечо на переднем', en: 'Past FG shoulder' },
        prompt: 'Over-the-shoulder (OTS) shot framed past a foreground shoulder',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><path d="M0,100 L0,40 C28,36 58,52 64,100 Z" fill="${F.shadow}"/><circle cx="110" cy="34" r="11" fill="${F.coral}"/><path d="M90,82 C90,52 130,52 130,82 Z" fill="${F.fig}"/>`)
          : S(`<path d="M0,100 L0,44 C26,38 56,52 62,100 Z" fill="${W.muted}" opacity="0.55" stroke="${W.fg}" stroke-width="1.2"/><circle cx="110" cy="34" r="10" fill="${W.fg}"/><path d="M92,76 C92,50 128,50 128,76 Z" fill="${W.fg}"/><line x1="48" y1="48" x2="98" y2="38" stroke="${W.pink}" stroke-width="1.2" stroke-dasharray="3 2"/>`),
      },
      {
        id: 'pov', badge: 'POV', hud: '1ST-PERSON POV',
        label: { ru: 'От первого лица', en: 'First-Person POV' }, sub: { ru: 'Глазами героя', en: 'Subjective eye view' },
        prompt: "Immersive first-person POV shot from the character's eyes",
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><rect y="64" width="160" height="36" fill="${F.ground}"/><polygon points="10,100 32,60 50,66 36,100" fill="${F.fig}"/><polygon points="150,100 128,60 110,66 124,100" fill="${F.fig}"/><circle cx="80" cy="40" r="10" fill="${F.coral}"/>`)
          : S(`<path d="M12,100 L28,64 L44,68 L36,100 Z" fill="${W.fg}" opacity="0.8"/><path d="M148,100 L132,64 L116,68 L124,100 Z" fill="${W.fg}" opacity="0.8"/><circle cx="80" cy="42" r="14" fill="none" stroke="${W.cyan}" stroke-width="1.2"/><line x1="60" y1="42" x2="100" y2="42" stroke="${W.pink}"/><line x1="80" y1="22" x2="80" y2="62" stroke="${W.pink}"/>`),
      },
      {
        id: 'ground-level', badge: 'GND', hud: 'GROUND-LEVEL',
        label: { ru: 'Уровень земли', en: 'Ground-Level / Surface' }, sub: { ru: 'Параллельно полу', en: 'Flat parallel to floor' },
        prompt: 'Ground-level surface shot with the camera resting flat on the floor',
        svg: (flat) => flat
          ? S(`<rect width="160" height="82" fill="${F.sky}"/><rect y="82" width="160" height="18" fill="${F.ground}"/><rect x="18" y="70" width="18" height="12" fill="${F.coral}"/><rect x="108" y="18" width="22" height="64" fill="${F.fig}"/>`)
          : S(`<line x1="8" y1="84" x2="152" y2="84" stroke="${W.cyan}" stroke-width="1.8"/><rect x="18" y="73" width="16" height="10" fill="${W.cyan}"/><line x1="34" y1="78" x2="144" y2="78" stroke="${W.pink}" stroke-width="1.2" stroke-dasharray="3 2"/><rect x="108" y="20" width="18" height="64" fill="${W.fg}" opacity="0.25" stroke="${W.fg}" stroke-width="1.2"/>`),
      },
      {
        id: 'frame-in-frame', badge: 'ARCH', hud: 'FRAME-IN-FRAME',
        label: { ru: 'Рамка в рамке', en: 'Frame-in-Frame' }, sub: { ru: 'Сквозь проём / арку', en: 'Through doorway / arch' },
        prompt: 'Frame-within-a-frame composition shot through an architectural opening',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.wall}"/><rect x="44" y="16" width="72" height="72" fill="${F.sky}"/><circle cx="80" cy="44" r="8" fill="${F.coral}"/><rect x="72" y="54" width="16" height="34" fill="${F.fig}"/>`)
          : S(`<path d="M0,0 H160 V100 H0 Z M44,18 V86 H116 V18 Z" fill="${W.fg}" fill-rule="evenodd" opacity="0.35"/><rect x="44" y="18" width="72" height="68" fill="none" stroke="${W.cyan}" stroke-width="1.4"/><circle cx="80" cy="44" r="7" fill="${W.pink}"/><rect x="74" y="54" width="12" height="26" fill="${W.fg}"/>`),
      },
    ],
  },

  /* -------------------- 02. LENS & OPTICS (12) -------------------- */
  {
    id: 'lens',
    num: '02',
    title: { ru: 'Объектив и оптика', en: 'Lens & Optics' },
    short: { ru: 'Объектив', en: 'Lens' },
    options: [
      {
        id: 'fisheye-8mm', badge: '8MM', hud: '8MM FISHEYE',
        label: { ru: '8mm Фишай', en: '8mm Fisheye' }, sub: { ru: 'Сферическая дисторсия', en: 'Extreme barrel sphere' },
        prompt: 'captured on an 8mm fisheye lens with extreme spherical barrel distortion',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.shadow}"/><circle cx="80" cy="50" r="42" fill="${F.sky}"/><path d="M40,62 Q80,44 120,62 L114,82 Q80,96 46,82 Z" fill="${F.ground}"/><circle cx="80" cy="42" r="10" fill="${F.coral}"/>`)
          : S(`<circle cx="80" cy="50" r="40" fill="none" stroke="${W.cyan}" stroke-width="1.4"/><ellipse cx="80" cy="50" rx="20" ry="40" fill="none" stroke="${W.grid}"/><ellipse cx="80" cy="50" rx="40" ry="20" fill="none" stroke="${W.grid}"/><circle cx="80" cy="50" r="3" fill="${W.pink}"/>`),
      },
      {
        id: '14mm', badge: '14MM', hud: '14MM ULTRA',
        label: { ru: '14mm Сверхширик', en: '14mm Ultra-Wide' }, sub: { ru: 'Экстремальный угол', en: 'Extreme wide stretch' },
        prompt: 'captured on a 14mm ultra-wide lens',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><polygon points="0,100 80,50 160,100" fill="${F.ground}"/><polygon points="0,0 56,36 0,72" fill="${F.wall}"/><polygon points="160,0 104,36 160,72" fill="${F.wall}"/><circle cx="80" cy="50" r="5" fill="${F.coral}"/>`)
          : S(`<line x1="80" y1="50" x2="4" y2="4" stroke="${W.cyan}" stroke-width="1.2"/><line x1="80" y1="50" x2="156" y2="4" stroke="${W.cyan}" stroke-width="1.2"/><line x1="80" y1="50" x2="4" y2="96" stroke="${W.cyan}" stroke-width="1.2"/><line x1="80" y1="50" x2="156" y2="96" stroke="${W.cyan}" stroke-width="1.2"/><circle cx="80" cy="50" r="3" fill="${W.pink}"/>`),
      },
      {
        id: '18mm', badge: '18MM', hud: '18MM WIDE',
        label: { ru: '18mm Широкий', en: '18mm Wide-Angle' }, sub: { ru: 'Динамичная перспектива', en: 'Dynamic manga wide' },
        prompt: 'captured on an 18mm wide-angle lens',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><polygon points="0,100 80,56 160,100" fill="${F.ground}"/><polygon points="0,14 48,44 48,72 0,92" fill="${F.teal}" opacity="0.65"/><polygon points="160,14 112,44 112,72 160,92" fill="${F.wall}"/><circle cx="80" cy="54" r="5" fill="${F.coral}"/>`)
          : S(`<line x1="80" y1="50" x2="14" y2="8" stroke="${W.cyan}" stroke-width="1.2"/><line x1="80" y1="50" x2="146" y2="8" stroke="${W.cyan}" stroke-width="1.2"/><line x1="80" y1="50" x2="14" y2="92" stroke="${W.cyan}" stroke-width="1.2"/><line x1="80" y1="50" x2="146" y2="92" stroke="${W.cyan}" stroke-width="1.2"/><rect x="56" y="34" width="48" height="32" fill="none" stroke="${W.fg}" stroke-width="1.2"/>`),
      },
      {
        id: '24mm', badge: '24MM', hud: '24MM WIDE',
        label: { ru: '24mm Репортаж', en: '24mm Wide' }, sub: { ru: 'Среда + герой', en: 'Environmental wide' },
        prompt: 'captured on a 24mm wide lens',
        svg: (flat) => flat
          ? S(`<rect width="160" height="60" fill="${F.sky}"/><rect y="60" width="160" height="40" fill="${F.ground}"/><rect x="18" y="28" width="28" height="32" fill="${F.wall}"/><rect x="114" y="22" width="28" height="38" fill="${F.wall}"/><circle cx="80" cy="48" r="7" fill="${F.coral}"/><rect x="74" y="57" width="12" height="24" fill="${F.fig}"/>`)
          : S(`<rect x="40" y="22" width="80" height="56" fill="none" stroke="${W.cyan}" stroke-width="1.2"/><line x1="80" y1="50" x2="24" y2="12" stroke="${W.grid}"/><line x1="80" y1="50" x2="136" y2="12" stroke="${W.grid}"/><circle cx="80" cy="50" r="2.5" fill="${W.pink}"/>`),
      },
      {
        id: '35mm', badge: '35MM', hud: '35MM CINE',
        label: { ru: '35mm Кино', en: '35mm Cinematic' }, sub: { ru: 'Классический баланс', en: 'Classic film look' },
        prompt: 'captured on a 35mm cinematic lens',
        svg: (flat) => flat
          ? S(`<rect width="160" height="56" fill="${F.sky}"/><rect y="56" width="160" height="44" fill="${F.ground}"/><rect x="22" y="18" width="116" height="64" fill="none" stroke="${F.ochre}" stroke-width="2.5"/><circle cx="60" cy="42" r="8" fill="${F.coral}"/>`)
          : S(`<rect x="22" y="18" width="116" height="64" fill="none" stroke="${W.cyan}" stroke-width="1.2"/><line x1="60" y1="18" x2="60" y2="82" stroke="${W.grid}"/><line x1="100" y1="18" x2="100" y2="82" stroke="${W.grid}"/><circle cx="60" cy="39" r="3" fill="${W.pink}"/>`),
      },
      {
        id: '50mm', badge: '50MM', hud: '50MM STD',
        label: { ru: '50mm Стандарт', en: '50mm Standard' }, sub: { ru: 'Естественный глаз', en: 'Natural human eye' },
        prompt: 'captured on a 50mm standard lens',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><rect y="64" width="160" height="36" fill="${F.ground}"/><circle cx="80" cy="46" r="22" fill="${F.teal}" opacity="0.35"/><circle cx="80" cy="46" r="10" fill="${F.fig}"/>`)
          : S(`<rect x="34" y="20" width="92" height="60" fill="none" stroke="${W.fg}" stroke-width="1.2"/><circle cx="80" cy="50" r="18" fill="none" stroke="${W.cyan}" stroke-width="1.2"/><circle cx="80" cy="50" r="2.5" fill="${W.pink}"/>`),
      },
      {
        id: '85mm', badge: '85MM', hud: '85MM PORTRAIT',
        label: { ru: '85mm Портретный', en: '85mm Portrait' }, sub: { ru: 'Мягкое сжатие', en: 'Soft compression' },
        prompt: 'captured on an 85mm portrait lens',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.wall}"/><circle cx="34" cy="30" r="16" fill="${F.ochre}" opacity="0.4"/><circle cx="128" cy="70" r="18" fill="${F.teal}" opacity="0.4"/><circle cx="80" cy="42" r="14" fill="${F.fig}"/><path d="M56,88 C56,60 104,60 104,88 Z" fill="${F.fig}"/>`)
          : S(`<rect x="44" y="16" width="72" height="68" fill="${W.grid}" opacity="0.35" stroke="${W.grid}"/><rect x="52" y="22" width="56" height="56" fill="none" stroke="${W.cyan}" stroke-width="1.2"/><circle cx="80" cy="44" r="10" fill="${W.fg}"/><path d="M64,74 C64,58 96,58 96,74 Z" fill="${W.fg}"/>`),
      },
      {
        id: '200mm', badge: '200MM', hud: '200MM TELE',
        label: { ru: '200mm Телевик', en: '200mm Telephoto' }, sub: { ru: 'Сильное сжатие планов', en: 'Heavy flat compression' },
        prompt: 'captured on a 200mm telephoto lens with heavy background compression',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><circle cx="80" cy="48" r="34" fill="${F.ochre}"/><rect x="46" y="42" width="68" height="58" fill="${F.wall}"/><rect x="64" y="54" width="32" height="46" fill="${F.fig}"/>`)
          : S(`<rect x="54" y="16" width="52" height="68" fill="${W.grid}" opacity="0.45" stroke="${W.cyan}" stroke-width="1.2"/><rect x="62" y="24" width="36" height="52" fill="${W.muted}" opacity="0.35" stroke="${W.fg}"/><rect x="70" y="32" width="20" height="36" fill="${W.pink}" opacity="0.65"/>`),
      },
      {
        id: 'anamorphic', badge: '2.39:1', hud: 'ANAMORPHIC',
        label: { ru: 'Анаморфот 2.39:1', en: 'Anamorphic 2.39:1' }, sub: { ru: 'Широкий кадр + блик', en: 'Widescreen oval bokeh' },
        prompt: 'captured on an anamorphic 2.39:1 widescreen lens with oval bokeh',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><rect width="160" height="22" fill="${F.shadow}"/><rect y="78" width="160" height="22" fill="${F.shadow}"/><rect y="48" width="160" height="4" fill="${F.teal}"/><circle cx="80" cy="50" r="8" fill="${F.coral}"/>`)
          : S(`<rect width="160" height="22" fill="${W.grid}" opacity="0.7"/><rect y="78" width="160" height="22" fill="${W.grid}" opacity="0.7"/><line x1="10" y1="50" x2="150" y2="50" stroke="${W.cyan}" stroke-width="2" opacity="0.6"/><ellipse cx="44" cy="50" rx="5" ry="12" fill="${W.pink}" opacity="0.5"/>`),
      },
      {
        id: 'tilt-shift', badge: 'TILT', hud: 'TILT-SHIFT',
        label: { ru: 'Tilt-Shift миниатюра', en: 'Tilt-Shift Miniature' }, sub: { ru: 'Полоса резкости', en: 'Selective focal plane' },
        prompt: 'captured on a tilt-shift lens with a miniature selective focus plane',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.ground}"/><rect width="160" height="28" fill="${F.sky}" opacity="0.7"/><rect y="72" width="160" height="28" fill="${F.shadow}" opacity="0.5"/><rect x="56" y="36" width="48" height="28" fill="${F.coral}"/>`)
          : S(`<rect width="160" height="30" fill="${W.grid}" opacity="0.55"/><rect y="70" width="160" height="30" fill="${W.grid}" opacity="0.55"/><line x1="0" y1="30" x2="160" y2="30" stroke="${W.cyan}" stroke-dasharray="3 2"/><rect x="64" y="38" width="32" height="24" fill="${W.pink}" opacity="0.8"/>`),
      },
      {
        id: 'macro', badge: '100MM', hud: 'MACRO 100MM',
        label: { ru: 'Макро 100mm', en: 'Macro 100mm' }, sub: { ru: 'Сверхблизкий 1:1', en: 'Ultra-close 1:1 detail' },
        prompt: 'captured on a 100mm macro lens at ultra-close 1:1 magnification',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.ground}"/><circle cx="80" cy="50" r="34" fill="${F.teal}" opacity="0.35"/><circle cx="80" cy="50" r="20" fill="${F.coral}"/><circle cx="80" cy="50" r="7" fill="${F.fig}"/>`)
          : S(`<circle cx="80" cy="50" r="32" fill="none" stroke="${W.cyan}" stroke-width="1.2"/><circle cx="80" cy="50" r="18" fill="${W.pink}" opacity="0.25" stroke="${W.pink}" stroke-width="1.4"/><circle cx="80" cy="50" r="5" fill="${W.fg}"/>`),
      },
      {
        id: 'split-diopter-lens', badge: 'SPLIT', hud: 'SPLIT-DIOPTER',
        label: { ru: 'Сплит-диоптр', en: 'Split-Diopter' }, sub: { ru: 'Двойная резкость', en: 'Near + far dual lens' },
        prompt: 'captured with a split-diopter lens keeping near and far planes sharp',
        svg: (flat) => flat
          ? S(`<rect width="80" height="100" fill="${F.wall}"/><rect x="80" width="80" height="100" fill="${F.sky}"/><circle cx="40" cy="54" r="20" fill="${F.coral}"/><circle cx="122" cy="40" r="9" fill="${F.fig}"/>`)
          : S(`<line x1="80" y1="8" x2="80" y2="92" stroke="${W.cyan}" stroke-width="1.5" stroke-dasharray="4 2"/><circle cx="38" cy="54" r="18" fill="${W.fg}" stroke="${W.pink}" stroke-width="1.4"/><circle cx="122" cy="40" r="8" fill="${W.fg}" stroke="${W.pink}" stroke-width="1.4"/>`),
      },
    ],
  },

  /* -------------------- 03. CAMERA POSITION (7) -------------------- */
  {
    id: 'position',
    num: '03',
    title: { ru: 'Позиция камеры', en: 'Camera Position' },
    short: { ru: 'Позиция', en: 'Position' },
    options: [
      {
        id: 'above-ground', badge: 'GND↑', hud: 'ABOVE GROUND',
        label: { ru: 'У земли вверх', en: 'Just Above Ground' }, sub: { ru: 'Смотрит вверх', en: 'Looking up from floor' },
        prompt: 'positioned just above the ground looking up',
        svg: (flat) => flat
          ? S(`<rect width="160" height="80" fill="${F.sky}"/><rect y="80" width="160" height="20" fill="${F.ground}"/><rect x="20" y="68" width="16" height="12" fill="${F.coral}"/><rect x="112" y="24" width="18" height="56" fill="${F.fig}"/>`)
          : S(`<line x1="10" y1="84" x2="150" y2="84" stroke="${W.grid}" stroke-width="1.5"/><rect x="22" y="72" width="14" height="9" fill="${W.pink}"/><line x1="36" y1="75" x2="122" y2="24" stroke="${W.cyan}" stroke-width="1.2" stroke-dasharray="3 2"/><rect x="114" y="28" width="14" height="56" fill="${W.fg}" opacity="0.35"/>`),
      },
      {
        id: 'off-axis', badge: 'SIDE', hud: 'OFF-AXIS',
        label: { ru: 'Сбоку от оси', en: 'Slightly Off-Axis' }, sub: { ru: 'Сдвиг в сторону', en: 'From the side' },
        prompt: 'positioned slightly off-axis from the side',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.ground}"/><circle cx="88" cy="34" r="10" fill="${F.fig}"/><rect x="24" y="68" width="18" height="12" transform="rotate(-30 33 74)" fill="${F.coral}"/>`)
          : S(`<circle cx="80" cy="36" r="8" fill="${W.fg}"/><rect x="26" y="72" width="14" height="10" transform="rotate(-35 33 77)" fill="${W.pink}"/><line x1="38" y1="72" x2="74" y2="42" stroke="${W.cyan}" stroke-width="1.2"/>`),
      },
      {
        id: 'symmetrical', badge: 'SYM', hud: 'SYMMETRICAL',
        label: { ru: 'Строго по центру', en: 'Dead Center Symmetrical' }, sub: { ru: 'Идеальная ось', en: 'Kubrick symmetry' },
        prompt: 'positioned dead center along a symmetrical axis',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><rect x="22" y="20" width="28" height="60" fill="${F.wall}"/><rect x="110" y="20" width="28" height="60" fill="${F.wall}"/><circle cx="80" cy="44" r="10" fill="${F.coral}"/>`)
          : S(`<line x1="80" y1="8" x2="80" y2="92" stroke="${W.pink}" stroke-dasharray="3 2"/><rect x="34" y="24" width="24" height="40" fill="${W.grid}"/><rect x="102" y="24" width="24" height="40" fill="${W.grid}"/><circle cx="80" cy="36" r="7" fill="${W.fg}"/>`),
      },
      {
        id: 'hovering', badge: 'TOP', hud: 'OVERHEAD',
        label: { ru: 'Парит сверху', en: 'Hovering Overhead' }, sub: { ru: 'Над сценой', en: 'Suspended above' },
        prompt: 'hovering overhead above the scene',
        svg: (flat) => flat
          ? S(`<rect width="160" height="80" fill="${F.sky}"/><rect y="80" width="160" height="20" fill="${F.ground}"/><rect x="70" y="12" width="20" height="12" fill="${F.coral}"/><polygon points="72,24 88,24 114,80 46,80" fill="${F.ochre}" opacity="0.22"/><circle cx="80" cy="72" r="7" fill="${F.fig}"/>`)
          : S(`<rect x="72" y="12" width="16" height="10" fill="${W.pink}"/><line x1="80" y1="22" x2="48" y2="84" stroke="${W.cyan}" stroke-dasharray="3 2"/><line x1="80" y1="22" x2="112" y2="84" stroke="${W.cyan}" stroke-dasharray="3 2"/><circle cx="80" cy="76" r="6" fill="${W.fg}"/>`),
      },
      {
        id: 'tucked-behind', badge: 'COVER', hud: 'BEHIND COVER',
        label: { ru: 'За укрытием', en: 'Tucked Behind Cover' }, sub: { ru: 'Из-за объекта', en: 'Behind FG cover' },
        prompt: 'tucked behind foreground cover',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><rect x="0" y="28" width="54" height="72" fill="${F.shadow}"/><circle cx="114" cy="40" r="10" fill="${F.coral}"/><rect x="106" y="52" width="16" height="32" fill="${F.fig}"/>`)
          : S(`<rect x="16" y="34" width="38" height="58" fill="${W.muted}" opacity="0.55" stroke="${W.fg}" stroke-width="1.2"/><rect x="26" y="76" width="14" height="9" fill="${W.pink}"/><line x1="40" y1="78" x2="118" y2="38" stroke="${W.cyan}" stroke-dasharray="3 2"/><circle cx="122" cy="36" r="8" fill="${W.fg}"/>`),
      },
      {
        id: 'tracking-low', badge: 'TRACK', hud: 'TRACKING LOW',
        label: { ru: 'Низкий трекинг', en: 'Tracking Low Beside' }, sub: { ru: 'В движении рядом', en: 'Parallel motion' },
        prompt: 'tracking low beside the subject in motion',
        svg: (flat) => flat
          ? S(`<rect width="160" height="78" fill="${F.sky}"/><rect y="78" width="160" height="22" fill="${F.ground}"/><rect x="24" y="64" width="28" height="6" fill="${F.teal}"/><circle cx="96" cy="40" r="8" fill="${F.coral}"/><rect x="88" y="50" width="16" height="28" fill="${F.fig}"/>`)
          : S(`<line x1="12" y1="84" x2="148" y2="84" stroke="${W.grid}"/><rect x="24" y="68" width="16" height="10" fill="${W.pink}"/><line x1="44" y1="73" x2="88" y2="73" stroke="${W.cyan}" stroke-width="1.5"/><polygon points="88,69 96,73 88,77" fill="${W.cyan}"/><circle cx="116" cy="44" r="7" fill="${W.fg}"/>`),
      },
      {
        id: 'distant-vantage', badge: 'FAR', hud: 'DISTANT VANTAGE',
        label: { ru: 'Дальняя точка сверху', en: 'Distant Elevated Vantage' }, sub: { ru: 'Наблюдение издалека', en: 'High far overlook' },
        prompt: 'positioned at a distant elevated vantage point',
        svg: (flat) => flat
          ? S(`<rect width="160" height="44" fill="${F.sky}"/><rect y="44" width="160" height="56" fill="${F.ground}"/><polygon points="0,0 48,0 24,52 0,52" fill="${F.wall}"/><circle cx="124" cy="70" r="5" fill="${F.coral}"/>`)
          : S(`<polygon points="0,0 44,0 20,44 0,44" fill="${W.grid}"/><rect x="14" y="14" width="12" height="8" fill="${W.pink}"/><line x1="26" y1="22" x2="124" y2="72" stroke="${W.cyan}" stroke-dasharray="3 3"/><circle cx="128" cy="74" r="4" fill="${W.fg}"/>`),
      },
    ],
  },

  /* -------------------- 04. FRAMING / SHOT TYPE (7) -------------------- */
  {
    id: 'shot',
    num: '04',
    title: { ru: 'Крупность плана', en: 'Framing' },
    short: { ru: 'План', en: 'Shot' },
    options: [
      {
        id: 'extreme-wide', badge: 'EWS', hud: 'EXTREME WIDE',
        label: { ru: 'Сверхдальний (EWS)', en: 'Extreme Wide (EWS)' }, sub: { ru: 'Масштаб среды', en: 'Establishing vastness' },
        prompt: 'Extreme wide establishing shot',
        svg: (flat) => flat
          ? S(`<rect width="160" height="72" fill="${F.sky}"/><rect y="72" width="160" height="28" fill="${F.ground}"/><polygon points="0,72 42,38 82,72 120,34 160,72" fill="${F.wall}"/><rect x="78" y="64" width="4" height="10" fill="${F.coral}"/>`)
          : S(`<line x1="0" y1="74" x2="160" y2="74" stroke="${W.cyan}"/><path d="M0,74 L35,42 L70,74 L115,36 L160,74" fill="${W.grid}" opacity="0.45"/><circle cx="80" cy="66" r="2.2" fill="${W.pink}"/><line x1="80" y1="68" x2="80" y2="74" stroke="${W.pink}" stroke-width="2"/>`),
      },
      {
        id: 'full-shot', badge: 'FULL', hud: 'FULL SHOT',
        label: { ru: 'Полный рост', en: 'Full Shot (Head to Toe)' }, sub: { ru: 'Целиком в кадре', en: 'Visible head to toe' },
        prompt: 'Full shot visible head to toe',
        svg: (flat) => flat
          ? S(`<rect width="160" height="82" fill="${F.sky}"/><rect y="82" width="160" height="18" fill="${F.ground}"/><circle cx="80" cy="24" r="8" fill="${F.coral}"/><rect x="71" y="34" width="18" height="48" fill="${F.fig}"/>`)
          : S(`<line x1="16" y1="86" x2="144" y2="86" stroke="${W.grid}" stroke-width="1.2"/><circle cx="80" cy="24" r="7" fill="${W.fg}"/><path d="M71,34 L89,34 L86,62 L88,86 L82,86 L80,64 L78,86 L72,86 L74,62 Z" fill="${W.fg}"/>`),
      },
      {
        id: 'cowboy', badge: '3/4', hud: 'COWBOY 3/4',
        label: { ru: 'Ковбойский (3/4)', en: 'Medium Full (Cowboy)' }, sub: { ru: 'От середины бедра', en: 'Mid-thigh up' },
        prompt: 'Medium full cowboy shot from mid-thigh up',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><circle cx="80" cy="24" r="10" fill="${F.coral}"/><rect x="66" y="37" width="28" height="63" fill="${F.fig}"/>`)
          : S(`<circle cx="80" cy="24" r="9" fill="${W.fg}"/><path d="M66,36 L94,36 L92,72 L94,96 L83,96 L80,74 L77,96 L66,96 L68,72 Z" fill="${W.fg}"/><line x1="20" y1="95" x2="140" y2="95" stroke="${W.pink}" stroke-width="2"/>`),
      },
      {
        id: 'medium', badge: 'MS', hud: 'MEDIUM SHOT',
        label: { ru: 'Средний (MS)', en: 'Medium Shot (MS)' }, sub: { ru: 'От пояса вверх', en: 'Waist up' },
        prompt: 'Medium shot framed from the waist up',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><circle cx="80" cy="28" r="12" fill="${F.coral}"/><path d="M58,46 L102,46 L98,100 L62,100 Z" fill="${F.fig}"/>`)
          : S(`<circle cx="80" cy="28" r="11" fill="${W.fg}"/><path d="M58,46 C58,42 102,42 102,46 L98,98 L62,98 Z" fill="${W.fg}"/><line x1="20" y1="95" x2="140" y2="95" stroke="${W.cyan}" stroke-width="1.5"/>`),
      },
      {
        id: 'mcu', badge: 'MCU', hud: 'MED CLOSE-UP',
        label: { ru: 'Средне-крупный (MCU)', en: 'Medium Close-Up (MCU)' }, sub: { ru: 'По грудь', en: 'Chest up' },
        prompt: 'Medium close-up framed from the chest up',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><circle cx="80" cy="36" r="16" fill="${F.coral}"/><path d="M46,60 L114,60 L110,100 L50,100 Z" fill="${F.fig}"/>`)
          : S(`<circle cx="80" cy="36" r="15" fill="${W.fg}"/><path d="M48,60 C48,54 112,54 112,60 L110,100 L50,100 Z" fill="${W.fg}"/><line x1="26" y1="96" x2="134" y2="96" stroke="${W.pink}" stroke-width="1.5"/>`),
      },
      {
        id: 'close-up', badge: 'CU', hud: 'CLOSE-UP',
        label: { ru: 'Крупный план (CU)', en: 'Close-Up (CU)' }, sub: { ru: 'Лицо и плечи', en: 'Tight face framing' },
        prompt: 'Tight close-up portrait framing the face',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.wall}"/><circle cx="80" cy="46" r="24" fill="${F.coral}"/><path d="M36,100 C36,74 124,74 124,100 Z" fill="${F.fig}"/>`)
          : S(`<circle cx="80" cy="46" r="24" fill="${W.fg}"/><path d="M38,100 C38,76 122,76 122,100 Z" fill="${W.fg}"/><rect x="44" y="16" width="72" height="60" fill="none" stroke="${W.pink}" stroke-dasharray="3 2"/>`),
      },
      {
        id: 'ecu', badge: 'ECU', hud: 'EXTREME CU',
        label: { ru: 'Сверхкрупный (ECU)', en: 'Extreme Close-Up (ECU)' }, sub: { ru: 'Глаз / деталь', en: 'Macro eye or detail' },
        prompt: 'Extreme close-up macro detail shot',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.ground}"/><path d="M18,50 Q80,10 142,50 Q80,90 18,50 Z" fill="${F.fig}"/><circle cx="80" cy="50" r="17" fill="${F.teal}"/><circle cx="80" cy="50" r="8" fill="${F.coral}"/>`)
          : S(`<path d="M22,50 Q80,14 138,50 Q80,86 22,50 Z" fill="none" stroke="${W.fg}" stroke-width="1.8"/><circle cx="80" cy="50" r="16" fill="${W.cyan}" opacity="0.35" stroke="${W.cyan}" stroke-width="1.4"/><circle cx="80" cy="50" r="7" fill="${W.pink}"/>`),
      },
    ],
  },

  /* -------------------- 05. FOREGROUND ANCHOR (8) -------------------- */
  {
    id: 'anchor',
    num: '05',
    title: { ru: 'Якорь переднего плана', en: 'Foreground Anchor' },
    short: { ru: 'Якорь', en: 'Anchor' },
    hasSubSelector: 'anchorSide',
    options: [
      {
        id: 'none', badge: 'OFF', hud: 'NO ANCHOR',
        label: { ru: 'Нет', en: 'None' }, sub: { ru: 'Чистый план', en: 'Clean foreground' },
        prompt: '',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><rect y="64" width="160" height="36" fill="${F.ground}"/><circle cx="80" cy="48" r="10" fill="${F.wall}"/>`)
          : S(`<rect x="16" y="14" width="128" height="72" fill="none" stroke="${W.grid}" stroke-dasharray="4 3"/><line x1="68" y1="38" x2="92" y2="62" stroke="${W.muted}" stroke-width="1.5"/><line x1="92" y1="38" x2="68" y2="62" stroke="${W.muted}" stroke-width="1.5"/>`),
      },
      {
        id: 'sneaker', badge: 'SHOE', hud: 'SNEAKER',
        label: { ru: 'Выдвинутый кед / ботинок', en: 'Forward Sneaker / Boot' }, sub: { ru: 'Обувь в объектив', en: 'Sneaker looming in FG' },
        prompt: "The character's forward sneaker looms",
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><rect y="72" width="160" height="28" fill="${F.ground}"/><polygon points="10,92 24,42 64,50 76,92" fill="${F.coral}"/><rect x="12" y="84" width="64" height="8" fill="${F.fig}"/>`)
          : S(`<path d="M12,86 L24,42 L58,48 L72,86 Z" fill="${W.pink}" opacity="0.82" stroke="${W.fg}" stroke-width="1.2"/><line x1="20" y1="78" x2="68" y2="78" stroke="${W.bg}" stroke-width="2"/>`),
      },
      {
        id: 'hand', badge: 'HAND', hud: 'HAND / FIST',
        label: { ru: 'Рука / Кулак', en: 'Outstretched Hand / Fist' }, sub: { ru: 'Выпад к камере', en: 'Reaching toward lens' },
        prompt: 'An outstretched hand looms',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><path d="M12,96 L22,50 L34,30 L44,48 L50,26 L60,48 L68,40 L72,64 L60,96 Z" fill="${F.coral}"/>`)
          : S(`<path d="M14,92 L24,52 L34,34 L42,50 L48,30 L56,50 L64,42 L68,62 L58,92 Z" fill="${W.pink}" opacity="0.82" stroke="${W.fg}" stroke-width="1.2"/>`),
      },
      {
        id: 'weapon', badge: 'PROP', hud: 'WEAPON / PROP',
        label: { ru: 'Оружие / Предмет', en: 'Weapon / Prop' }, sub: { ru: 'Клинок или инструмент', en: 'Blade or tool in FG' },
        prompt: 'A weapon or prop looms',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><polygon points="8,96 70,18 82,28 24,100" fill="${F.fig}"/><rect x="18" y="66" width="26" height="8" transform="rotate(38 31 70)" fill="${F.coral}"/>`)
          : S(`<polygon points="8,92 66,22 76,30 24,96" fill="${W.pink}" opacity="0.82" stroke="${W.fg}" stroke-width="1.2"/><line x1="20" y1="68" x2="42" y2="86" stroke="${W.cyan}" stroke-width="2"/>`),
      },
      {
        id: 'floating', badge: 'OBJ', hud: 'FLOATING OBJ',
        label: { ru: 'Парящий объект', en: 'Floating Object' }, sub: { ru: 'Левитация вблизи', en: 'Suspended near lens' },
        prompt: 'A floating object looms',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><polygon points="40,22 68,42 54,74 20,62" fill="${F.ochre}"/><circle cx="116" cy="48" r="10" fill="${F.wall}"/>`)
          : S(`<polygon points="40,26 64,44 52,72 22,62" fill="${W.pink}" opacity="0.82" stroke="${W.fg}" stroke-width="1.2"/><circle cx="42" cy="50" r="24" fill="none" stroke="${W.cyan}" stroke-dasharray="3 2"/>`),
      },
      {
        id: 'pillar', badge: 'WALL', hud: 'PILLAR / FRAME',
        label: { ru: 'Колонна / Проём', en: 'Architectural Pillar / Frame' }, sub: { ru: 'Архитектурный край', en: 'Concrete pillar edge' },
        prompt: 'An architectural pillar looms',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><rect x="0" y="0" width="44" height="100" fill="${F.shadow}"/><circle cx="106" cy="48" r="10" fill="${F.coral}"/>`)
          : S(`<rect x="0" y="0" width="42" height="100" fill="${W.grid}" stroke="${W.fg}" stroke-width="1.2"/><circle cx="106" cy="48" r="8" fill="${W.pink}"/>`),
      },
      {
        id: 'foliage', badge: 'LEAF', hud: 'FOLIAGE EDGE',
        label: { ru: 'Листва / Силуэт', en: 'Foliage / Silhouette Edge' }, sub: { ru: 'Ветки по краю', en: 'Organic framing' },
        prompt: 'Foreground foliage silhouettes loom',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><circle cx="14" cy="24" r="24" fill="${F.teal}"/><circle cx="28" cy="64" r="26" fill="${F.shadow}"/><circle cx="110" cy="46" r="10" fill="${F.ochre}"/>`)
          : S(`<path d="M0,10 Q28,18 38,38 Q18,32 0,44 Z" fill="${W.pink}" opacity="0.75"/><path d="M0,56 Q34,62 42,88 Q16,84 0,94 Z" fill="${W.cyan}" opacity="0.6"/>`),
      },
      {
        id: 'glass-water', badge: 'H2O', hud: 'GLASS / WATER',
        label: { ru: 'Стекло / Вода', en: 'Glass / Water Surface' }, sub: { ru: 'Блики и преломление', en: 'Reflective FG plane' },
        prompt: 'A reflective glass or water surface looms',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><rect y="58" width="160" height="42" fill="${F.teal}" opacity="0.75"/><polygon points="20,58 54,58 34,100 0,100" fill="${F.fig}" opacity="0.2"/>`)
          : S(`<rect y="56" width="160" height="44" fill="${W.cyan}" opacity="0.2"/><line x1="0" y1="56" x2="160" y2="56" stroke="${W.cyan}" stroke-width="1.6"/><line x1="24" y1="68" x2="58" y2="68" stroke="${W.pink}"/>`),
      },
    ],
  },

  /* -------------------- 06. FORESHORTENING (4) -------------------- */
  {
    id: 'foreshortening',
    num: '06',
    title: { ru: 'Сокращение перспективы', en: 'Foreshortening' },
    short: { ru: 'Сокращение', en: 'Depth' },
    options: [
      {
        id: 'none', badge: '1:1', hud: 'FLAT SCALE',
        label: { ru: 'Нет / Плоское', en: 'None / Flat' }, sub: { ru: 'Без сокращения', en: 'Flat graphic scale' },
        prompt: 'minimal flat foreshortening',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.ground}"/><rect x="24" y="30" width="36" height="40" fill="${F.teal}"/><rect x="100" y="30" width="36" height="40" fill="${F.coral}"/>`)
          : S(`<rect x="26" y="32" width="32" height="36" fill="${W.grid}" stroke="${W.fg}" stroke-width="1.2"/><rect x="102" y="32" width="32" height="36" fill="${W.grid}" stroke="${W.fg}" stroke-width="1.2"/>`),
      },
      {
        id: 'subtle', badge: '1:1.5', hud: 'SUBTLE',
        label: { ru: 'Лёгкое', en: 'Subtle' }, sub: { ru: 'Мягкая глубина', en: 'Subtle depth scaling' },
        prompt: 'subtle foreshortening',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.ground}"/><rect x="20" y="24" width="44" height="52" fill="${F.teal}"/><rect x="108" y="36" width="24" height="28" fill="${F.coral}"/>`)
          : S(`<rect x="22" y="26" width="40" height="48" fill="${W.grid}" stroke="${W.fg}" stroke-width="1.2"/><rect x="108" y="36" width="24" height="28" fill="${W.grid}" stroke="${W.muted}" stroke-width="1.2"/>`),
      },
      {
        id: 'strong', badge: '1:3', hud: 'STRONG',
        label: { ru: 'Сильное', en: 'Strong' }, sub: { ru: 'Выраженный контраст', en: 'Strong depth contrast' },
        prompt: 'strong foreshortening',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.ground}"/><rect x="14" y="14" width="52" height="72" fill="${F.coral}"/><rect x="118" y="40" width="16" height="20" fill="${F.fig}"/>`)
          : S(`<rect x="16" y="16" width="48" height="68" fill="${W.pink}" opacity="0.25" stroke="${W.pink}" stroke-width="1.4"/><rect x="118" y="42" width="16" height="18" fill="${W.grid}" stroke="${W.fg}"/><line x1="64" y1="16" x2="118" y2="42" stroke="${W.cyan}"/>`),
      },
      {
        id: 'extreme', badge: '1:6', hud: 'EXTREME',
        label: { ru: 'Экстремальное', en: 'Extreme / Hyper' }, sub: { ru: 'Манга-гипертрофия', en: 'Hyper-exaggerated' },
        prompt: 'extreme hyper-exaggerated foreshortening',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.ground}"/><polygon points="6,6 76,18 66,94 6,96" fill="${F.coral}"/><rect x="132" y="44" width="10" height="12" fill="${F.fig}"/>`)
          : S(`<polygon points="8,8 72,18 64,92 8,96" fill="${W.pink}" opacity="0.35" stroke="${W.pink}" stroke-width="1.5"/><rect x="132" y="45" width="9" height="10" fill="${W.fg}"/><line x1="72" y1="18" x2="132" y2="45" stroke="${W.cyan}" stroke-width="1.2"/>`),
      },
    ],
  },

  /* -------------------- 07. LEADING LINES (7) -------------------- */
  {
    id: 'lines',
    num: '07',
    title: { ru: 'Направляющие линии', en: 'Leading Lines' },
    short: { ru: 'Линии', en: 'Lines' },
    options: [
      {
        id: 'none', badge: 'OFF', hud: 'NO LINES',
        label: { ru: 'Нет', en: 'None' }, sub: { ru: 'Без явных линий', en: 'Omit leading lines' },
        prompt: '',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><circle cx="80" cy="50" r="8" fill="${F.wall}"/>`)
          : S(`<rect x="16" y="14" width="128" height="72" fill="none" stroke="${W.grid}" stroke-dasharray="4 3"/><circle cx="80" cy="50" r="3" fill="${W.muted}"/>`),
      },
      {
        id: 'concrete-fence', badge: 'ROOF', hud: 'SEAMS & RAILS',
        label: { ru: 'Швы бетона и забор', en: 'Concrete Seams & Rails' }, sub: { ru: 'Крыша / сетка', en: 'Rooftop seams' },
        prompt: 'Concrete seams and fence rails',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><polygon points="0,100 80,48 160,100" fill="${F.ground}"/><polygon points="56,100 80,48 104,100" fill="${F.wall}"/><circle cx="80" cy="48" r="5" fill="${F.coral}"/>`)
          : S(`<line x1="80" y1="48" x2="0" y2="96" stroke="${W.cyan}" stroke-width="1.3"/><line x1="80" y1="48" x2="160" y2="96" stroke="${W.cyan}" stroke-width="1.3"/><line x1="80" y1="48" x2="0" y2="28" stroke="${W.pink}"/><line x1="80" y1="48" x2="160" y2="28" stroke="${W.pink}"/>`),
      },
      {
        id: 'curbs-wires', badge: 'CITY', hud: 'CURBS & WIRES',
        label: { ru: 'Бордюры и провода', en: 'Street Curbs & Wires' }, sub: { ru: 'Городская улица', en: 'Urban street lines' },
        prompt: 'Street curbs and overhead power lines',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><polygon points="12,100 80,54 148,100" fill="${F.ground}"/><path d="M0,12 Q80,40 160,12" fill="none" stroke="${F.fig}" stroke-width="2.5"/><path d="M0,26 Q80,50 160,26" fill="none" stroke="${F.coral}" stroke-width="2"/>`)
          : S(`<line x1="80" y1="54" x2="10" y2="98" stroke="${W.fg}" stroke-width="1.5"/><line x1="80" y1="54" x2="150" y2="98" stroke="${W.fg}" stroke-width="1.5"/><path d="M0,12 Q80,38 160,12" fill="none" stroke="${W.cyan}" stroke-width="1.2"/>`),
      },
      {
        id: 'beams-corridor', badge: 'ARCH', hud: 'BEAMS',
        label: { ru: 'Балки / Коридоры', en: 'Architectural Beams' }, sub: { ru: 'Туннельная глубина', en: 'Corridors & girders' },
        prompt: 'Architectural beams and corridors',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.wall}"/><polygon points="0,0 52,32 52,68 0,100" fill="${F.shadow}"/><polygon points="160,0 108,32 108,68 160,100" fill="${F.ground}"/><rect x="52" y="32" width="56" height="36" fill="${F.ochre}"/>`)
          : S(`<rect x="52" y="32" width="56" height="36" fill="none" stroke="${W.fg}" stroke-width="1.2"/><line x1="0" y1="0" x2="52" y2="32" stroke="${W.cyan}"/><line x1="160" y1="0" x2="108" y2="32" stroke="${W.cyan}"/><line x1="0" y1="100" x2="52" y2="68" stroke="${W.cyan}"/><line x1="160" y1="100" x2="108" y2="68" stroke="${W.cyan}"/>`),
      },
      {
        id: 'radial-speed', badge: 'ZOOM', hud: 'RADIAL LINES',
        label: { ru: 'Радиальные линии', en: 'Radial / Explosive Lines' }, sub: { ru: 'Взрыв от центра', en: 'Manga motion burst' },
        prompt: 'Explosive radial speed lines',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><polygon points="80,50 0,0 32,0" fill="${F.ochre}" opacity="0.5"/><polygon points="80,50 160,0 128,0" fill="${F.ochre}" opacity="0.5"/><polygon points="80,50 0,100 32,100" fill="${F.teal}" opacity="0.45"/><polygon points="80,50 160,100 128,100" fill="${F.teal}" opacity="0.45"/><circle cx="80" cy="50" r="10" fill="${F.coral}"/>`)
          : S(`<g stroke="${W.cyan}" stroke-width="1.1"><line x1="80" y1="50" x2="80" y2="4"/><line x1="80" y1="50" x2="80" y2="96"/><line x1="80" y1="50" x2="4" y2="50"/><line x1="80" y1="50" x2="156" y2="50"/><line x1="80" y1="50" x2="18" y2="12"/><line x1="80" y1="50" x2="142" y2="88"/></g><circle cx="80" cy="50" r="10" fill="${W.bg}" stroke="${W.pink}" stroke-width="1.8"/>`),
      },
      {
        id: 'spiral-curve', badge: 'CURV', hud: 'SPIRAL PATH',
        label: { ru: 'Спираль / Изгиб', en: 'Spiral / Curved Path' }, sub: { ru: 'S-образный поток', en: 'Curving S-line' },
        prompt: 'Sweeping spiral and curved leading paths',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.ground}"/><path d="M12,96 C12,50 148,50 148,14" fill="none" stroke="${F.teal}" stroke-width="16"/><circle cx="144" cy="18" r="8" fill="${F.coral}"/>`)
          : S(`<path d="M16,92 C16,48 144,52 144,16" fill="none" stroke="${W.cyan}" stroke-width="1.8"/><circle cx="144" cy="16" r="4" fill="${W.pink}"/>`),
      },
      {
        id: 'diagonal-stairs', badge: 'STEP', hud: 'STAIRS / SHADOWS',
        label: { ru: 'Лестницы / Тени', en: 'Diagonal Stairs / Shadows' }, sub: { ru: 'Ступени и полосы', en: 'Hard diagonal rhythm' },
        prompt: 'Sharp diagonal stairs and cast shadows',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><polygon points="0,100 0,76 32,76 32,58 64,58 64,40 96,40 96,22 160,22 160,100" fill="${F.shadow}"/>`)
          : S(`<polyline points="10,90 42,90 42,70 74,70 74,50 106,50 106,30 148,30" fill="none" stroke="${W.cyan}" stroke-width="1.6"/><line x1="10" y1="90" x2="148" y2="20" stroke="${W.pink}" stroke-dasharray="3 2"/>`),
      },
    ],
  },

  /* -------------------- 08. VANISHING POINT (6) -------------------- */
  {
    id: 'vp',
    num: '08',
    title: { ru: 'Точка схода', en: 'Vanishing Point' },
    short: { ru: 'Точка схода', en: 'VP' },
    options: [
      {
        id: 'between', badge: 'GAP', hud: 'VP: BETWEEN',
        label: { ru: 'Между персонажами', en: 'Between Subjects' }, sub: { ru: 'Точка конфликта', en: 'Racing to the gap' },
        prompt: 'between the subjects',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><polygon points="0,100 80,54 160,100" fill="${F.ground}"/><rect x="22" y="24" width="18" height="54" fill="${F.fig}"/><rect x="120" y="24" width="18" height="54" fill="${F.fig}"/><circle cx="80" cy="54" r="6" fill="${F.coral}"/>`)
          : S(`<line x1="80" y1="54" x2="0" y2="96" stroke="${W.cyan}" stroke-width="1.2"/><line x1="80" y1="54" x2="160" y2="96" stroke="${W.cyan}" stroke-width="1.2"/><rect x="24" y="26" width="14" height="48" fill="${W.fg}"/><rect x="122" y="26" width="14" height="48" fill="${W.fg}"/><circle cx="80" cy="54" r="4" fill="${W.pink}"/>`),
      },
      {
        id: 'center', badge: '1-PT', hud: 'VP: CENTER',
        label: { ru: 'Строго по центру', en: 'Dead Center' }, sub: { ru: '1-точечная симметрия', en: '1-point symmetry' },
        prompt: 'dead center in 1-point symmetry',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><polygon points="0,100 80,50 160,100" fill="${F.ground}"/><circle cx="80" cy="50" r="8" fill="${F.coral}"/>`)
          : S(`<line x1="80" y1="50" x2="0" y2="10" stroke="${W.cyan}"/><line x1="80" y1="50" x2="160" y2="10" stroke="${W.cyan}"/><line x1="80" y1="50" x2="0" y2="90" stroke="${W.cyan}"/><line x1="80" y1="50" x2="160" y2="90" stroke="${W.cyan}"/><circle cx="80" cy="50" r="4" fill="${W.pink}"/>`),
      },
      {
        id: 'left', badge: 'LEFT', hud: 'VP: LEFT',
        label: { ru: 'Сдвиг влево', en: 'Off to Left' }, sub: { ru: 'Левая треть', en: 'Left third VP' },
        prompt: 'off to the left',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><polygon points="0,100 44,50 160,100" fill="${F.ground}"/><circle cx="44" cy="50" r="7" fill="${F.coral}"/>`)
          : S(`<line x1="44" y1="50" x2="0" y2="20" stroke="${W.cyan}"/><line x1="44" y1="50" x2="160" y2="6" stroke="${W.cyan}"/><line x1="44" y1="50" x2="160" y2="94" stroke="${W.cyan}"/><circle cx="44" cy="50" r="4" fill="${W.pink}"/>`),
      },
      {
        id: 'right', badge: 'RIGHT', hud: 'VP: RIGHT',
        label: { ru: 'Сдвиг вправо', en: 'Off to Right' }, sub: { ru: 'Правая треть', en: 'Right third VP' },
        prompt: 'off to the right',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><polygon points="0,100 116,50 160,100" fill="${F.ground}"/><circle cx="116" cy="50" r="7" fill="${F.coral}"/>`)
          : S(`<line x1="116" y1="50" x2="160" y2="20" stroke="${W.cyan}"/><line x1="116" y1="50" x2="0" y2="6" stroke="${W.cyan}"/><line x1="116" y1="50" x2="0" y2="94" stroke="${W.cyan}"/><circle cx="116" cy="50" r="4" fill="${W.pink}"/>`),
      },
      {
        id: 'two-point', badge: '2-PT', hud: '2-POINT VP',
        label: { ru: 'Двухточечная (2-PT)', en: 'Dual (2-Point)' }, sub: { ru: 'Угол здания', en: 'Left + Right VPs' },
        prompt: 'in dramatic two-point perspective',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><polygon points="16,52 80,22 80,82 16,68" fill="${F.wall}"/><polygon points="144,52 80,22 80,82 144,68" fill="${F.shadow}"/>`)
          : S(`<line x1="12" y1="50" x2="80" y2="20" stroke="${W.cyan}"/><line x1="12" y1="50" x2="80" y2="80" stroke="${W.cyan}"/><line x1="148" y1="50" x2="80" y2="20" stroke="${W.cyan}"/><line x1="148" y1="50" x2="80" y2="80" stroke="${W.cyan}"/><line x1="80" y1="20" x2="80" y2="80" stroke="${W.fg}" stroke-width="1.8"/>`),
      },
      {
        id: 'infinite', badge: '∞', hud: 'NO VP / ISO',
        label: { ru: 'Бесконечность / Изо', en: 'Infinite / Isometric' }, sub: { ru: 'Параллельные лучи', en: 'Zero convergence' },
        prompt: 'with infinite parallel orthographic lines',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.ground}"/><rect x="24" y="24" width="112" height="14" fill="${F.teal}"/><rect x="24" y="46" width="112" height="14" fill="${F.ochre}"/><rect x="24" y="68" width="112" height="14" fill="${F.coral}"/>`)
          : S(`<line x1="16" y1="26" x2="144" y2="26" stroke="${W.cyan}"/><line x1="16" y1="50" x2="144" y2="50" stroke="${W.cyan}"/><line x1="16" y1="74" x2="144" y2="74" stroke="${W.cyan}"/>`),
      },
    ],
  },

  /* -------------------- 09. HORIZON & SCALE (7) -------------------- */
  {
    id: 'horizon',
    num: '09',
    title: { ru: 'Горизонт и масштаб', en: 'Horizon & Scale' },
    short: { ru: 'Горизонт', en: 'Horizon' },
    options: [
      {
        id: 'low', badge: '20%', hud: 'LOW HORIZON',
        label: { ru: 'Низкий + огромное небо', en: 'Low Horizon + Vast Sky' }, sub: { ru: '80% неба сверху', en: 'Vast open sky' },
        prompt: 'Low horizon with a vast open sky',
        svg: (flat) => flat
          ? S(`<rect width="160" height="76" fill="${F.sky}"/><rect y="76" width="160" height="24" fill="${F.ground}"/><circle cx="118" cy="28" r="12" fill="${F.ochre}"/>`)
          : S(`<rect y="76" width="160" height="24" fill="${W.grid}" opacity="0.6"/><line x1="0" y1="76" x2="160" y2="76" stroke="${W.cyan}" stroke-width="1.6"/>`),
      },
      {
        id: 'mid', badge: '50%', hud: 'MID HORIZON',
        label: { ru: 'Средний баланс', en: 'Eye-Level Balanced' }, sub: { ru: '50 / 50', en: 'Balanced split' },
        prompt: 'Balanced eye-level horizon',
        svg: (flat) => flat
          ? S(`<rect width="160" height="50" fill="${F.sky}"/><rect y="50" width="160" height="50" fill="${F.ground}"/>`)
          : S(`<rect y="50" width="160" height="50" fill="${W.grid}" opacity="0.5"/><line x1="0" y1="50" x2="160" y2="50" stroke="${W.cyan}" stroke-width="1.6"/>`),
      },
      {
        id: 'high', badge: '80%', hud: 'HIGH HORIZON',
        label: { ru: 'Высокий + земля', en: 'High Horizon + Ground' }, sub: { ru: 'Акцент на землю', en: 'Deep ground plane' },
        prompt: 'High horizon emphasizing a deep ground plane',
        svg: (flat) => flat
          ? S(`<rect width="160" height="24" fill="${F.sky}"/><rect y="24" width="160" height="76" fill="${F.ground}"/>`)
          : S(`<rect y="24" width="160" height="76" fill="${W.grid}" opacity="0.6"/><line x1="0" y1="24" x2="160" y2="24" stroke="${W.cyan}" stroke-width="1.6"/>`),
      },
      {
        id: 'tilted', badge: 'SLANT', hud: 'TILTED HORIZON',
        label: { ru: 'Наклонный горизонт', en: 'Tilted Horizon' }, sub: { ru: 'Диагональный слом', en: 'Slanted dynamic line' },
        prompt: 'Tilted diagonal horizon',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><polygon points="0,78 160,24 160,100 0,100" fill="${F.ground}"/>`)
          : S(`<polygon points="0,78 160,26 160,100 0,100" fill="${W.grid}" opacity="0.55"/><line x1="0" y1="78" x2="160" y2="26" stroke="${W.pink}" stroke-width="1.8"/>`),
      },
      {
        id: 'none', badge: 'FLAT', hud: 'NO HORIZON',
        label: { ru: 'Без горизонта', en: 'No Horizon (Flat/Top)' }, sub: { ru: 'Абстракт / сверху', en: 'Abstract / Top-down' },
        prompt: 'No visible horizon',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.ground}"/><circle cx="80" cy="50" r="24" fill="${F.wall}"/>`)
          : S(`<rect x="14" y="14" width="132" height="72" fill="${W.grid}" opacity="0.25" stroke="${W.grid}"/><line x1="14" y1="50" x2="146" y2="50" stroke="${W.muted}" stroke-dasharray="2 4"/>`),
      },
      {
        id: 'claustrophobic', badge: 'TIGHT', hud: 'TIGHT SPACE',
        label: { ru: 'Клаустрофобия', en: 'Claustrophobic Tight Space' }, sub: { ru: 'Сжатые стены', en: 'Confined enclosed walls' },
        prompt: 'Claustrophobic tight enclosed space',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.shadow}"/><rect x="46" y="16" width="68" height="68" fill="${F.ground}"/><circle cx="80" cy="50" r="10" fill="${F.coral}"/>`)
          : S(`<rect width="46" height="100" fill="${W.grid}"/><rect x="114" width="46" height="100" fill="${W.grid}"/><circle cx="80" cy="50" r="8" fill="${W.pink}"/>`),
      },
      {
        id: 'monumental', badge: 'MEGA', hud: 'MONUMENTAL',
        label: { ru: 'Монументальный масштаб', en: 'Monumental Architecture' }, sub: { ru: 'Гигантские формы', en: 'Towering megalith scale' },
        prompt: 'Monumental architectural scale dwarfing the subject',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><rect x="20" y="10" width="44" height="90" fill="${F.wall}"/><rect x="96" y="4" width="44" height="96" fill="${F.shadow}"/><rect x="78" y="84" width="4" height="12" fill="${F.coral}"/>`)
          : S(`<rect x="20" y="10" width="40" height="86" fill="${W.grid}" stroke="${W.fg}"/><rect x="100" y="4" width="40" height="92" fill="${W.grid}" stroke="${W.fg}"/><rect x="78" y="84" width="4" height="10" fill="${W.pink}"/>`),
      },
    ],
  },

  /* -------------------- 10. OPTICAL & ATMOSPHERIC FX (9) -------------------- */
  {
    id: 'fx',
    num: '10',
    title: { ru: 'Оптические эффекты', en: 'Optical & Atmospheric FX' },
    short: { ru: 'Эффекты', en: 'Optics FX' },
    options: [
      {
        id: 'deep-focus', badge: 'F/11', hud: 'DEEP FOCUS',
        label: { ru: 'Глубокая резкость', en: 'Crisp Deep Focus' }, sub: { ru: 'Резко всё в кадре', en: 'Sharp throughout' },
        prompt: 'Crisp deep focus throughout',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><rect x="20" y="24" width="28" height="52" fill="${F.teal}"/><rect x="66" y="30" width="28" height="46" fill="${F.ochre}"/><rect x="112" y="36" width="28" height="40" fill="${F.coral}"/>`)
          : S(`<rect x="22" y="22" width="28" height="56" fill="none" stroke="${W.fg}" stroke-width="1.5"/><rect x="66" y="28" width="28" height="44" fill="none" stroke="${W.fg}" stroke-width="1.5"/><rect x="110" y="34" width="28" height="32" fill="none" stroke="${W.fg}" stroke-width="1.5"/>`),
      },
      {
        id: 'mirage', badge: 'WARP', hud: 'MIRAGE WARP',
        label: { ru: 'Марево / Рефракция', en: 'Mirage / Heat Haze' }, sub: { ru: 'Искажение линий', en: 'Wavy mirage bend' },
        prompt: 'Heat haze mirage distortion bending background lines',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><path d="M0,48 Q40,36 80,48 T160,48 L160,100 L0,100 Z" fill="${F.ochre}" opacity="0.45"/><path d="M0,66 Q40,54 80,66 T160,66 L160,100 L0,100 Z" fill="${F.ground}"/>`)
          : S(`<path d="M10,26 Q45,26 65,19 T115,29 T150,26" fill="none" stroke="${W.cyan}" stroke-width="1.4"/><path d="M10,48 Q45,48 65,40 T115,54 T150,48" fill="none" stroke="${W.pink}" stroke-width="1.4"/><path d="M10,70 Q45,70 65,62 T115,76 T150,70" fill="none" stroke="${W.cyan}" stroke-width="1.4"/>`),
      },
      {
        id: 'bokeh', badge: 'F/1.4', hud: 'SOFT BOKEH',
        label: { ru: 'Малая ГРИП + Боке', en: 'Shallow DOF + Bokeh' }, sub: { ru: 'Мягкий фон', en: 'Soft background bokeh' },
        prompt: 'Shallow depth of field with soft bokeh',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.wall}"/><circle cx="34" cy="30" r="16" fill="${F.teal}" opacity="0.5"/><circle cx="126" cy="32" r="20" fill="${F.ochre}" opacity="0.5"/><rect x="64" y="24" width="32" height="52" fill="${F.fig}"/>`)
          : S(`<circle cx="34" cy="30" r="14" fill="${W.cyan}" opacity="0.22"/><circle cx="122" cy="28" r="18" fill="${W.pink}" opacity="0.22"/><rect x="64" y="24" width="32" height="52" fill="${W.fg}" stroke="${W.pink}" stroke-width="1.4"/>`),
      },
      {
        id: 'chromatic', badge: 'RGB', hud: 'CHROMATIC',
        label: { ru: 'Хроматич. аберрация', en: 'Chromatic Aberration' }, sub: { ru: 'Сдвиг RGB по краям', en: 'Cyan/Magenta edges' },
        prompt: 'Chromatic aberration at frame edges',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.ground}"/><rect x="44" y="22" width="60" height="56" fill="${F.teal}"/><rect x="56" y="22" width="60" height="56" fill="${F.coral}"/><rect x="50" y="22" width="60" height="56" fill="${F.fig}"/>`)
          : S(`<rect x="46" y="22" width="60" height="56" fill="none" stroke="${W.cyan}" stroke-width="2"/><rect x="54" y="22" width="60" height="56" fill="none" stroke="${W.pink}" stroke-width="2"/><rect x="50" y="22" width="60" height="56" fill="none" stroke="${W.fg}" stroke-width="1.5"/>`),
      },
      {
        id: 'vignette', badge: 'RIM', hud: 'VIGNETTE',
        label: { ru: 'Тяжёлая виньетка', en: 'Heavy Vignette / Tunnel' }, sub: { ru: 'Тёмное кольцо', en: 'Dark tunnel rim' },
        prompt: 'Heavy vignette tunnel framing the edges',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.shadow}"/><circle cx="80" cy="50" r="34" fill="${F.sky}"/><circle cx="80" cy="50" r="12" fill="${F.coral}"/>`)
          : S(`<rect width="160" height="100" fill="${W.fg}" opacity="0.45"/><circle cx="80" cy="50" r="36" fill="${W.bg}" stroke="${W.pink}" stroke-width="1.5"/>`),
      },
      {
        id: 'anamorphic-flare', badge: 'FLARE', hud: 'LENS FLARE',
        label: { ru: 'Анаморфный блик', en: 'Anamorphic Lens Flare' }, sub: { ru: 'Горизонтальный луч', en: 'Horizontal cyan streak' },
        prompt: 'Anamorphic horizontal lens flare streaking across the frame',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.shadow}"/><rect y="45" width="160" height="10" fill="${F.teal}" opacity="0.7"/><circle cx="80" cy="50" r="12" fill="${F.ochre}"/>`)
          : S(`<line x1="4" y1="50" x2="156" y2="50" stroke="${W.cyan}" stroke-width="3" opacity="0.45"/><line x1="16" y1="50" x2="144" y2="50" stroke="${W.cyan}" stroke-width="1.5"/><circle cx="80" cy="50" r="4" fill="#ffffff"/>`),
      },
      {
        id: 'motion-blur', badge: 'WHIP', hud: 'MOTION BLUR',
        label: { ru: 'Смаз / Спидлайны', en: 'Motion Blur / Speed Lines' }, sub: { ru: 'Полосы движения', en: 'Dynamic speed streaks' },
        prompt: 'Dynamic motion blur and speed lines',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.sky}"/><rect x="10" y="24" width="110" height="6" fill="${F.teal}"/><rect x="30" y="47" width="120" height="6" fill="${F.ochre}"/><rect x="16" y="70" width="100" height="6" fill="${F.teal}"/><circle cx="80" cy="50" r="12" fill="${F.coral}"/>`)
          : S(`<g stroke="${W.cyan}" stroke-width="1.4"><line x1="10" y1="24" x2="136" y2="24"/><line x1="24" y1="42" x2="150" y2="42"/><line x1="8" y1="58" x2="142" y2="58"/><line x1="30" y1="76" x2="154" y2="76"/></g><circle cx="80" cy="50" r="10" fill="${W.pink}"/>`),
      },
      {
        id: 'film-grain', badge: '35MM', hud: 'GRAIN + HALO',
        label: { ru: 'Зерно + Галяция', en: 'Film Grain + Halation' }, sub: { ru: 'Аналоговая плёнка', en: 'Analog film texture' },
        prompt: 'Analog 35mm film grain with warm red halation glow',
        svg: (flat) => flat
          ? S(`<rect width="160" height="100" fill="${F.shadow}"/><circle cx="80" cy="50" r="24" fill="${F.coral}" opacity="0.45"/><circle cx="80" cy="50" r="12" fill="${F.ochre}"/>`)
          : S(`<circle cx="80" cy="50" r="22" fill="${W.pink}" opacity="0.22"/><circle cx="80" cy="50" r="10" fill="${W.fg}"/><circle cx="32" cy="28" r="1.5" fill="${W.muted}"/><circle cx="122" cy="70" r="1.5" fill="${W.muted}"/><circle cx="48" cy="74" r="1.5" fill="${W.muted}"/>`),
      },
      {
        id: 'split-diopter', badge: 'SPLIT', hud: 'SPLIT-DIOPTER',
        label: { ru: 'Сплит-диоптр фокус', en: 'Split-Diopter Dual Focus' }, sub: { ru: 'Ближний + дальний', en: 'Dual near + far focus' },
        prompt: 'Split-diopter dual focus keeping both foreground and background sharp',
        svg: (flat) => flat
          ? S(`<rect width="80" height="100" fill="${F.wall}"/><rect x="80" width="80" height="100" fill="${F.sky}"/><circle cx="40" cy="54" r="18" fill="${F.coral}"/><circle cx="122" cy="40" r="8" fill="${F.fig}"/>`)
          : S(`<line x1="80" y1="8" x2="80" y2="92" stroke="${W.cyan}" stroke-width="1.5" stroke-dasharray="4 2"/><circle cx="38" cy="54" r="18" fill="${W.fg}" stroke="${W.pink}" stroke-width="1.4"/><circle cx="122" cy="40" r="8" fill="${W.fg}" stroke="${W.pink}" stroke-width="1.4"/>`),
      },
    ],
  },
];

/* ==========================================================================
   4. 6 QUICK PRESETS
   ========================================================================== */
export const OPTICS_PRESETS: OpticsPreset[] = [
  {
    id: 'rooftop',
    name: 'Rooftop Standoff 18mm',
    values: {
      angle: 'low-angle',
      lens: '18mm',
      position: 'above-ground',
      shot: 'full-shot',
      anchor: 'sneaker',
      anchorSide: 'left',
      foreshortening: 'strong',
      lines: 'concrete-fence',
      vp: 'between',
      horizon: 'low',
      fx: 'mirage',
    },
  },
  {
    id: 'neonoir',
    name: 'Neo-Noir Anamorphic',
    values: {
      angle: 'dutch-angle',
      lens: 'anamorphic',
      position: 'off-axis',
      shot: 'medium',
      anchor: 'pillar',
      anchorSide: 'right',
      foreshortening: 'subtle',
      lines: 'diagonal-stairs',
      vp: 'two-point',
      horizon: 'tilted',
      fx: 'anamorphic-flare',
    },
  },
  {
    id: 'fisheye',
    name: 'Surreal Fisheye',
    values: {
      angle: 'worms-eye',
      lens: 'fisheye-8mm',
      position: 'above-ground',
      shot: 'full-shot',
      anchor: 'hand',
      anchorSide: 'bottom',
      foreshortening: 'extreme',
      lines: 'radial-speed',
      vp: 'center',
      horizon: 'low',
      fx: 'chromatic',
    },
  },
  {
    id: 'isometric',
    name: 'Isometric Diorama',
    values: {
      angle: 'isometric',
      lens: 'tilt-shift',
      position: 'hovering',
      shot: 'extreme-wide',
      anchor: 'none',
      anchorSide: 'bottom',
      foreshortening: 'none',
      lines: 'beams-corridor',
      vp: 'infinite',
      horizon: 'high',
      fx: 'deep-focus',
    },
  },
  {
    id: 'cctv',
    name: 'CCTV Surveillance',
    values: {
      angle: 'cctv',
      lens: '14mm',
      position: 'distant-vantage',
      shot: 'full-shot',
      anchor: 'none',
      anchorSide: 'both',
      foreshortening: 'strong',
      lines: 'beams-corridor',
      vp: 'left',
      horizon: 'high',
      fx: 'vignette',
    },
  },
  {
    id: 'split',
    name: 'Split-Diopter Tension',
    values: {
      angle: 'eye-level',
      lens: 'split-diopter-lens',
      position: 'tucked-behind',
      shot: 'mcu',
      anchor: 'weapon',
      anchorSide: 'left',
      foreshortening: 'strong',
      lines: 'none',
      vp: 'right',
      horizon: 'mid',
      fx: 'split-diopter',
    },
  },
];

export const DEFAULT_OPTICS_VALUES: OpticsValues = { ...OPTICS_PRESETS[0].values };

export const OPTICS_TOTAL_OPTIONS: number = OPTICS_SECTIONS.reduce(
  (sum, section) => sum + section.options.length,
  0
);
