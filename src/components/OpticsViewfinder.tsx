import React, { useMemo } from 'react';
import {
  Copy,
  Grid3X3,
  Lock,
  Power,
  RefreshCw,
  Unlock,
} from 'lucide-react';
import type {
  OpticsFormat,
  OpticsGfxMode,
  OpticsLang,
  OpticsPreset,
  OpticsSectionId,
  OpticsValues,
} from '../types/studio';
import { F, OPTICS_I18N, OPTICS_PRESETS, W } from '../data/opticsData';
import { getOpticsOption } from '../utils/opticsPrompt';

export interface OpticsViewfinderProps {
  values: OpticsValues;
  lang: OpticsLang;
  gfxMode: OpticsGfxMode;
  opticsEnabled: boolean;
  opticsFormat: OpticsFormat;
  showThirds: boolean;
  lockAllOptics: boolean;
  onToggleOptics: () => void;
  onToggleGfxMode: (mode: OpticsGfxMode) => void;
  onToggleThirds: () => void;
  onChangeFormat: (format: OpticsFormat) => void;
  onSelectPreset: (preset: OpticsPreset) => void;
  onMutateOptics: () => void;
  onToggleLockAll: () => void;
  onCopyOpticsOnly: () => void;
  onJumpToSection: (sectionId: OpticsSectionId) => void;
  activePresetId: string | null;
}

