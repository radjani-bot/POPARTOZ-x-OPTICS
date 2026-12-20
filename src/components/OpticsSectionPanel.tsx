import React, { useEffect } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Lock,
  Power,
  RefreshCw,
  RotateCcw,
  Unlock,
} from 'lucide-react';
import type {
  AnchorSideId,
  OpticsGfxMode,
  OpticsLang,
  OpticsLocks,
  OpticsSectionId,
  OpticsValues,
} from '../types/studio';
import {
  ANCHOR_SIDES,
  OPTICS_I18N,
  OPTICS_SECTIONS,
  OPTICS_TOTAL_OPTIONS,
} from '../data/opticsData';
import { getOpticsOption } from '../utils/opticsPrompt';

export interface OpticsSectionPanelProps {
  expanded: boolean;
  onToggleExpanded: () => void;
  opticsEnabled: boolean;
  onToggleOptics: () => void;
  values: OpticsValues;
  locks: OpticsLocks;
  lockAllOptics: boolean;
  lang: OpticsLang;
  gfxMode: OpticsGfxMode;
  onSelectOption: (sectionId: OpticsSectionId, optionId: string) => void;
  onSelectAnchorSide: (side: AnchorSideId) => void;
  onToggleLock: (sectionId: OpticsSectionId) => void;
  onToggleLockAll: () => void;
  onMutateOptics: () => void;
  onResetOptics: () => void;
  scrollTargetSection?: OpticsSectionId | null;
  onScrollHandled?: () => void;
}

