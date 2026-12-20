import React from 'react';
import { Cpu, Lock, RefreshCw } from 'lucide-react';
import type { MediumPatternType, ThemeArchive } from '../types/studio';
import { Box, HStack, Text } from './ui/Primitives';

// ============================================================================
// DYNAMIC SVG BLUEPRINT PREVIEWS FOR THE 5-CARD VISUAL ANATOMY MATRIX
// ============================================================================

export const MediumPatternSVG: React.FC<{ pattern: MediumPatternType; code: string }> = ({ pattern, code }) => {
  switch (pattern) {
    case 'electro':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-full">
          <rect width="120" height="72" fill="#0d1b22" />
          {/* Oscilloscope Grid */}
          <g stroke="#2b6777" strokeWidth="0.7" opacity="0.6">
            <line x1="0" y1="18" x2="120" y2="18" />
            <line x1="0" y1="36" x2="120" y2="36" />
            <line x1="0" y1="54" x2="120" y2="54" />
            <line x1="30" y1="0" x2="30" y2="72" />
            <line x1="60" y1="0" x2="60" y2="72" />
            <line x1="90" y1="0" x2="90" y2="72" />
          </g>
          {/* Lissajous & Sine Waveforms */}
          <path
            d="M 4 36 Q 18 6, 32 36 T 60 36 T 88 36 T 116 36"
            fill="none"
            stroke="#52ab98"
            strokeWidth="2.5"
          />
          <ellipse cx="60" cy="36" rx="22" ry="24" fill="none" stroke="#c8d8e4" strokeWidth="1.5" strokeDasharray="3 2" />
          {/* Patch Jacks */}
          <circle cx="16" cy="14" r="4" fill="#0d1b22" stroke="#52ab98" strokeWidth="2" />
          <circle cx="104" cy="14" r="4" fill="#0d1b22" stroke="#c8d8e4" strokeWidth="2" />
          <circle cx="16" cy="58" r="4" fill="#52ab98" />
          <circle cx="104" cy="58" r="4" fill="#52ab98" />
          <text x="60" y="67" textAnchor="middle" fill="#c8d8e4" fontSize="8" fontFamily="monospace" fontWeight="bold">
            CV // {code}
          </text>
        </svg>
      );
    case 'halftone':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-full">
          <rect width="120" height="72" fill="#c8d8e4" />
          {Array.from({ length: 6 }).map((_, r) =>
            Array.from({ length: 10 }).map((__, c) => (
              <circle
                key={`${r}-${c}`}
                cx={8 + c * 11.5 + (r % 2) * 5}
                cy={8 + r * 11}
                r={(r + c) % 3 === 0 ? 4 : 2.5}
                fill={(r + c) % 4 === 0 ? '#52ab98' : '#2b6777'}
              />
            ))
          )}
          <polygon points="60,8 72,26 94,22 78,38 92,56 68,50 58,66 50,48 26,52 42,36 28,18 50,24" fill="#ffffff" stroke="#2b6777" strokeWidth="2" />
          <text x="60" y="40" textAnchor="middle" fill="#2b6777" fontSize="9" fontFamily="monospace" fontWeight="900">
            {code}
          </text>
        </svg>
      );
    case 'silkscreen':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-full">
          <rect width="120" height="72" fill="#ffffff" />
          {/* Off-register color blocks */}
          <rect x="18" y="12" width="46" height="46" fill="#52ab98" opacity="0.85" />
          <rect x="24" y="16" width="46" height="46" fill="#c8d8e4" opacity="0.85" />
          <rect x="21" y="14" width="46" height="46" fill="none" stroke="#2b6777" strokeWidth="2.5" />
          {/* Registration Marks */}
          <g stroke="#2b6777" strokeWidth="1.5" fill="none">
            <circle cx="94" cy="24" r="8" />
            <line x1="82" y1="24" x2="106" y2="24" />
            <line x1="94" y1="12" x2="94" y2="36" />
          </g>
          <rect x="78" y="46" width="32" height="14" fill="#2b6777" />
          <text x="94" y="56" textAnchor="middle" fill="#ffffff" fontSize="8" fontFamily="monospace" fontWeight="bold">
            {code}
          </text>
        </svg>
      );
    case 'stencil':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-full">
          <rect width="120" height="72" fill="#f2f2f2" />
          {/* Spray Paint Splatter & Stencil Cutout */}
          <circle cx="42" cy="34" r="22" fill="#2b6777" />
          <circle cx="72" cy="22" r="4" fill="#52ab98" />
          <circle cx="80" cy="30" r="2.5" fill="#2b6777" />
          <circle cx="68" cy="46" r="3" fill="#52ab98" />
          {/* Paint Drips */}
          <path d="M 30 50 L 30 66 M 42 54 L 42 70 M 52 48 L 52 63" stroke="#2b6777" strokeWidth="3" strokeLinecap="round" />
          <path d="M 72 24 L 72 58" stroke="#52ab98" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="14" y="10" width="92" height="52" fill="none" stroke="#2b6777" strokeWidth="2" strokeDasharray="6 4" />
          <text x="86" y="42" textAnchor="middle" fill="#2b6777" fontSize="9" fontFamily="monospace" fontWeight="900">
            {code}
          </text>
        </svg>
      );
    case 'mosaic':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-full">
          <rect width="120" height="72" fill="#2b6777" />
          {Array.from({ length: 5 }).map((_, r) =>
            Array.from({ length: 8 }).map((__, c) => {
              const isInvader =
                (r === 1 && (c === 2 || c === 5)) ||
                (r === 2 && c >= 1 && c <= 6) ||
                (r === 3 && (c === 1 || c === 3 || c === 4 || c === 6));
              return (
                <rect
                  key={`${r}-${c}`}
                  x={4 + c * 14}
                  y={4 + r * 13}
                  width="12"
                  height="11"
                  fill={isInvader ? '#52ab98' : (r + c) % 2 === 0 ? '#c8d8e4' : '#ffffff'}
                />
              );
            })
          )}
        </svg>
      );
    case 'chrome':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-full">
          <rect width="120" height="72" fill="#132730" />
          {/* Specular Chrome Horizon & Balloon Knot */}
          <line x1="0" y1="44" x2="120" y2="44" stroke="#52ab98" strokeWidth="2" />
          <circle cx="44" cy="34" r="18" fill="#c8d8e4" stroke="#ffffff" strokeWidth="2" />
          <circle cx="72" cy="38" r="14" fill="#52ab98" stroke="#ffffff" strokeWidth="2" />
          <ellipse cx="38" cy="26" rx="6" ry="3" fill="#ffffff" transform="rotate(-25 38 26)" />
          <ellipse cx="68" cy="32" rx="5" ry="2.5" fill="#ffffff" transform="rotate(-25 68 32)" />
          {/* Starburst */}
          <path d="M 96 18 L 98 24 L 104 26 L 98 28 L 96 34 L 94 28 L 88 26 L 94 24 Z" fill="#ffffff" />
        </svg>
      );
    case 'polkadot':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-full">
          <rect width="120" height="72" fill="#52ab98" />
          {[
            [18, 16, 7], [46, 14, 4], [74, 18, 9], [104, 14, 5],
            [30, 38, 10], [62, 40, 6], [92, 42, 8],
            [14, 60, 5], [48, 60, 7], [80, 62, 4], [108, 58, 6]
          ].map(([cx, cy, r], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={r} fill={idx % 2 === 0 ? '#2b6777' : '#ffffff'} stroke="#2b6777" strokeWidth="1.5" />
          ))}
        </svg>
      );
    case 'terrazzo':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-full">
          <rect width="120" height="72" fill="#f2f2f2" />
          <polygon points="12,14 38,10 28,36" fill="#52ab98" stroke="#2b6777" strokeWidth="2" />
          <circle cx="86" cy="24" r="14" fill="#c8d8e4" stroke="#2b6777" strokeWidth="2" />
          <polyline points="14,56 26,44 38,56 50,44 62,56" fill="none" stroke="#2b6777" strokeWidth="3.5" />
          <rect x="72" y="46" width="34" height="14" fill="#2b6777" />
        </svg>
      );
    case 'editorial':
    case 'collage':
    default:
      return (
        <svg viewBox="0 0 120 72" className="w-full h-full">
          <rect width="120" height="72" fill="#ffffff" />
          <rect x="6" y="6" width="108" height="60" fill="none" stroke="#2b6777" strokeWidth="4" />
          <rect x="12" y="12" width="44" height="16" fill="#52ab98" stroke="#2b6777" strokeWidth="1.5" />
          <text x="34" y="23" textAnchor="middle" fill="#ffffff" fontSize="9" fontFamily="monospace" fontWeight="900">
            {code}
          </text>
          <line x1="12" y1="38" x2="106" y2="38" stroke="#2b6777" strokeWidth="2" />
          <line x1="12" y1="46" x2="88" y2="46" stroke="#2b6777" strokeWidth="2" />
          <line x1="12" y1="54" x2="96" y2="54" stroke="#52ab98" strokeWidth="3" />
        </svg>
      );
  }
};