function buildCompositeSvgInner(
  v: OpticsValues,
  isFlat: boolean,
  showThirds: boolean
): string {
  let horizonY = 135;
  if (v.horizon === 'low') horizonY = 204;
  if (v.horizon === 'high') horizonY = 70;
  if (v.horizon === 'none') horizonY = 290;

  let rotDeg = 0;
  if (v.angle === 'dutch-angle' || v.horizon === 'tilted') rotDeg = -13;
  if (v.angle === 'inverted') rotDeg = 180;

  let vpX = 240;
  let vpY = v.horizon === 'none' ? 135 : horizonY;
  if (v.vp === 'left') vpX = 135;
  if (v.vp === 'right') vpX = 345;
  if (v.angle === 'worms-eye') vpY = 44;

  // Sky & Ground Planes
  let planesMarkup = '';
  if (isFlat) {
    planesMarkup = `<rect x="-80" y="-80" width="640" height="430" fill="${F.sky}"/>`;
    if (v.horizon !== 'none') {
      planesMarkup += `<rect x="-80" y="${horizonY}" width="640" height="320" fill="${F.ground}"/>`;
    }
    if (v.horizon === 'low') {
      planesMarkup += `<circle cx="370" cy="64" r="24" fill="${F.ochre}"/>`;
    }
    if (v.horizon === 'monumental') {
      planesMarkup += `<rect x="20" y="0" width="90" height="270" fill="${F.wall}"/><rect x="370" y="0" width="90" height="270" fill="${F.shadow}"/>`;
    }
    if (v.horizon === 'claustrophobic') {
      planesMarkup += `<rect x="-40" y="0" width="150" height="270" fill="${F.shadow}"/><rect x="370" y="0" width="150" height="270" fill="${F.shadow}"/>`;
    }
  } else {
    if (v.horizon !== 'none') {
      planesMarkup = `<rect x="-80" y="${horizonY}" width="640" height="320" fill="${W.grid}" opacity="0.34"/><line x1="-80" y1="${horizonY}" x2="560" y2="${horizonY}" stroke="${W.cyan}" stroke-width="1.2" opacity="0.75"/>`;
    }
  }

  // Grid / Leading Lines Layer
  let gridMarkup = '';
  if (v.angle === 'isometric' || v.vp === 'infinite') {
    if (isFlat) {
      gridMarkup = `<polygon points="240,68 330,112 240,156 150,112" fill="${F.ochre}" opacity="0.85"/><polygon points="150,112 240,156 240,218 150,174" fill="${F.teal}"/><polygon points="330,112 240,156 240,218 330,174" fill="${F.wall}"/>`;
    } else {
      for (let i = -240; i <= 720; i += 48) {
        gridMarkup += `<line x1="${i}" y1="0" x2="${i + 468}" y2="270" stroke="${W.cyan}" stroke-width="0.7" opacity="0.28"/>`;
        gridMarkup += `<line x1="${i}" y1="270" x2="${i + 468}" y2="0" stroke="${W.cyan}" stroke-width="0.7" opacity="0.28"/>`;
      }
    }
  } else if (v.angle === 'birds-eye') {
    gridMarkup = isFlat
      ? `<rect x="40" y="24" width="400" height="222" fill="${F.wall}" opacity="0.6"/>`
      : `<circle cx="240" cy="135" r="95" fill="none" stroke="${W.cyan}" stroke-dasharray="4 4" opacity="0.45"/><line x1="240" y1="0" x2="240" y2="270" stroke="${W.grid}"/><line x1="0" y1="135" x2="480" y2="135" stroke="${W.grid}"/>`;
  } else if (v.lens === 'fisheye-8mm') {
    gridMarkup = isFlat
      ? `<circle cx="240" cy="135" r="126" fill="${F.wall}" opacity="0.25"/>`
      : `<circle cx="240" cy="135" r="126" fill="none" stroke="${W.cyan}" stroke-width="1.2" opacity="0.5"/><ellipse cx="240" cy="135" rx="68" ry="126" fill="none" stroke="${W.grid}"/><ellipse cx="240" cy="135" rx="126" ry="62" fill="none" stroke="${W.grid}"/>`;
  } else if (v.lines !== 'none') {
    const spread =
      v.lens === '14mm'
        ? 2.2
        : v.lens === '18mm'
        ? 1.7
        : v.lens === '200mm'
        ? 0.35
        : v.lens === '85mm'
        ? 0.55
        : 1.1;
    if (isFlat) {
      gridMarkup = `<polygon points="${vpX},${vpY} ${vpX - 180 * spread},300 ${vpX + 180 * spread},300" fill="${F.wall}" opacity="0.65"/>`;
      if (v.lines === 'radial-speed') {
        gridMarkup += `<polygon points="${vpX},${vpY} 0,0 70,0" fill="${F.ochre}" opacity="0.25"/><polygon points="${vpX},${vpY} 480,0 410,0" fill="${F.ochre}" opacity="0.25"/>`;
      }
    } else {
      [-240, -140, -60, 60, 140, 240].forEach((dx) => {
        gridMarkup += `<line x1="${vpX}" y1="${vpY}" x2="${vpX + dx * spread}" y2="300" stroke="${W.cyan}" stroke-width="0.9" opacity="0.34"/>`;
      });
    }
  }

  // Subject Silhouettes
  const figFill = isFlat ? F.fig : W.fg;
  const headFill = isFlat ? F.coral : W.fg;
  const drawFig = (cx: number, baseY: number, sc: number): string => `
    <g transform="translate(${cx}, ${baseY}) scale(${sc})">
      ${isFlat ? `<ellipse cx="6" cy="2" rx="18" ry="5" fill="${F.shadow}" opacity="0.5"/>` : ''}
      <circle cx="0" cy="-76" r="10" fill="${headFill}"/>
      <path d="M-13,-62 L13,-62 L10,-28 L13,0 L4,0 L0,-26 L-4,0 L-13,0 L-10,-28 Z" fill="${figFill}"/>
    </g>
  `;

  let subjectMarkup = '';
  const baseLine = v.horizon === 'none' ? 185 : Math.min(242, horizonY + 34);
  if (v.angle === 'birds-eye') {
    subjectMarkup = `<ellipse cx="240" cy="135" rx="30" ry="15" fill="${figFill}"/><circle cx="240" cy="135" r="10" fill="${isFlat ? F.coral : W.bg}" ${isFlat ? '' : `stroke="${W.pink}" stroke-width="2"`}/>`;
  } else if (v.angle === 'isometric' && isFlat) {
    subjectMarkup = '';
  } else if (v.shot === 'extreme-wide') {
    subjectMarkup = drawFig(240, Math.min(220, horizonY + 14), 0.36);
  } else if (v.shot === 'full-shot') {
    subjectMarkup = drawFig(176, baseLine, 1.1) + drawFig(304, baseLine, 1.1);
  } else if (v.shot === 'cowboy') {
    subjectMarkup = drawFig(240, 295, 1.85);
  } else if (v.shot === 'medium') {
    subjectMarkup = drawFig(240, 340, 2.35);
  } else if (v.shot === 'mcu') {
    subjectMarkup = `<circle cx="240" cy="108" r="34" fill="${headFill}"/><path d="M168,270 C168,166 312,166 312,270 Z" fill="${figFill}"/>`;
  } else if (v.shot === 'close-up') {
    subjectMarkup = `<circle cx="240" cy="128" r="50" fill="${headFill}"/><path d="M140,270 C140,195 340,195 340,270 Z" fill="${figFill}"/>`;
  } else if (v.shot === 'ecu') {
    subjectMarkup = isFlat
      ? `<path d="M110,135 Q240,42 370,135 Q240,228 110,135 Z" fill="${F.fig}"/><circle cx="240" cy="135" r="38" fill="${F.teal}"/><circle cx="240" cy="135" r="16" fill="${F.coral}"/>`
      : `<path d="M110,135 Q240,42 370,135 Q240,228 110,135 Z" fill="none" stroke="${W.fg}" stroke-width="2.5"/><circle cx="240" cy="135" r="38" fill="${W.cyan}" opacity="0.3" stroke="${W.cyan}" stroke-width="2"/><circle cx="240" cy="135" r="14" fill="${W.pink}"/>`;
  }

  // Foreground Anchor
  const aScale =
    v.foreshortening === 'none'
      ? 0.65
      : v.foreshortening === 'subtle'
      ? 0.85
      : v.foreshortening === 'extreme'
      ? 1.42
      : 1.12;
  let anchorMarkup = '';
  const ancFill = isFlat ? F.coral : W.pink;
  const ancOp = isFlat ? '0.95' : '0.78';
  const ancStroke = isFlat ? 'none' : W.fg;
  if (v.anchor !== 'none') {
    if (v.anchorSide === 'left') {
      anchorMarkup = `<g transform="translate(0,270) scale(${aScale}) translate(0,-270)"><path d="M-8,275 L24,166 L108,186 L128,275 Z" fill="${ancFill}" opacity="${ancOp}" stroke="${ancStroke}" stroke-width="1.4"/></g>`;
    } else if (v.anchorSide === 'right') {
      anchorMarkup = `<g transform="translate(480,270) scale(${aScale}) translate(-480,-270)"><path d="M488,275 L456,166 L372,186 L352,275 Z" fill="${ancFill}" opacity="${ancOp}" stroke="${ancStroke}" stroke-width="1.4"/></g>`;
    } else if (v.anchorSide === 'bottom') {
      anchorMarkup = `<g transform="translate(240,270) scale(${aScale}) translate(-240,-270)"><path d="M170,275 L196,178 L284,178 L310,275 Z" fill="${ancFill}" opacity="${ancOp}" stroke="${ancStroke}" stroke-width="1.4"/></g>`;
    } else if (v.anchorSide === 'both') {
      anchorMarkup = `<rect x="0" y="0" width="44" height="270" fill="${isFlat ? F.shadow : W.pink}" opacity="${isFlat ? 0.85 : 0.3}"/><rect x="436" y="0" width="44" height="270" fill="${isFlat ? F.shadow : W.pink}" opacity="${isFlat ? 0.85 : 0.3}"/>`;
    }
  }

  // FX Overlays
  let fxMarkup = '';
  if (v.fx === 'mirage') {
    fxMarkup = `<path d="M150,${horizonY - 12} Q195,${horizonY - 24} 240,${horizonY - 12} T330,${horizonY - 12}" fill="none" stroke="${isFlat ? F.ochre : W.pink}" stroke-width="2" opacity="0.8"/>`;
  } else if (v.fx === 'bokeh') {
    fxMarkup = `<circle cx="80" cy="68" r="26" fill="${isFlat ? F.teal : W.cyan}" opacity="0.22"/><circle cx="395" cy="62" r="34" fill="${isFlat ? F.ochre : W.pink}" opacity="0.22"/>`;
  } else if (v.fx === 'split-diopter' || v.lens === 'split-diopter-lens') {
    fxMarkup = `<line x1="240" y1="0" x2="240" y2="270" stroke="${isFlat ? F.ochre : W.cyan}" stroke-width="2" stroke-dasharray="6 4"/>`;
  } else if (v.fx === 'anamorphic-flare') {
    fxMarkup = `<line x1="0" y1="120" x2="480" y2="120" stroke="${isFlat ? F.teal : W.cyan}" stroke-width="4" opacity="0.45"/><circle cx="240" cy="120" r="7" fill="#fff" opacity="0.85"/>`;
  } else if (v.fx === 'chromatic') {
    fxMarkup = `<rect x="4" y="4" width="472" height="262" fill="none" stroke="${W.cyan}" stroke-width="2" opacity="0.6"/><rect x="8" y="4" width="472" height="262" fill="none" stroke="${W.pink}" stroke-width="2" opacity="0.6"/>`;
  }

  // Frame Masks
  let maskMarkup = '';
  if (v.lens === 'anamorphic') {
    maskMarkup += `<rect x="0" y="0" width="480" height="34" fill="#000" opacity="0.88"/><rect x="0" y="236" width="480" height="34" fill="#000" opacity="0.88"/>`;
  }
  if (v.angle === 'peephole' || v.fx === 'vignette') {
    maskMarkup += `<path d="M0,0 H480 V270 H0 Z M240,135 m-105,0 a105,105 0 1,0 210,0 a105,105 0 1,0 -210,0" fill="#000" fill-rule="evenodd" opacity="0.72"/>`;
  }
  if (v.angle === 'frame-in-frame') {
    maskMarkup += `<path d="M0,0 H480 V270 H0 Z M64,28 V242 H416 V28 Z" fill="#000" fill-rule="evenodd" opacity="0.58"/>`;
  }

  const thirdsMarkup =
    showThirds && !isFlat
      ? `<g stroke="${W.fg}" stroke-width="0.6" opacity="0.16">
          <line x1="160" y1="0" x2="160" y2="270"/><line x1="320" y1="0" x2="320" y2="270"/>
          <line x1="0" y1="90" x2="480" y2="90"/><line x1="0" y1="180" x2="480" y2="180"/>
        </g>`
      : '';

  const vpMarker = !isFlat
    ? `<circle cx="${vpX}" cy="${vpY}" r="4.5" fill="none" stroke="${W.pink}" stroke-width="1.5"/><circle cx="${vpX}" cy="${vpY}" r="1.5" fill="${W.pink}"/>`
    : '';

  return `
    <g transform="rotate(${rotDeg} 240 135)">
      ${planesMarkup}
      ${gridMarkup}
      ${vpMarker}
      ${subjectMarkup}
      ${anchorMarkup}
    </g>
    ${fxMarkup}
    ${maskMarkup}
    ${thirdsMarkup}
  `;
}