export const OpticsSectionPanel: React.FC<OpticsSectionPanelProps> = ({
  expanded,
  onToggleExpanded,
  opticsEnabled,
  onToggleOptics,
  values,
  locks,
  lockAllOptics,
  lang,
  gfxMode,
  onSelectOption,
  onSelectAnchorSide,
  onToggleLock,
  onToggleLockAll,
  onMutateOptics,
  onResetOptics,
  scrollTargetSection,
  onScrollHandled,
}) => {
  const isFlat = gfxMode === 'flat';
  const i18n = OPTICS_I18N[lang];

  useEffect(() => {
    if (!scrollTargetSection || !expanded) return;
    const el = document.getElementById(`optics-sec-${scrollTargetSection}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    onScrollHandled?.();
  }, [scrollTargetSection, expanded, onScrollHandled]);

  const handleJump = (sectionId: OpticsSectionId): void => {
    const el = document.getElementById(`optics-sec-${sectionId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      aria-label="OPTICS & Composition Matrix"
      className="border-2 border-[#2b6777] dark:border-[#52ab98] bg-white dark:bg-[#0e1c22] shadow-[4px_4px_0px_0px_#2b6777] dark:shadow-[4px_4px_0px_0px_#52ab98]"
    >
      {/* Brutalist Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 border-b-2 border-[#2b6777] dark:border-[#52ab98] bg-[#f2f2f2] dark:bg-[#0a151a]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex items-center justify-center px-1.5 py-0.5 bg-[#2b6777] dark:bg-[#52ab98] text-white dark:text-[#081217] font-mono text-[11px] font-bold">
            07
          </span>
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 min-w-0">
            <h2 className="font-mono text-xs font-extrabold tracking-[0.08em] uppercase text-[#1b4956] dark:text-[#e4eef2]">
              OPTICS &amp; COMPOSITION MATRIX
            </h2>
            <span className="font-mono text-[10px] font-semibold text-[#6c8491] dark:text-[#6c8a96]">
              ({OPTICS_SECTIONS.length} SECTIONS · {OPTICS_TOTAL_OPTIONS} OPTIONS)
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleOptics}
            aria-pressed={opticsEnabled}
            className={`inline-flex items-center gap-1 px-2 py-1 font-mono text-[10px] font-bold uppercase border-2 transition-colors ${
              opticsEnabled
                ? 'border-[#2b6777] bg-[#2b6777] text-white dark:border-[#52ab98] dark:bg-[#52ab98] dark:text-[#081217]'
                : 'border-[#6c8491] bg-transparent text-[#6c8491] dark:border-[#6c8a96] dark:text-[#6c8a96] hover:border-[#2b6777] dark:hover:border-[#52ab98]'
            }`}
          >
            <Power className="w-3 h-3" />
            <span>{opticsEnabled ? 'OPTICS: ON' : 'OPTICS: OFF'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleLockAll}
            aria-pressed={lockAllOptics}
            className={`inline-flex items-center gap-1 px-2 py-1 font-mono text-[10px] font-bold uppercase border transition-colors ${
              lockAllOptics
                ? 'border-[#d9116e] text-[#d9116e] bg-[#d9116e]/10 dark:border-[#ff2e93] dark:text-[#ff2e93] dark:bg-[#ff2e93]/15'
                : 'border-[#2b6777]/50 dark:border-[#52ab98]/50 bg-white dark:bg-[#0e1c22] text-[#2b6777] dark:text-[#c8d8e4] hover:border-[#2b6777] dark:hover:border-[#52ab98]'
            }`}
          >
            {lockAllOptics ? (
              <Lock className="w-3 h-3" />
            ) : (
              <Unlock className="w-3 h-3" />
            )}
            <span>{lockAllOptics ? 'UNLOCK ALL' : 'LOCK ALL'}</span>
          </button>

          <button
            type="button"
            onClick={onMutateOptics}
            className="inline-flex items-center gap-1 px-2 py-1 font-mono text-[10px] font-bold uppercase border border-[#2b6777] dark:border-[#52ab98] bg-[#2b6777]/10 dark:bg-[#52ab98]/15 text-[#2b6777] dark:text-[#52ab98] hover:bg-[#2b6777] hover:text-white dark:hover:bg-[#52ab98] dark:hover:text-[#081217] transition-colors"
          >
            <RefreshCw className="w-3 h-3" />
            <span>MUTATE ↻</span>
          </button>

          <button
            type="button"
            onClick={onResetOptics}
            className="inline-flex items-center gap-1 px-2 py-1 font-mono text-[10px] font-bold uppercase border border-[#2b6777]/50 dark:border-[#52ab98]/50 bg-white dark:bg-[#0e1c22] text-[#2b6777] dark:text-[#c8d8e4] hover:border-[#2b6777] dark:hover:border-[#52ab98] transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>RESET</span>
          </button>

          <button
            type="button"
            onClick={onToggleExpanded}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1 px-2.5 py-1 font-mono text-[10px] font-bold uppercase border-2 border-[#2b6777] dark:border-[#52ab98] bg-white dark:bg-[#0e1c22] text-[#2b6777] dark:text-[#52ab98] hover:bg-[#2b6777] hover:text-white dark:hover:bg-[#52ab98] dark:hover:text-[#081217] transition-colors"
          >
            <span>{expanded ? 'HIDE' : 'SHOW'}</span>
            {expanded ? (
              <ChevronUp className="w-3 h-3" />
            ) : (
              <ChevronDown className="w-3 h-3" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsed Hint */}
      {!expanded && (
        <div className="px-3 py-2 flex flex-wrap items-center justify-between gap-2 bg-[#f6f8fa] dark:bg-[#0b181d] font-mono text-[10px] text-[#6c8491] dark:text-[#6c8a96]">
          <span>
            {opticsEnabled
              ? `ACTIVE: ${getOpticsOption('lens', values.lens).hud} // ${getOpticsOption('angle', values.angle).hud} // ${getOpticsOption('shot', values.shot).hud} // ${getOpticsOption('fx', values.fx).hud}`
              : 'OPTICS BYPASSED — excluded from master prompt.'}
          </span>
          <button
            type="button"
            onClick={onToggleExpanded}
            className="text-[#2b6777] dark:text-[#52ab98] font-bold uppercase underline underline-offset-2"
          >
            EXPAND MATRIX ({OPTICS_TOTAL_OPTIONS})
          </button>
        </div>
      )}

      {/* Expanded Body */}
      {expanded && (
        <div className="flex flex-col">
          {/* Quick-Jump Pill Bar (01-10) */}
          <nav
            aria-label="OPTICS Section Navigation"
            className="flex items-center gap-1.5 px-3 py-2 overflow-x-auto border-b border-[#2b6777]/30 dark:border-[#52ab98]/30 bg-[#f6f8fa] dark:bg-[#0b181d]"
          >
            {OPTICS_SECTIONS.map((sec) => {
              const isLocked = !!locks[sec.id] || lockAllOptics;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => handleJump(sec.id)}
                  className={`inline-flex items-center gap-1 px-2 py-1 font-mono text-[10px] font-semibold whitespace-nowrap border transition-colors ${
                    isLocked
                      ? 'border-[#d9116e]/60 dark:border-[#ff2e93]/60 bg-[#d9116e]/10 dark:bg-[#ff2e93]/15 text-[#d9116e] dark:text-[#ff2e93]'
                      : 'border-[#2b6777]/35 dark:border-[#52ab98]/35 bg-white dark:bg-[#0e1c22] text-[#2b6777] dark:text-[#c8d8e4] hover:border-[#2b6777] dark:hover:border-[#52ab98]'
                  }`}
                >
                  <span className="font-bold text-[#2b6777] dark:text-[#52ab98]">
                    {sec.num}
                  </span>
                  <span>{sec.short[lang]}</span>
                  {isLocked && <Lock className="w-2.5 h-2.5" />}
                </button>
              );
            })}
          </nav>

          {/* All 10 Sections */}
          <div
            className={`p-3 flex flex-col gap-6 transition-opacity ${
              opticsEnabled ? 'opacity-100' : 'opacity-55'
            }`}
          >
            {OPTICS_SECTIONS.map((sec) => {
              const currentOpt = getOpticsOption(sec.id, values[sec.id]);
              const isLocked = !!locks[sec.id];

              return (
                <div
                  key={sec.id}
                  id={`optics-sec-${sec.id}`}
                  className="flex flex-col gap-2.5 scroll-mt-4"
                >
                  {/* Section Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-[#2b6777]/40 dark:border-[#52ab98]/40">
                    <div className="flex flex-wrap items-baseline gap-2 min-w-0">
                      <span className="font-mono text-[11px] font-bold text-[#2b6777] dark:text-[#52ab98]">
                        {sec.num}
                      </span>
                      <h3 className="text-xs font-bold uppercase tracking-[0.06em] text-[#1b4956] dark:text-[#e4eef2]">
                        {sec.title[lang]}
                      </h3>
                      <span className="font-mono text-[10px] text-[#6c8491] dark:text-[#6c8a96]">
                        ({sec.options.length})
                      </span>
                      <span className="hidden sm:inline font-mono text-[10.5px] font-semibold text-[#d9116e] dark:text-[#ff2e93]">
                        // {currentOpt.label[lang]}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleLock(sec.id)}
                      aria-pressed={isLocked}
                      className={`inline-flex items-center gap-1 px-2 py-0.5 font-mono text-[10px] font-bold uppercase border transition-colors whitespace-nowrap ${
                        isLocked
                          ? 'border-[#d9116e] text-[#d9116e] bg-[#d9116e]/10 dark:border-[#ff2e93] dark:text-[#ff2e93] dark:bg-[#ff2e93]/15'
                          : 'border-[#2b6777]/40 dark:border-[#52ab98]/40 bg-white dark:bg-[#0e1c22] text-[#6c8491] dark:text-[#6c8a96] hover:border-[#2b6777] dark:hover:border-[#52ab98] hover:text-[#2b6777] dark:hover:text-[#e4eef2]'
                      }`}
                    >
                      {isLocked ? (
                        <Lock className="w-2.5 h-2.5" />
                      ) : (
                        <Unlock className="w-2.5 h-2.5" />
                      )}
                      <span>{isLocked ? i18n.locked : i18n.lock}</span>
                    </button>
                  </div>

                  {/* ANCHOR SIDE Sub-Selector (Section 05) */}
                  {sec.hasSubSelector === 'anchorSide' && (
                    <div className="flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 border border-[#2b6777]/35 dark:border-[#52ab98]/35 bg-[#f6f8fa] dark:bg-[#0b181d]">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#6c8491] dark:text-[#6c8a96] mr-1">
                        {i18n.anchorSideLabel}
                      </span>
                      {ANCHOR_SIDES.map((side) => {
                        const activeSide = values.anchorSide === side.id;
                        return (
                          <button
                            key={side.id}
                            type="button"
                            onClick={() => onSelectAnchorSide(side.id)}
                            aria-pressed={activeSide}
                            className={`px-2 py-1 font-mono text-[10px] font-bold uppercase border transition-colors ${
                              activeSide
                                ? 'border-[#2b6777] bg-[#2b6777] text-white dark:border-[#52ab98] dark:bg-[#52ab98]/25 dark:text-[#52ab98]'
                                : 'border-[#2b6777]/35 dark:border-[#52ab98]/35 bg-white dark:bg-[#0e1c22] text-[#6c8491] dark:text-[#c8d8e4] hover:border-[#2b6777] dark:hover:border-[#52ab98]'
                            }`}
                          >
                            {side.label[lang]}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Responsive Grid of Dual-Mode SVG Option Cards */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-2">
                    {sec.options.map((opt) => {
                      const isSelected = values[sec.id] === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onSelectOption(sec.id, opt.id)}
                          aria-pressed={isSelected}
                          className={`group flex flex-col overflow-hidden text-left border transition-all relative ${
                            isSelected
                              ? 'border-[#d9116e] dark:border-[#ff2e93] ring-1 ring-[#d9116e] dark:ring-[#ff2e93] bg-[#d9116e]/5 dark:bg-[#ff2e93]/10'
                              : 'border-[#2b6777]/35 dark:border-[#52ab98]/35 bg-white dark:bg-[#0b181d] hover:border-[#2b6777] dark:hover:border-[#52ab98]'
                          }`}
                        >
                          <div
                            className="optics-preview-svg relative w-full aspect-[16/10] border-b border-[#2b6777]/25 dark:border-[#52ab98]/25 overflow-hidden"
                            style={{
                              backgroundColor: isFlat
                                ? 'var(--flat-sky)'
                                : 'var(--svg-bg)',
                            }}
                          >
                            <div
                              className="w-full h-full"
                              // Static trusted SVG strings generated from OPTICS_SECTIONS
                              dangerouslySetInnerHTML={{
                                __html: opt.svg(isFlat),
                              }}
                            />
                            <span
                              className={`absolute top-1 right-1 px-1 py-0.5 font-mono text-[8px] font-bold tracking-[0.04em] border ${
                                isSelected
                                  ? 'border-[#d9116e] bg-[#d9116e] text-white dark:border-[#ff2e93] dark:bg-[#ff2e93]'
                                  : 'border-[#2b6777]/40 dark:border-[#52ab98]/40 bg-white/90 dark:bg-[#0e1c22]/90 text-[#2b6777] dark:text-[#c8d8e4]'
                              }`}
                            >
                              {opt.badge}
                            </span>
                          </div>

                          <div className="p-1.5 flex flex-col gap-0.5">
                            <span className="text-[11px] font-semibold leading-tight text-[#1b4956] dark:text-[#e4eef2]">
                              {opt.label[lang]}
                            </span>
                            <span className="font-mono text-[9.5px] leading-tight text-[#6c8491] dark:text-[#6c8a96]">
                              {opt.sub[lang]}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