export const ObjectPreviewSVG: React.FC<{ objectText: string }> = ({ objectText }) => {
  const lower = objectText.toLowerCase();
  const isAudioOrSynth = /synth|buchla|moog|oscillo|tape|boombox|turntable|vinyl|walkman|jukebox|radio|microphone|mpc|anechoic/.test(lower);
  const isCanOrFood = /soup|can|bottle|banana|apple|burger|sundae|ice cream|pumpkin|mushroom/.test(lower);
  const isScreenOrCam = /tv|television|arcade|camera|monitor|cabinet|polaroid|phone/.test(lower);

  return (
    <svg viewBox="0 0 120 72" className="w-full h-full">
      <rect width="120" height="72" fill="#f2f2f2" />
      {isAudioOrSynth ? (
        <g>
          {/* Modular Synth / Boombox / Electro-Acoustic Transducer */}
          <rect x="14" y="10" width="92" height="52" fill="#c8d8e4" stroke="#2b6777" strokeWidth="2.5" />
          <circle cx="36" cy="36" r="14" fill="#2b6777" stroke="#52ab98" strokeWidth="2" />
          <circle cx="36" cy="36" r="5" fill="#52ab98" />
          <rect x="58" y="18" width="40" height="20" fill="#0d1b22" stroke="#2b6777" strokeWidth="1.5" />
          <path d="M 62 28 Q 70 18, 78 28 T 94 28" fill="none" stroke="#52ab98" strokeWidth="2" />
          {/* Patch Cords / Knobs */}
          <circle cx="64" cy="48" r="3.5" fill="#2b6777" />
          <circle cx="78" cy="48" r="3.5" fill="#52ab98" />
          <circle cx="92" cy="48" r="3.5" fill="#2b6777" />
          <path d="M 64 48 Q 78 64, 92 48" fill="none" stroke="#2b6777" strokeWidth="2" />
        </g>
      ) : isCanOrFood ? (
        <g>
          {/* Pop Art Soup Can / Iconic Consumer Vessel */}
          <rect x="34" y="10" width="52" height="52" rx="4" fill="#ffffff" stroke="#2b6777" strokeWidth="2.5" />
          <rect x="34" y="10" width="52" height="24" fill="#52ab98" stroke="#2b6777" strokeWidth="2" />
          <ellipse cx="60" cy="10" rx="26" ry="5" fill="#c8d8e4" stroke="#2b6777" strokeWidth="2" />
          <circle cx="60" cy="34" r="7" fill="#2b6777" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="42" y1="50" x2="78" y2="50" stroke="#2b6777" strokeWidth="2.5" />
        </g>
      ) : isScreenOrCam ? (
        <g>
          {/* CRT TV / Arcade / Camera Torso */}
          <rect x="20" y="14" width="80" height="48" rx="4" fill="#2b6777" />
          <rect x="26" y="20" width="52" height="36" rx="2" fill="#c8d8e4" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="44" y1="14" x2="32" y2="4" stroke="#2b6777" strokeWidth="2.5" />
          <line x1="66" y1="14" x2="78" y2="4" stroke="#2b6777" strokeWidth="2.5" />
          <circle cx="88" cy="30" r="4" fill="#52ab98" />
          <circle cx="88" cy="44" r="4" fill="#ffffff" />
        </g>
      ) : (
        <g>
          {/* Surrealist Torso / Plinth / Crown Icon */}
          <polygon points="24,56 32,20 48,34 60,12 72,34 88,20 96,56" fill="#52ab98" stroke="#2b6777" strokeWidth="2.5" />
          <circle cx="32" cy="16" r="3" fill="#2b6777" />
          <circle cx="60" cy="9" r="3.5" fill="#2b6777" />
          <circle cx="88" cy="16" r="3" fill="#2b6777" />
          <rect x="24" y="54" width="72" height="8" fill="#2b6777" />
        </g>
      )}
    </svg>
  );
};