export const OpticsViewfinder: React.FC<OpticsViewfinderProps> = ({
  values,
  lang,
  gfxMode,
  opticsEnabled,
  opticsFormat,
  showThirds,
  lockAllOptics,
  onToggleOptics,
  onToggleGfxMode,
  onToggleThirds,
  onChangeFormat,
  onSelectPreset,
  onMutateOptics,
  onToggleLockAll,
  onCopyOpticsOnly,
  onJumpToSection,
  activePresetId,
}) => {
  const isFlat = gfxMode === 'flat';
  const i18n = OPTICS_I18N[lang];

  const lensOpt = getOpticsOption('lens', values.lens);
  const angleOpt = getOpticsOption('angle', values.angle);
  const shotOpt = getOpticsOption('shot', values.shot);
  const anchorOpt = getOpticsOption('anchor', values.anchor);
  const foreOpt = getOpticsOption('foreshortening', values.foreshortening);
  const fxOpt = getOpticsOption('fx', values.fx);

  const hudModeText =
    values.angle === 'cctv'
      ? '● REC 04:19:26'
      : isFlat
      ? '■ 2D FLAT'
      : '● WIREFRAME';

  const svgInner = useMemo(
    () => buildCompositeSvgInner(values, isFlat, showThirds),
    [values, isFlat, showThirds]
  );

  const badges: Array<{
    key: string;
    value: string;
    sectionId: OpticsSectionId;
  }> = [
    { key: 'CAM', value: angleOpt.badge, sectionId: 'angle' },
    { key: 'LENS', value: lensOpt.badge, sectionId: 'lens' },
    { key: 'SHOT', value: shotOpt.badge, sectionId: 'shot' },
    { key: 'FG', value: anchorOpt.badge, sectionId: 'anchor' },
    { key: 'DEPTH', value: foreOpt.badge, sectionId: 'foreshortening' },
    { key: 'FX', value: fxOpt.badge, sectionId: 'fx' },
  ];

  return (
    <section
      aria-label="Live Composite Viewfinder"
      className="flex flex-col border-2 border-[#2b6777] dark:border-[#52ab98] bg-[#ffffff] dark:bg-[#0e1c22] shadow-[4px_4px_0px_0px_#2b6777] dark:shadow-[4px_4px_0px_0px_#52ab98]"
    >
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b-2 border-[#2b6777] dark:border-[#52ab98] bg-[#f2f2f2] dark:bg-[#0a151a]">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`text-xs leading-none ${
              opticsEnabled
                ? 'text-[#d9116e] dark:text-[#ff2e93]'
                : 'text-[#6c8491] dark:text-[#6c8a96]'
            }`}
          >
            ●
          </span>
          <span className="font-mono text-[10px] font-bold tracking-[0.1em] uppercase text-[#2b6777] dark:text-[#c8d8e4] truncate">
            {i18n.liveViewfinder}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleOptics}
          aria-pressed={opticsEnabled}
          className={`inline-flex items-center gap-1 px-2 py-0.5 font-mono text-[9.5px] font-bold tracking-wider uppercase border-2 transition-colors ${
            opticsEnabled
              ? 'border-[#2b6777] bg-[#2b6777] text-white dark:border-[#52ab98] dark:bg-[#52ab98] dark:text-[#081217]'
              : 'border-[#6c8491] bg-transparent text-[#6c8491] dark:border-[#6c8a96] dark:text-[#6c8a96] hover:border-[#2b6777] dark:hover:border-[#52ab98]'
          }`}
        >
          <Power className="w-2.5 h-2.5" />
          <span>{opticsEnabled ? 'OPTICS: ON' : 'OPTICS: OFF'}</span>
        </button>
      </div>

      {/* Controls Sub-bar: WIREFRAME/2D FLAT, GRID 3x3, LOCK ALL, MUTATE */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 px-3 py-1.5 border-b border-[#2b6777]/30 dark:border-[#52ab98]/30 bg-[#f6f8fa] dark:bg-[#0b181d]">
        <div
          className="inline-flex border border-[#2b6777] dark:border-[#52ab98] overflow-hidden"
          role="group"
          aria-label="Graphics Mode"
        >
          <button
            type="button"
            onClick={() => onToggleGfxMode('wireframe')}
            className={`px-2 py-1 font-mono text-[9.5px] font-bold tracking-wider uppercase transition-colors ${
              !isFlat
                ? 'bg-[#d9116e] dark:bg-[#ff2e93] text-white'
                : 'bg-white dark:bg-[#0e1c22] text-[#2b6777] dark:text-[#c8d8e4] hover:bg-[#c8d8e4]/40 dark:hover:bg-[#1e3b47]'
            }`}
          >
            WIREFRAME
          </button>
          <button
            type="button"
            onClick={() => onToggleGfxMode('flat')}
            className={`px-2 py-1 font-mono text-[9.5px] font-bold tracking-wider uppercase border-l border-[#2b6777] dark:border-[#52ab98] transition-colors ${
              isFlat
                ? 'bg-[#d9116e] dark:bg-[#ff2e93] text-white'
                : 'bg-white dark:bg-[#0e1c22] text-[#2b6777] dark:text-[#c8d8e4] hover:bg-[#c8d8e4]/40 dark:hover:bg-[#1e3b47]'
            }`}
          >
            2D FLAT
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onToggleThirds}
            aria-pressed={showThirds}
            className={`inline-flex items-center gap-1 px-1.5 py-1 font-mono text-[9.5px] font-bold uppercase border transition-colors ${
              showThirds
                ? 'border-[#d9116e] text-[#d9116e] bg-[#d9116e]/10 dark:border-[#ff2e93] dark:text-[#ff2e93] dark:bg-[#ff2e93]/15'
                : 'border-[#2b6777]/40 dark:border-[#52ab98]/40 text-[#6c8491] dark:text-[#6c8a96] hover:border-[#2b6777] dark:hover:border-[#52ab98]'
            }`}
          >
            <Grid3X3 className="w-2.5 h-2.5" />
            <span>GRID 3×3</span>
          </button>

          <button
            type="button"
            onClick={onToggleLockAll}
            aria-pressed={lockAllOptics}
            className={`inline-flex items-center gap-1 px-1.5 py-1 font-mono text-[9.5px] font-bold uppercase border transition-colors ${
              lockAllOptics
                ? 'border-[#d9116e] text-[#d9116e] bg-[#d9116e]/10 dark:border-[#ff2e93] dark:text-[#ff2e93] dark:bg-[#ff2e93]/15'
                : 'border-[#2b6777]/40 dark:border-[#52ab98]/40 text-[#2b6777] dark:text-[#c8d8e4] hover:border-[#2b6777] dark:hover:border-[#52ab98]'
            }`}
          >
            {lockAllOptics ? (
              <Lock className="w-2.5 h-2.5" />
            ) : (
              <Unlock className="w-2.5 h-2.5" />
            )}
            <span>{lockAllOptics ? 'UNLOCK ALL' : 'LOCK ALL'}</span>
          </button>

          <button
            type="button"
            onClick={onMutateOptics}
            className="inline-flex items-center gap-1 px-1.5 py-1 font-mono text-[9.5px] font-bold uppercase border border-[#2b6777] dark:border-[#52ab98] bg-[#2b6777]/10 dark:bg-[#52ab98]/15 text-[#2b6777] dark:text-[#52ab98] hover:bg-[#2b6777] hover:text-white dark:hover:bg-[#52ab98] dark:hover:text-[#081217] transition-colors"
          >
            <RefreshCw className="w-2.5 h-2.5" />
            <span>{i18n.mutate}</span>
          </button>
        </div>
      </div>

      {/* Composite 16:9 SVG Viewfinder */}
      <div className="p-2.5 flex flex-col gap-2.5">
        <div
          className="relative w-full aspect-video border-2 border-[#2b6777] dark:border-[#52ab98] overflow-hidden"
          style={{
            backgroundColor: isFlat ? 'var(--flat-sky)' : 'var(--svg-bg)',
          }}
        >
          {/* Top HUD */}
          <div
            className={`pointer-events-none absolute top-1.5 left-2 right-2 z-10 flex items-center justify-between font-mono text-[9.5px] font-bold tracking-[0.06em] ${
              isFlat
                ? 'px-1.5 py-0.5 bg-white/75 dark:bg-black/35 text-[#181a20] dark:text-[#eae6df]'
                : 'text-[#2b6777] dark:text-[#52ab98] drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]'
            }`}
          >
            <span>
              {lensOpt.hud} // {angleOpt.hud}
            </span>
            <span className="text-[#d9116e] dark:text-[#ff2e93]">
              {hudModeText}
            </span>
          </div>

          <svg
            viewBox="0 0 480 270"
            xmlns="http://www.w3.org/2000/svg"
            className={`w-full h-full block transition-opacity ${
              opticsEnabled ? 'opacity-100' : 'opacity-30 grayscale'
            }`}
            // Static trusted SVG markup built purely from local optics state constants
            dangerouslySetInnerHTML={{ __html: svgInner }}
          />

          {/* Bottom HUD */}
          <div
            className={`pointer-events-none absolute bottom-1.5 left-2 right-2 z-10 flex items-center justify-between font-mono text-[9px] font-semibold tracking-[0.05em] ${
              isFlat
                ? 'px-1.5 py-0.5 bg-white/75 dark:bg-black/35 text-[#181a20] dark:text-[#eae6df]'
                : 'text-[#6c8491] dark:text-[#c8d8e4] drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]'
            }`}
          >
            <span>{shotOpt.hud}</span>
            <span>{fxOpt.hud}</span>
          </div>

          {/* Bypassed Overlay */}
          {!opticsEnabled && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2.5 bg-[#f2f2f2]/80 dark:bg-[#081217]/80 backdrop-blur-[1px] border-2 border-dashed border-[#d9116e] dark:border-[#ff2e93]">
              <div className="px-3 py-1 bg-[#d9116e] dark:bg-[#ff2e93] text-white font-mono text-[11px] font-bold tracking-[0.14em] uppercase">
                OPTICS BYPASSED // OFF
              </div>
              <button
                type="button"
                onClick={onToggleOptics}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[10px] font-bold tracking-wider uppercase border-2 border-[#2b6777] dark:border-[#52ab98] bg-white dark:bg-[#0e1c22] text-[#2b6777] dark:text-[#52ab98] hover:bg-[#2b6777] hover:text-white dark:hover:bg-[#52ab98] dark:hover:text-[#081217] transition-colors shadow-[2px_2px_0px_0px_#2b6777] dark:shadow-[2px_2px_0px_0px_#52ab98]"
              >
                <Power className="w-3 h-3" />
                <span>ENABLE OPTICS</span>
              </button>
            </div>
          )}
        </div>

        {/* Active Parameter Badges (Click to jump to section) */}
        <div className="flex flex-wrap gap-1">
          {badges.map((badge) => (
            <button
              key={badge.key}
              type="button"
              onClick={() => onJumpToSection(badge.sectionId)}
              title={`Jump to ${badge.key} section`}
              className="inline-flex items-center gap-1 px-1.5 py-0.5 font-mono text-[9.5px] font-semibold border border-[#2b6777]/40 dark:border-[#52ab98]/40 bg-[#f6f8fa] dark:bg-[#091318] text-[#6c8491] dark:text-[#c8d8e4] hover:border-[#d9116e] dark:hover:border-[#ff2e93] hover:text-[#2b6777] dark:hover:text-white transition-colors cursor-pointer"
            >
              <strong className="text-[#2b6777] dark:text-[#52ab98] font-bold">
                {badge.key}
              </strong>
              <span>{badge.value}</span>
            </button>
          ))}
        </div>

        {/* 6 Quick Presets 2-Column Grid */}
        <div className="flex flex-col gap-1.5">
          <div className="font-mono text-[9.5px] font-bold tracking-[0.1em] uppercase text-[#6c8491] dark:text-[#6c8a96]">
            {i18n.presets}
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {OPTICS_PRESETS.map((preset) => {
              const isActive = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onSelectPreset(preset)}
                  className={`px-2 py-1.5 font-mono text-[9.5px] font-semibold text-left truncate border transition-colors ${
                    isActive
                      ? 'border-[#2b6777] bg-[#2b6777] text-white dark:border-[#52ab98] dark:bg-[#52ab98]/20 dark:text-[#52ab98]'
                      : 'border-[#2b6777]/35 dark:border-[#52ab98]/35 bg-[#f6f8fa] dark:bg-[#091318] text-[#2b6777] dark:text-[#c8d8e4] hover:border-[#2b6777] dark:hover:border-[#52ab98]'
                  }`}
                >
                  {preset.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Bar: Format Switcher + Copy Optics Only */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#2b6777]/30 dark:border-[#52ab98]/30">
          <div
            className="inline-flex border border-[#2b6777] dark:border-[#52ab98]"
            role="group"
            aria-label="OPTICS Output Format"
          >
            <button
              type="button"
              onClick={() => onChangeFormat('inline')}
              className={`px-2 py-1 font-mono text-[9.5px] font-bold uppercase transition-colors ${
                opticsFormat === 'inline'
                  ? 'bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#081217]'
                  : 'bg-white dark:bg-[#0e1c22] text-[#2b6777] dark:text-[#c8d8e4] hover:bg-[#c8d8e4]/40 dark:hover:bg-[#1e3b47]'
              }`}
            >
              INLINE
            </button>
            <button
              type="button"
              onClick={() => onChangeFormat('block')}
              className={`px-2 py-1 font-mono text-[9.5px] font-bold uppercase border-l border-[#2b6777] dark:border-[#52ab98] transition-colors ${
                opticsFormat === 'block'
                  ? 'bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#081217]'
                  : 'bg-white dark:bg-[#0e1c22] text-[#2b6777] dark:text-[#c8d8e4] hover:bg-[#c8d8e4]/40 dark:hover:bg-[#1e3b47]'
              }`}
            >
              LOCK BLOCK
            </button>
          </div>

          <button
            type="button"
            onClick={onCopyOpticsOnly}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[9.5px] font-bold tracking-wider uppercase border-2 border-[#2b6777] dark:border-[#52ab98] bg-white dark:bg-[#0e1c22] text-[#2b6777] dark:text-[#52ab98] hover:bg-[#2b6777] hover:text-white dark:hover:bg-[#52ab98] dark:hover:text-[#081217] transition-colors"
          >
            <Copy className="w-3 h-3" />
            <span>COPY OPTICS ONLY</span>
          </button>
        </div>
      </div>
    </section>
  );
};