export const AnatomyPreviewSVG: React.FC<{ anatomyText: string }> = ({ anatomyText }) => {
  const lower = anatomyText.toLowerCase();
  const isEyeOrX = /eye|x-eye|kaws|skull|monocle|spectacles|visor|oscilloscope/.test(lower);
  const isLipsOrMouth = /lip|mouth|tongue|jaw|smile|scream|teeth/.test(lower);

  return (
    <svg viewBox="0 0 120 72" className="w-full h-full">
      <rect width="120" height="72" fill="#c8d8e4" />
      {isEyeOrX ? (
        <g>
          {/* KAWS / Surrealist X-Eyes & Cranium */}
          <circle cx="60" cy="36" r="24" fill="#ffffff" stroke="#2b6777" strokeWidth="2.5" />
          {/* Left X Eye */}
          <path d="M 43 26 L 53 36 M 53 26 L 43 36" stroke="#2b6777" strokeWidth="3.5" strokeLinecap="round" />
          {/* Right X Eye */}
          <path d="M 67 26 L 77 36 M 77 26 L 67 36" stroke="#52ab98" strokeWidth="3.5" strokeLinecap="round" />
          {/* Stitched Mouth / Wave */}
          <path d="M 44 48 Q 60 54, 76 48" fill="none" stroke="#2b6777" strokeWidth="2.5" />
          <line x1="52" y1="45" x2="52" y2="52" stroke="#2b6777" strokeWidth="2" />
          <line x1="60" y1="46" x2="60" y2="53" stroke="#2b6777" strokeWidth="2" />
          <line x1="68" y1="45" x2="68" y2="52" stroke="#2b6777" strokeWidth="2" />
        </g>
      ) : isLipsOrMouth ? (
        <g>
          {/* Warhol / Wesselmann Pop Art Lips */}
          <path
            d="M 22 36 Q 42 16, 60 28 Q 78 16, 98 36 Q 78 60, 60 56 Q 42 60, 22 36 Z"
            fill="#52ab98"
            stroke="#2b6777"
            strokeWidth="2.5"
          />
          <path d="M 26 36 Q 60 42, 94 36" fill="none" stroke="#2b6777" strokeWidth="2.5" />
          <rect x="48" y="34" width="24" height="6" fill="#ffffff" stroke="#2b6777" strokeWidth="1.5" />
        </g>
      ) : (
        <g>
          {/* Radiant / Anatomical Hand & Crown */}
          <rect x="38" y="28" width="44" height="32" rx="6" fill="#ffffff" stroke="#2b6777" strokeWidth="2.5" />
          <line x1="48" y1="28" x2="48" y2="12" stroke="#2b6777" strokeWidth="5" strokeLinecap="round" />
          <line x1="60" y1="28" x2="60" y2="8" stroke="#52ab98" strokeWidth="5" strokeLinecap="round" />
          <line x1="72" y1="28" x2="72" y2="14" stroke="#2b6777" strokeWidth="5" strokeLinecap="round" />
          {/* Radiant Lines */}
          <line x1="20" y1="20" x2="28" y2="26" stroke="#2b6777" strokeWidth="2.5" />
          <line x1="100" y1="20" x2="92" y2="26" stroke="#2b6777" strokeWidth="2.5" />
          <circle cx="60" cy="44" r="7" fill="#52ab98" stroke="#2b6777" strokeWidth="2" />
        </g>
      )}
    </svg>
  );
};

export const PosePreviewSVG: React.FC = () => (
  <svg viewBox="0 0 120 72" className="w-full h-full">
    <rect width="120" height="72" fill="#ffffff" />
    {/* Kinetic Haring-style Motion Lines & Vector Arrows */}
    <circle cx="60" cy="16" r="7" fill="#52ab98" stroke="#2b6777" strokeWidth="2.5" />
    <path d="M 34 28 L 60 26 L 86 18" fill="none" stroke="#2b6777" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M 60 26 L 56 46 L 38 62" fill="none" stroke="#2b6777" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M 56 46 L 80 58" fill="none" stroke="#2b6777" strokeWidth="3.5" strokeLinecap="round" />
    {/* Radiant Energy Dashes */}
    <g stroke="#52ab98" strokeWidth="2.5" strokeLinecap="round">
      <line x1="20" y1="16" x2="28" y2="20" />
      <line x1="16" y1="28" x2="24" y2="28" />
      <line x1="94" y1="12" x2="102" y2="8" />
      <line x1="96" y1="26" x2="104" y2="26" />
    </g>
  </svg>
);

export const LegwearPreviewSVG: React.FC = () => (
  <svg viewBox="0 0 120 72" className="w-full h-full">
    <rect width="120" height="72" fill="#f2f2f2" />
    {/* Chunky Street High-Top Sneaker & Paint Splatter */}
    <path
      d="M 28 16 L 54 16 L 58 38 L 94 42 C 98 42, 100 54, 96 56 L 26 56 Z"
      fill="#ffffff"
      stroke="#2b6777"
      strokeWidth="2.5"
    />
    <rect x="26" y="50" width="72" height="8" fill="#52ab98" stroke="#2b6777" strokeWidth="2" />
    {/* Fat Laces & Stripes */}
    <line x1="54" y1="24" x2="64" y2="24" stroke="#2b6777" strokeWidth="3" />
    <line x1="56" y1="31" x2="68" y2="31" stroke="#2b6777" strokeWidth="3" />
    <line x1="40" y1="36" x2="48" y2="50" stroke="#2b6777" strokeWidth="3" />
    <line x1="48" y1="36" x2="56" y2="50" stroke="#52ab98" strokeWidth="3" />
    <circle cx="38" cy="28" r="5" fill="#c8d8e4" stroke="#2b6777" strokeWidth="2" />
  </svg>
);

// ============================================================================
// VISUAL ANATOMY // PROMPT BLUEPRINT (5-CARD INTERACTIVE SPECIMEN BREAKDOWN)
// ============================================================================

export interface VisualBlueprintPanelProps {
  theme: ThemeArchive;
  activeTokens: {
    object: string;
    anatomy: string;
    action: string;
    legwear: string;
  };
  locks: {
    theme: boolean;
    object: boolean;
    anatomy: boolean;
    action: boolean;
    legwear: boolean;
  };
  onRerollSlot: (slot: 'theme' | 'object' | 'anatomy' | 'action' | 'legwear') => void;
}

export const VisualBlueprintPanel: React.FC<VisualBlueprintPanelProps> = ({
  theme,
  activeTokens,
  locks,
  onRerollSlot,
}) => (
  <Box className="bg-[#f2f2f2] dark:bg-[#1a3440]">
    <Box className="px-5 py-3 bg-[#2b6777] dark:bg-[#0d1b22] text-white flex flex-wrap items-center justify-between gap-2">
      <HStack space="sm">
        <Cpu className="w-4 h-4 text-[#52ab98]" />
        <Text mono size="xs" className="font-bold uppercase tracking-widest">
          VISUAL ANATOMY // PROMPT BLUEPRINT (5-BLOCK SPECIMEN BREAKDOWN)
        </Text>
      </HStack>
      <Text mono size="xs" className="text-[#c8d8e4] dark:text-[#52ab98]">
        CLICK ANY PREVIEW CARD TO REROLL THAT SINGLE ELEMENT ↻
      </Text>
    </Box>

    {/* 5-Column Modular Visual Preview Storyboard */}
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#2b6777] dark:divide-[#52ab98]">
      {/* CARD 01: DOMAIN & MEDIUM PREVIEW */}
      <div
        onClick={() => onRerollSlot('theme')}
        className="p-3 bg-white dark:bg-[#132730] hover:bg-[#c8d8e4]/40 dark:hover:bg-[#1a3440] transition-colors cursor-pointer flex flex-col justify-between group"
        title="Click to randomize Domain [01]"
      >
        <div>
          <HStack className="justify-between mb-1.5">
            <span className="font-mono text-[10px] font-bold bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22] px-1.5 py-0.5">
              01 // DOMAIN
            </span>
            <HStack space="xs">
              {locks.theme && <Lock className="w-3 h-3 text-[#52ab98]" />}
              <RefreshCw className="w-3 h-3 opacity-60 group-hover:rotate-180 transition-transform" />
            </HStack>
          </HStack>
          <div className="h-20 w-full border-2 border-[#2b6777] dark:border-[#52ab98] overflow-hidden mb-2 shadow-[3px_3px_0px_0px_#2b6777] dark:shadow-[3px_3px_0px_0px_#52ab98]">
            <MediumPatternSVG pattern={theme.pattern} code={theme.code} />
          </div>
          <Text mono size="xs" className="text-[10px] font-bold text-[#52ab98] uppercase truncate">
            {theme.medium}
          </Text>
          <Text size="xs" className="font-bold text-[#2b6777] dark:text-white line-clamp-2 mt-0.5">
            {theme.name}
          </Text>
        </div>
        <span className="mt-2 inline-block font-mono text-[10px] uppercase text-[#2b6777]/70 dark:text-[#c8d8e4]/70 group-hover:text-[#52ab98]">
          [CLICK TO REROLL DOMAIN ↻]
        </span>
      </div>

      {/* CARD 02: CORE OBJECT / TORSO PREVIEW */}
      <div
        onClick={() => onRerollSlot('object')}
        className="p-3 bg-white dark:bg-[#132730] hover:bg-[#c8d8e4]/40 dark:hover:bg-[#1a3440] transition-colors cursor-pointer flex flex-col justify-between group"
        title="Click to randomize Core Object / Torso [02]"
      >
        <div>
          <HStack className="justify-between mb-1.5">
            <span className="font-mono text-[10px] font-bold bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22] px-1.5 py-0.5">
              02 // TORSO
            </span>
            <HStack space="xs">
              {locks.object && <Lock className="w-3 h-3 text-[#52ab98]" />}
              <RefreshCw className="w-3 h-3 opacity-60 group-hover:rotate-180 transition-transform" />
            </HStack>
          </HStack>
          <div className="h-20 w-full border-2 border-[#2b6777] dark:border-[#52ab98] overflow-hidden mb-2 shadow-[3px_3px_0px_0px_#2b6777] dark:shadow-[3px_3px_0px_0px_#52ab98]">
            <ObjectPreviewSVG objectText={activeTokens.object} />
          </div>
          <Text mono size="xs" className="text-[10px] font-bold text-[#52ab98] uppercase">
            INANIMATE BODY CORE
          </Text>
          <Text mono size="xs" className="font-bold text-[#2b6777] dark:text-white line-clamp-3 mt-0.5">
            {activeTokens.object}
          </Text>
        </div>
        <span className="mt-2 inline-block font-mono text-[10px] uppercase text-[#2b6777]/70 dark:text-[#c8d8e4]/70 group-hover:text-[#52ab98]">
          [CLICK TO REROLL TORSO ↻]
        </span>
      </div>

      {/* CARD 03: SURREAL MERGE / CHARACTER PREVIEW */}
      <div
        onClick={() => onRerollSlot('anatomy')}
        className="p-3 bg-white dark:bg-[#132730] hover:bg-[#c8d8e4]/40 dark:hover:bg-[#1a3440] transition-colors cursor-pointer flex flex-col justify-between group"
        title="Click to randomize Surreal Merge / Anatomy [03]"
      >
        <div>
          <HStack className="justify-between mb-1.5">
            <span className="font-mono text-[10px] font-bold bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22] px-1.5 py-0.5">
              03 // MERGE
            </span>
            <HStack space="xs">
              {locks.anatomy && <Lock className="w-3 h-3 text-[#52ab98]" />}
              <RefreshCw className="w-3 h-3 opacity-60 group-hover:rotate-180 transition-transform" />
            </HStack>
          </HStack>
          <div className="h-20 w-full border-2 border-[#2b6777] dark:border-[#52ab98] overflow-hidden mb-2 shadow-[3px_3px_0px_0px_#2b6777] dark:shadow-[3px_3px_0px_0px_#52ab98]">
            <AnatomyPreviewSVG anatomyText={activeTokens.anatomy} />
          </div>
          <Text mono size="xs" className="text-[10px] font-bold text-[#52ab98] uppercase">
            SURREAL ANATOMY SPLICE
          </Text>
          <Text mono size="xs" className="font-bold text-[#2b6777] dark:text-white line-clamp-3 mt-0.5">
            {activeTokens.anatomy}
          </Text>
        </div>
        <span className="mt-2 inline-block font-mono text-[10px] uppercase text-[#2b6777]/70 dark:text-[#c8d8e4]/70 group-hover:text-[#52ab98]">
          [CLICK TO REROLL MERGE ↻]
        </span>
      </div>

      {/* CARD 04: STREET POSE / KINETICS PREVIEW */}
      <div
        onClick={() => onRerollSlot('action')}
        className="p-3 bg-white dark:bg-[#132730] hover:bg-[#c8d8e4]/40 dark:hover:bg-[#1a3440] transition-colors cursor-pointer flex flex-col justify-between group"
        title="Click to randomize Street Pose / Action [04]"
      >
        <div>
          <HStack className="justify-between mb-1.5">
            <span className="font-mono text-[10px] font-bold bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22] px-1.5 py-0.5">
              04 // POSE
            </span>
            <HStack space="xs">
              {locks.action && <Lock className="w-3 h-3 text-[#52ab98]" />}
              <RefreshCw className="w-3 h-3 opacity-60 group-hover:rotate-180 transition-transform" />
            </HStack>
          </HStack>
          <div className="h-20 w-full border-2 border-[#2b6777] dark:border-[#52ab98] overflow-hidden mb-2 shadow-[3px_3px_0px_0px_#2b6777] dark:shadow-[3px_3px_0px_0px_#52ab98]">
            <PosePreviewSVG />
          </div>
          <Text mono size="xs" className="text-[10px] font-bold text-[#52ab98] uppercase">
            KINETIC VECTOR
          </Text>
          <Text mono size="xs" className="font-bold text-[#2b6777] dark:text-white line-clamp-3 mt-0.5">
            {activeTokens.action}
          </Text>
        </div>
        <span className="mt-2 inline-block font-mono text-[10px] uppercase text-[#2b6777]/70 dark:text-[#c8d8e4]/70 group-hover:text-[#52ab98]">
          [CLICK TO REROLL POSE ↻]
        </span>
      </div>

      {/* CARD 05: FOOTWEAR / DRIP PREVIEW */}
      <div
        onClick={() => onRerollSlot('legwear')}
        className="p-3 bg-white dark:bg-[#132730] hover:bg-[#c8d8e4]/40 dark:hover:bg-[#1a3440] transition-colors cursor-pointer flex flex-col justify-between group"
        title="Click to randomize Footwear / Drip [05]"
      >
        <div>
          <HStack className="justify-between mb-1.5">
            <span className="font-mono text-[10px] font-bold bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22] px-1.5 py-0.5">
              05 // DRIP
            </span>
            <HStack space="xs">
              {locks.legwear && <Lock className="w-3 h-3 text-[#52ab98]" />}
              <RefreshCw className="w-3 h-3 opacity-60 group-hover:rotate-180 transition-transform" />
            </HStack>
          </HStack>
          <div className="h-20 w-full border-2 border-[#2b6777] dark:border-[#52ab98] overflow-hidden mb-2 shadow-[3px_3px_0px_0px_#2b6777] dark:shadow-[3px_3px_0px_0px_#52ab98]">
            <LegwearPreviewSVG />
          </div>
          <Text mono size="xs" className="text-[10px] font-bold text-[#52ab98] uppercase">
            FOOTWEAR & SPLATTER
          </Text>
          <Text mono size="xs" className="font-bold text-[#2b6777] dark:text-white line-clamp-3 mt-0.5">
            {activeTokens.legwear}
          </Text>
        </div>
        <span className="mt-2 inline-block font-mono text-[10px] uppercase text-[#2b6777]/70 dark:text-[#c8d8e4]/70 group-hover:text-[#52ab98]">
          [CLICK TO REROLL DRIP ↻]
        </span>
      </div>
    </div>
  </Box>
);
