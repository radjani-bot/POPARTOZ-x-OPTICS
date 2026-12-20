import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Eye,
  Grid,
  History,
  Lock,
  Moon,
  Power,
  RotateCcw,
  Search,
  Shuffle,
  Sliders,
  Sparkles,
  Sun,
  Terminal,
  Trash2,
  Unlock,
} from 'lucide-react';
import type {
  AnchorSideId,
  FinisherMode,
  MutationHistoryItem,
  OpticsFormat,
  OpticsGfxMode,
  OpticsLang,
  OpticsLocks,
  OpticsPreset,
  OpticsSectionId,
  OpticsValues,
} from './types/studio';
import {
  ACTION_OPTIONS,
  CLI_PRESET_CHIPS,
  DEFAULT_CLI_PARAMS,
  ELECTRO_FINISHER_SUFFIX,
  LEGWEAR_OPTIONS,
  MASTER_STYLE_PREFIX,
  THEME_DATABASE,
} from './data/popartozData';
import {
  DEFAULT_OPTICS_VALUES,
  OPTICS_PRESETS,
  OPTICS_SECTIONS,
  OPTICS_TOTAL_OPTIONS,
} from './data/opticsData';
import { buildOpticsPrompt, mutateOpticsValues } from './utils/opticsPrompt';
import {
  assembleMasterPrompt,
  resolveFinisherSuffix,
} from './utils/promptAssembler';
import {
  Box,
  Button,
  Heading,
  HStack,
  Input,
  Select,
  Text,
  VStack,
} from './components/ui/Primitives';
import { VisualBlueprintPanel } from './components/PopartozBlueprint';
import { OpticsViewfinder } from './components/OpticsViewfinder';
import { OpticsSectionPanel } from './components/OpticsSectionPanel';

function pickRandom<T>(arr: T[], current?: T): T {
  if (arr.length <= 1) return arr[0];
  const filtered = arr.filter((item) => item !== current);
  const pool = filtered.length > 0 ? filtered : arr;
  return pool[Math.floor(Math.random() * pool.length)];
}

function copyTextSynchronously(textToCopy: string): boolean {
  let copiedSync = false;

  try {
    const tempArea = document.createElement('textarea');
    tempArea.value = textToCopy;
    tempArea.setAttribute('readonly', '');
    tempArea.style.position = 'fixed';
    tempArea.style.top = '0';
    tempArea.style.left = '0';
    tempArea.style.width = '2em';
    tempArea.style.height = '2em';
    tempArea.style.padding = '0';
    tempArea.style.border = 'none';
    tempArea.style.outline = 'none';
    tempArea.style.boxShadow = 'none';
    tempArea.style.background = 'transparent';
    tempArea.style.opacity = '0';
    tempArea.style.zIndex = '-1';
    document.body.appendChild(tempArea);
    tempArea.focus();
    tempArea.select();
    tempArea.setSelectionRange(0, textToCopy.length);
    copiedSync = document.execCommand('copy');
    document.body.removeChild(tempArea);
  } catch {
    copiedSync = false;
  }

  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    navigator.clipboard.writeText(textToCopy).catch(() => {
      // Fallback already handled synchronously above
    });
    return true;
  }

  return copiedSync;
}

function valuesMatchPreset(a: OpticsValues, b: OpticsValues): boolean {
  return (
    a.angle === b.angle &&
    a.lens === b.lens &&
    a.position === b.position &&
    a.shot === b.shot &&
    a.anchor === b.anchor &&
    a.anchorSide === b.anchorSide &&
    a.foreshortening === b.foreshortening &&
    a.lines === b.lines &&
    a.vp === b.vp &&
    a.horizon === b.horizon &&
    a.fx === b.fx
  );
}

export default function App() {
  // Theme & Global Studio Controls
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [opticsEnabled, setOpticsEnabled] = useState<boolean>(true);
  const [opticsFormat, setOpticsFormat] = useState<OpticsFormat>('inline');
  const [opticsGfxMode, setOpticsGfxMode] = useState<OpticsGfxMode>('wireframe');
  const [opticsLang, setOpticsLang] = useState<OpticsLang>('ru');
  const [showThirds, setShowThirds] = useState<boolean>(true);
  const [lockAllOptics, setLockAllOptics] = useState<boolean>(false);

  // Collapsible Sections
  const [taxonomyExpanded, setTaxonomyExpanded] = useState<boolean>(true);
  const [domainTab, setDomainTab] = useState<'ALL' | 'CORE_24' | 'ARCHIVE_48'>('ALL');
  const [domainSearch, setDomainSearch] = useState<string>('');
  const [opticsExpanded, setOpticsExpanded] = useState<boolean>(false);
  const [scrollTargetSection, setScrollTargetSection] =
    useState<OpticsSectionId | null>(null);

  // POPARTOZ Core States
  const [selectedThemeId, setSelectedThemeId] = useState<string>(THEME_DATABASE[0].id);
  const [customObject, setCustomObject] = useState<string>(THEME_DATABASE[0].objects[0]);
  const [customAnatomy, setCustomAnatomy] = useState<string>(THEME_DATABASE[0].anatomy[0]);
  const [selectedAction, setSelectedAction] = useState<string>(ACTION_OPTIONS[0]);
  const [selectedLegwear, setSelectedLegwear] = useState<string>(LEGWEAR_OPTIONS[0]);

  const [lockTheme, setLockTheme] = useState<boolean>(true);
  const [lockObject, setLockObject] = useState<boolean>(false);
  const [lockAnatomy, setLockAnatomy] = useState<boolean>(false);
  const [lockAction, setLockAction] = useState<boolean>(false);
  const [lockLegwear, setLockLegwear] = useState<boolean>(false);

  // 06 // Prompt Variables & CLI Flags
  const [cliParams, setCliParams] = useState<string>(DEFAULT_CLI_PARAMS);
  const [lockCliParams, setLockCliParams] = useState<boolean>(true);
  const [finisherMode, setFinisherMode] = useState<FinisherMode>('AUTO');

  // 07 // OPTICS Values & Per-Section Locks
  const [opticsValues, setOpticsValues] = useState<OpticsValues>(() => ({
    ...DEFAULT_OPTICS_VALUES,
  }));
  const [opticsLocks, setOpticsLocks] = useState<OpticsLocks>({});

  // Active Assembled Tokens
  const [activeTokens, setActiveTokens] = useState({
    object: THEME_DATABASE[0].objects[0],
    anatomy: THEME_DATABASE[0].anatomy[0],
    action: ACTION_OPTIONS[0],
    legwear: LEGWEAR_OPTIONS[0],
  });

  // UI Feedback & History
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isMutating, setIsMutating] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [mutationCount, setMutationCount] = useState<number>(1);
  const [viewHighlightMode, setViewHighlightMode] = useState<boolean>(false);
  const [history, setHistory] = useState<MutationHistoryItem[]>([]);

  const toastTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const outputTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  const currentTheme = useMemo(
    () => THEME_DATABASE.find((t) => t.id === selectedThemeId) || THEME_DATABASE[0],
    [selectedThemeId]
  );

  const activePresetId = useMemo(() => {
    const match = OPTICS_PRESETS.find((preset) =>
      valuesMatchPreset(opticsValues, preset.values)
    );
    return match ? match.id : null;
  }, [opticsValues]);

  const showToast = useCallback((msg: string) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastMessage(msg);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  // Sync live changes when user edits POPARTOZ inputs directly
  useEffect(() => {
    const resolvedObj = customObject.trim() !== '' ? customObject : currentTheme.objects[0];
    const resolvedAnat =
      customAnatomy.trim() !== '' ? customAnatomy : currentTheme.anatomy[0];
    setActiveTokens({
      object: resolvedObj,
      anatomy: resolvedAnat,
      action: selectedAction,
      legwear: selectedLegwear,
    });
  }, [customObject, customAnatomy, selectedAction, selectedLegwear, currentTheme]);

  // Assembled Master Prompt
  const assembled = useMemo(
    () =>
      assembleMasterPrompt({
        theme: currentTheme,
        object: activeTokens.object,
        anatomy: activeTokens.anatomy,
        action: activeTokens.action,
        legwear: activeTokens.legwear,
        finisherMode,
        cliParams,
        opticsEnabled,
        opticsFormat,
        opticsValues,
      }),
    [
      currentTheme,
      activeTokens,
      finisherMode,
      cliParams,
      opticsEnabled,
      opticsFormat,
      opticsValues,
    ]
  );

  const finalPromptString = assembled.fullPrompt;

  // Seed initial history entry on mount
  useEffect(() => {
    const initTheme = THEME_DATABASE[0];
    const initOptics = { ...DEFAULT_OPTICS_VALUES };
    const initial = assembleMasterPrompt({
      theme: initTheme,
      object: initTheme.objects[0],
      anatomy: initTheme.anatomy[0],
      action: ACTION_OPTIONS[0],
      legwear: LEGWEAR_OPTIONS[0],
      finisherMode: 'AUTO',
      cliParams: DEFAULT_CLI_PARAMS,
      opticsEnabled: true,
      opticsFormat: 'inline',
      opticsValues: initOptics,
    });

    setHistory([
      {
        id: 'init-01',
        timestamp: new Date().toTimeString().split(' ')[0],
        themeName: initTheme.name,
        themeCode: initTheme.code,
        object: initTheme.objects[0],
        anatomy: initTheme.anatomy[0],
        action: ACTION_OPTIONS[0],
        legwear: LEGWEAR_OPTIONS[0],
        cliParams: DEFAULT_CLI_PARAMS,
        opticsEnabled: true,
        opticsFormat: 'inline',
        opticsValues: initOptics,
        fullPrompt: initial.fullPrompt,
      },
    ]);
  }, []);

  // Copy handler
  const handleCopyPrompt = useCallback(
    (textToCopy = finalPromptString, label = 'PROMPT') => {
      const ok = copyTextSynchronously(textToCopy);
      if (label === 'PROMPT') {
        setIsCopied(true);
        if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = window.setTimeout(() => setIsCopied(false), 2000);
      }
      if (ok) {
        showToast(`COPIED ${label} TO CLIPBOARD (${textToCopy.length} CHARS)`);
      } else {
        if (outputTextareaRef.current) {
          outputTextareaRef.current.select();
        }
        showToast('PROMPT SELECTED — PRESS CTRL+C / CMD+C TO COPY');
      }
    },
    [finalPromptString, showToast]
  );

  // Theme selection
  const handleThemeSelect = (newThemeId: string) => {
    setSelectedThemeId(newThemeId);
    const nextTheme = THEME_DATABASE.find((t) => t.id === newThemeId) || THEME_DATABASE[0];

    const nextObj = lockObject ? customObject : pickRandom(nextTheme.objects);
    const nextAnat = lockAnatomy ? customAnatomy : pickRandom(nextTheme.anatomy);

    if (!lockObject) setCustomObject(nextObj);
    if (!lockAnatomy) setCustomAnatomy(nextAnat);

    setActiveTokens({
      object: nextObj,
      anatomy: nextAnat,
      action: selectedAction,
      legwear: selectedLegwear,
    });
  };

  // Unified MUTATE & CHAOS handler
  const handleMutate = (forceAllRandom = false, autoCopy = false) => {
    setIsMutating(true);
    window.setTimeout(() => setIsMutating(false), 180);

    // 1. POPARTOZ slots
    let targetTheme = currentTheme;
    if (!lockTheme || forceAllRandom) {
      targetTheme = pickRandom(THEME_DATABASE, currentTheme);
    }

    let nextObj = customObject.trim();
    if (!lockObject || nextObj === '' || forceAllRandom) {
      nextObj = pickRandom(targetTheme.objects, customObject);
    }

    let nextAnat = customAnatomy.trim();
    if (!lockAnatomy || nextAnat === '' || forceAllRandom) {
      nextAnat = pickRandom(targetTheme.anatomy, customAnatomy);
    }

    let nextAct = selectedAction;
    if (!lockAction || forceAllRandom) {
      nextAct = pickRandom(ACTION_OPTIONS, selectedAction);
    }

    let nextLeg = selectedLegwear;
    if (!lockLegwear || forceAllRandom) {
      nextLeg = pickRandom(LEGWEAR_OPTIONS, selectedLegwear);
    }

    let nextCli = cliParams;
    if (!lockCliParams) {
      nextCli = pickRandom(CLI_PRESET_CHIPS).value;
    }

    // 2. OPTICS slots
    const shouldMutateOptics = opticsEnabled && !lockAllOptics;
    const nextOpticsValues = shouldMutateOptics
      ? mutateOpticsValues(opticsValues, opticsLocks, forceAllRandom)
      : { ...opticsValues };

    // 3. Assemble synchronously
    const result = assembleMasterPrompt({
      theme: targetTheme,
      object: nextObj,
      anatomy: nextAnat,
      action: nextAct,
      legwear: nextLeg,
      finisherMode,
      cliParams: nextCli,
      opticsEnabled,
      opticsFormat,
      opticsValues: nextOpticsValues,
    });

    // 4. Synchronous auto-copy for CHAOS
    if (autoCopy) {
      copyTextSynchronously(result.fullPrompt);
      setIsCopied(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setIsCopied(false), 2200);
    }

    // 5. Commit state
    setSelectedThemeId(targetTheme.id);
    setCustomObject(nextObj);
    setCustomAnatomy(nextAnat);
    setSelectedAction(nextAct);
    setSelectedLegwear(nextLeg);
    if (!lockCliParams) {
      setCliParams(nextCli);
    }
    if (shouldMutateOptics) {
      setOpticsValues(nextOpticsValues);
    }

    setActiveTokens({
      object: nextObj,
      anatomy: nextAnat,
      action: nextAct,
      legwear: nextLeg,
    });

    const newCount = mutationCount + 1;
    setMutationCount(newCount);

    const timeStr = new Date().toTimeString().split(' ')[0];
    const newEntry: MutationHistoryItem = {
      id: `${Date.now()}-${Math.random()}`,
      timestamp: timeStr,
      themeName: targetTheme.name,
      themeCode: targetTheme.code,
      object: nextObj,
      anatomy: nextAnat,
      action: nextAct,
      legwear: nextLeg,
      cliParams: nextCli,
      opticsEnabled,
      opticsFormat,
      opticsValues: nextOpticsValues,
      fullPrompt: result.fullPrompt,
    };
    setHistory((prev) => [newEntry, ...prev.slice(0, 11)]);

    if (autoCopy) {
      const optNote = !opticsEnabled
        ? 'OPTICS: OFF'
        : lockAllOptics
        ? 'OPTICS LOCKED'
        : 'OPTICS MUTATED';
      showToast(`CHAOS MUTATED & COPIED! [${targetTheme.code} · ${optNote}]`);
    } else {
      showToast(
        `MUTATION #${String(newCount).padStart(3, '0')} SYNTHESIZED [${targetTheme.code}]`
      );
    }
  };

  // Single-slot reroll for Visual Blueprint Panel
  const rerollSingleSlot = (
    slot: 'theme' | 'object' | 'anatomy' | 'action' | 'legwear'
  ) => {
    if (slot === 'theme') {
      const nextTheme = pickRandom(THEME_DATABASE, currentTheme);
      handleThemeSelect(nextTheme.id);
      showToast(`DOMAIN SWITCHED // [${nextTheme.code}] ${nextTheme.name}`);
    } else if (slot === 'object') {
      setCustomObject(pickRandom(currentTheme.objects, customObject));
      showToast('REROLLED [02] CORE OBJECT SPECIMEN');
    } else if (slot === 'anatomy') {
      setCustomAnatomy(pickRandom(currentTheme.anatomy, customAnatomy));
      showToast('REROLLED [03] SURREAL MERGE SPECIMEN');
    } else if (slot === 'action') {
      setSelectedAction(pickRandom(ACTION_OPTIONS, selectedAction));
      showToast('REROLLED [04] STREET POSE / KINETICS');
    } else if (slot === 'legwear') {
      setSelectedLegwear(pickRandom(LEGWEAR_OPTIONS, selectedLegwear));
      showToast('REROLLED [05] FOOTWEAR / DRIP SPEC');
    }
  };

  // OPTICS Handlers
  const handleToggleOptics = () => {
    setOpticsEnabled((prev) => {
      const next = !prev;
      showToast(
        next ? 'OPTICS LAYER ENABLED IN PROMPT' : 'OPTICS BYPASSED — EXCLUDED FROM PROMPT'
      );
      return next;
    });
  };

  const handleSelectOpticsOption = (sectionId: OpticsSectionId, optionId: string) => {
    setOpticsValues((prev) => ({
      ...prev,
      [sectionId]: optionId,
    }));
  };

  const handleSelectAnchorSide = (side: AnchorSideId) => {
    setOpticsValues((prev) => ({
      ...prev,
      anchorSide: side,
    }));
  };

  const handleToggleOpticsLock = (sectionId: OpticsSectionId) => {
    setOpticsLocks((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const handleToggleLockAllOptics = () => {
    setLockAllOptics((prev) => {
      const next = !prev;
      showToast(next ? 'ALL OPTICS SECTIONS LOCKED' : 'OPTICS LOCK-ALL RELEASED');
      return next;
    });
  };

  const handleMutateOptics = () => {
    if (lockAllOptics) {
      showToast('OPTICS LOCK ALL IS ACTIVE — UNLOCK TO MUTATE');
      return;
    }
    const next = mutateOpticsValues(opticsValues, opticsLocks, false);
    setOpticsValues(next);
    showToast('MUTATED UNLOCKED OPTICS PARAMETERS');
  };

  const handleResetOptics = () => {
    setOpticsValues({ ...DEFAULT_OPTICS_VALUES });
    setOpticsLocks({});
    setLockAllOptics(false);
    showToast('RESET OPTICS MATRIX TO DEFAULT PRESET');
  };

  const handleSelectOpticsPreset = (preset: OpticsPreset) => {
    setOpticsValues({ ...preset.values });
    if (!opticsEnabled) setOpticsEnabled(true);
    showToast(`APPLIED OPTICS PRESET // ${preset.name.toUpperCase()}`);
  };

  const handleCopyOpticsOnly = () => {
    const opticsPrompt = buildOpticsPrompt(opticsValues, opticsFormat).plainText;
    handleCopyPrompt(opticsPrompt, 'OPTICS');
  };

  const handleJumpToSection = (sectionId: OpticsSectionId) => {
    setOpticsExpanded(true);
    setScrollTargetSection(sectionId);
  };

  const handleScrollHandled = useCallback(() => {
    setScrollTargetSection(null);
  }, []);

  // History Restore
  const handleRestoreHistory = (item: MutationHistoryItem) => {
    const matchingTheme = THEME_DATABASE.find((t) => t.code === item.themeCode);
    if (matchingTheme) setSelectedThemeId(matchingTheme.id);
    setCustomObject(item.object);
    setCustomAnatomy(item.anatomy);
    setSelectedAction(item.action);
    setSelectedLegwear(item.legwear);
    setCliParams(item.cliParams);
    setOpticsEnabled(item.opticsEnabled);
    setOpticsFormat(item.opticsFormat);
    setOpticsValues({ ...item.opticsValues });
    showToast(`RESTORED [${item.themeCode}] + OPTICS FROM ${item.timestamp}`);
  };

  // Filtered 48-Domain Matrix
  const filteredDomains = useMemo(() => {
    const q = domainSearch.trim().toLowerCase();
    return THEME_DATABASE.filter((theme) => {
      const matchesTab =
        domainTab === 'ALL'
          ? true
          : domainTab === 'CORE_24'
          ? theme.index <= 24
          : theme.index >= 25;
      const matchesSearch =
        q === '' ||
        theme.name.toLowerCase().includes(q) ||
        theme.code.toLowerCase().includes(q) ||
        theme.medium.toLowerCase().includes(q);
      return matchesTab && matchesSearch;
    });
  }, [domainTab, domainSearch]);

  const popartozLockedCount = [
    lockObject,
    lockAnatomy,
    lockAction,
    lockLegwear,
  ].filter(Boolean).length;

  const opticsLockedCount = lockAllOptics
    ? OPTICS_SECTIONS.length
    : OPTICS_SECTIONS.filter((sec) => Boolean(opticsLocks[sec.id])).length;

  const wordCount = finalPromptString.trim()
    ? finalPromptString.trim().split(/\s+/).length
    : 0;

  return (
    <div className={darkMode ? 'dark' : ''} data-gfx={opticsGfxMode}>
      <Box className="min-h-screen bg-[#f2f2f2] text-[#2b6777] dark:bg-[#0d1b22] dark:text-[#c8d8e4] font-sans antialiased selection:bg-[#2b6777] selection:text-white dark:selection:bg-[#52ab98] dark:selection:text-[#0d1b22] flex flex-col justify-between transition-colors duration-150">
        {/* SWISS BRUTALIST TOAST */}
        {toastMessage && (
          <Box className="fixed bottom-6 right-6 z-50 max-w-md animate-bounce">
            <HStack
              space="md"
              className="bg-[#2b6777] text-white border-2 border-[#2b6777] dark:bg-[#132730] dark:border-[#52ab98] shadow-[6px_6px_0px_0px_#52ab98,8px_8px_0px_0px_#2b6777] dark:shadow-[6px_6px_0px_0px_#52ab98] px-5 py-4"
            >
              <Box className="bg-[#52ab98] text-white dark:text-[#0d1b22] p-1">
                <Check className="w-4 h-4 stroke-[3]" />
              </Box>
              <VStack space="none">
                <Text
                  mono
                  size="xs"
                  className="uppercase tracking-widest text-[#c8d8e4] dark:text-[#52ab98]"
                >
                  SYSTEM_DISPATCH // POPARTOZ × OPTICS
                </Text>
                <Text mono size="sm" className="font-bold tracking-wide text-white">
                  {toastMessage}
                </Text>
              </VStack>
            </HStack>
          </Box>
        )}

        {/* TOP SWISS MASTHEAD */}
        <header className="border-b-2 border-[#2b6777] dark:border-[#52ab98] bg-white dark:bg-[#132730] sticky top-0 z-30">
          {/* Top Metadata Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2b6777] dark:border-[#52ab98] bg-[#2b6777] dark:bg-[#0d1b22] text-white px-4 py-1.5 text-[11px] font-mono uppercase tracking-widest">
            <div className="flex items-center gap-4 min-w-0">
              <span className="font-bold whitespace-nowrap">
                SYS.ID // POPARTOZ × OPTICS-V7.0
              </span>
              <span className="hidden lg:inline text-[#c8d8e4] truncate">
                48 DOMAINS · {OPTICS_SECTIONS.length} OPTICS · {OPTICS_TOTAL_OPTIONS} MODES
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {/* OPTICS ON / OFF */}
              <button
                type="button"
                onClick={handleToggleOptics}
                aria-pressed={opticsEnabled}
                className={`flex items-center gap-1 px-2.5 py-0.5 font-mono text-[10px] font-black uppercase tracking-wider border transition-colors cursor-pointer ${
                  opticsEnabled
                    ? 'bg-[#52ab98] text-[#0d1b22] border-white hover:bg-white hover:text-[#2b6777]'
                    : 'bg-[#d9116e] text-white border-white hover:bg-white hover:text-[#d9116e]'
                }`}
                title="Toggle OPTICS layer in generated master prompt"
              >
                <Power className="w-3 h-3 stroke-[2.5]" />
                <span>{opticsEnabled ? 'OPTICS: ON' : 'OPTICS: OFF'}</span>
              </button>

              {/* WIREFRAME / 2D FLAT */}
              <button
                type="button"
                onClick={() =>
                  setOpticsGfxMode((prev) => (prev === 'wireframe' ? 'flat' : 'wireframe'))
                }
                className="flex items-center gap-1 px-2.5 py-0.5 bg-[#132730] dark:bg-[#1a3440] text-[#c8d8e4] hover:bg-white hover:text-[#2b6777] font-mono text-[10px] font-bold uppercase tracking-wider border border-[#c8d8e4]/60 transition-colors cursor-pointer"
                title="Switch OPTICS SVG rendering engine"
              >
                <Camera className="w-3 h-3" />
                <span>{opticsGfxMode === 'wireframe' ? 'WIREFRAME' : '2D FLAT'}</span>
              </button>

              {/* RU / EN */}
              <button
                type="button"
                onClick={() => setOpticsLang((prev) => (prev === 'ru' ? 'en' : 'ru'))}
                className="px-2.5 py-0.5 bg-[#132730] dark:bg-[#1a3440] text-[#c8d8e4] hover:bg-white hover:text-[#2b6777] font-mono text-[10px] font-bold uppercase tracking-wider border border-[#c8d8e4]/60 transition-colors cursor-pointer"
                title="Toggle OPTICS UI language (RU / EN)"
              >
                {opticsLang === 'ru' ? 'RU / EN' : 'EN / RU'}
              </button>

              {/* LIGHT / DARK */}
              <button
                type="button"
                onClick={() => setDarkMode((prev) => !prev)}
                className="flex items-center gap-1 px-2.5 py-0.5 bg-[#52ab98] text-[#0d1b22] font-mono text-[10px] font-black uppercase tracking-wider border border-white dark:border-[#52ab98] hover:bg-white hover:text-[#2b6777] transition-colors cursor-pointer"
                title="Toggle Light / Dark Brutalist Theme"
              >
                {darkMode ? (
                  <>
                    <Sun className="w-3 h-3 stroke-[2.5]" />
                    <span>LIGHT</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3 h-3 stroke-[2.5]" />
                    <span>DARK</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Main Brutalist Title Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <Box className="lg:col-span-5 p-4 md:p-5 border-b-2 lg:border-b-0 lg:border-r-2 border-[#2b6777] dark:border-[#52ab98] flex flex-col justify-between bg-white dark:bg-[#132730]">
              <HStack space="sm" className="mb-2 flex-wrap">
                <span className="bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22] font-mono text-[10px] font-bold px-2 py-0.5 uppercase tracking-widest">
                  48-DOMAIN ARCHIVE SPEC
                </span>
                <span className="bg-[#52ab98] text-white dark:bg-[#1a3440] dark:text-[#52ab98] border border-[#2b6777] dark:border-[#52ab98] font-mono text-[10px] font-bold px-2 py-0.5 uppercase tracking-widest">
                  {OPTICS_SECTIONS.length} OPTICS // {OPTICS_TOTAL_OPTIONS} MODES
                </span>
              </HStack>
              <Heading
                size="4xl"
                className="tracking-tighter text-[#2b6777] dark:text-white leading-none"
              >
                POPARTOZ × OPTICS
              </Heading>
            </Box>

            <Box className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 bg-[#c8d8e4] dark:bg-[#1a3440]">
              {/* 2x Wider CHAOS Randomize All + Auto-Copy */}
              <Box className="sm:col-span-2 p-4 md:p-5 border-b-2 sm:border-b-0 sm:border-r-2 border-[#2b6777] dark:border-[#52ab98] flex flex-col justify-between bg-[#c8d8e4] dark:bg-[#1a3440]">
                <HStack className="justify-between items-center gap-2">
                  <Text
                    mono
                    size="xs"
                    className="uppercase text-[#2b6777] dark:text-[#c8d8e4] font-bold truncate"
                  >
                    ACTIVE DOMAIN // {currentTheme.code} — {currentTheme.name}
                  </Text>
                  <span className="font-mono text-[10px] font-bold bg-white text-[#2b6777] dark:bg-[#0d1b22] dark:text-[#52ab98] border border-[#2b6777] dark:border-[#52ab98] px-1.5 py-0.5 shrink-0">
                    #{String(currentTheme.index).padStart(2, '0')}/48
                  </span>
                </HStack>

                <Button
                  variant="solid"
                  size="lg"
                  onClick={() => handleMutate(true, true)}
                  className="w-full my-2.5 py-4 px-6 bg-[#2b6777] text-white hover:bg-[#52ab98] dark:bg-[#52ab98] dark:text-[#0d1b22] dark:hover:bg-white shadow-[6px_6px_0px_0px_#ffffff,8px_8px_0px_0px_#2b6777] dark:shadow-[6px_6px_0px_0px_#0d1b22,8px_8px_0px_0px_#c8d8e4] active:translate-y-[1px] transition-all"
                  title="Randomize theme, POPARTOZ slots, and unlocked OPTICS parameters, then copy immediately"
                >
                  <Sparkles
                    className={`w-5 h-5 shrink-0 ${isMutating ? 'animate-spin' : ''}`}
                  />
                  <span className="font-mono text-sm md:text-base font-black tracking-widest leading-none">
                    {isCopied
                      ? 'CHAOS MUTATED & COPIED!'
                      : 'CHAOS // RANDOMIZE ALL + AUTO-COPY'}
                  </span>
                  {isCopied ? (
                    <Check className="w-5 h-5 shrink-0 stroke-[3]" />
                  ) : (
                    <Copy className="w-4 h-4 shrink-0 opacity-90" />
                  )}
                </Button>

                <HStack className="justify-between items-center gap-2">
                  <Text
                    mono
                    size="xs"
                    className="text-[10px] uppercase text-[#2b6777]/80 dark:text-[#c8d8e4]/80 truncate"
                  >
                    {!opticsEnabled
                      ? 'OVERRIDES LOCKS · OPTICS BYPASSED'
                      : lockAllOptics
                      ? 'OVERRIDES POPARTOZ · OPTICS LOCK ALL ON'
                      : 'OVERRIDES ALL LOCKS + OPTICS'}
                  </Text>
                  <Text
                    mono
                    size="xs"
                    className="text-[10px] font-bold uppercase text-[#2b6777] dark:text-[#52ab98] shrink-0"
                  >
                    SYNC AUTO-CLIPBOARD
                  </Text>
                </HStack>
              </Box>

              {/* Mutation Counter */}
              <Box className="sm:col-span-1 p-4 md:p-5 flex flex-col justify-between bg-white dark:bg-[#132730]">
                <Text
                  mono
                  size="xs"
                  className="uppercase text-[#2b6777]/70 dark:text-[#c8d8e4]/70"
                >
                  MUTATION COUNTER
                </Text>
                <Heading size="2xl" className="font-mono mt-1 text-[#2b6777] dark:text-white">
                  {String(mutationCount).padStart(4, '0')}
                </Heading>
                <HStack space="xs" className="mt-1">
                  <span className="w-2.5 h-2.5 bg-[#52ab98] border border-[#2b6777] dark:border-white inline-block animate-pulse" />
                  <Text
                    mono
                    size="xs"
                    className="font-bold text-[#2b6777] dark:text-[#52ab98]"
                  >
                    {isCopied ? 'CLIPBOARD READY' : 'READY TO MUTATE'}
                  </Text>
                </HStack>
              </Box>
            </Box>
          </div>
        </header>

        {/* MAIN 12-COLUMN WORKSPACE GRID */}
        <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 border-b-2 border-[#2b6777] dark:border-[#52ab98]">
          {/* LEFT COLUMN (5 COLS): CONTROLS 01–05, MUTATE, AND 07 OPTICS MATRIX */}
          <section className="lg:col-span-5 border-b-2 lg:border-b-0 lg:border-r-2 border-[#2b6777] dark:border-[#52ab98] flex flex-col bg-white dark:bg-[#132730]">
            <div className="divide-y-2 divide-[#2b6777] dark:divide-[#52ab98]">
              {/* Section Header */}
              <Box className="px-5 py-3 bg-[#2b6777] dark:bg-[#0d1b22] text-white flex items-center justify-between">
                <HStack space="sm">
                  <Sliders className="w-4 h-4 text-[#52ab98]" />
                  <Text mono size="xs" className="font-bold uppercase tracking-widest">
                    CONTROL MATRIX // VARIABLES 01—05
                  </Text>
                </HStack>
                <Text mono size="xs" className="text-[#c8d8e4] dark:text-[#52ab98] font-bold">
                  [{currentTheme.code}]
                </Text>
              </Box>

              {/* 01 / Curated Theme Archive (48) */}
              <Box className="p-5 transition-colors hover:bg-[#f2f2f2] dark:hover:bg-[#1a3440]/60">
                <VStack space="sm">
                  <HStack className="justify-between">
                    <HStack space="sm">
                      <span className="font-mono text-xs font-bold bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22] px-1.5 py-0.5">
                        01
                      </span>
                      <Heading size="xs" className="text-[#2b6777] dark:text-white">
                        CURATED THEME ARCHIVE (48)
                      </Heading>
                    </HStack>
                    <button
                      type="button"
                      onClick={() => setLockTheme(!lockTheme)}
                      className={`flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono border border-[#2b6777] dark:border-[#52ab98] cursor-pointer transition-colors ${
                        lockTheme
                          ? 'bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22] font-bold'
                          : 'bg-white text-[#2b6777] hover:bg-[#c8d8e4] dark:bg-[#0d1b22] dark:text-[#c8d8e4]'
                      }`}
                    >
                      {lockTheme ? (
                        <Lock className="w-3 h-3" />
                      ) : (
                        <Unlock className="w-3 h-3" />
                      )}
                      {lockTheme ? 'THEME LOCKED' : 'MUTATE THEME'}
                    </button>
                  </HStack>

                  <Select
                    value={selectedThemeId}
                    onValueChange={handleThemeSelect}
                    options={THEME_DATABASE.map((t) => ({
                      index: t.index,
                      label: t.name,
                      value: t.id,
                    }))}
                  />

                  <HStack className="justify-between pt-1">
                    <Text
                      mono
                      size="xs"
                      className="text-[#2b6777]/70 dark:text-[#c8d8e4]/70"
                    >
                      SELECTING A THEME RELOADS POP ICON &amp; SURREAL POOLS
                    </Text>
                    <button
                      type="button"
                      onClick={() => {
                        const randomTheme = pickRandom(THEME_DATABASE, currentTheme);
                        handleThemeSelect(randomTheme.id);
                      }}
                      className="font-mono text-[11px] font-bold text-[#2b6777] dark:text-[#52ab98] underline hover:bg-[#c8d8e4] dark:hover:bg-[#0d1b22] px-1.5 py-0.5 cursor-pointer shrink-0"
                    >
                      RANDOM THEME ↻
                    </button>
                  </HStack>
                </VStack>
              </Box>

              {/* 02 / Torso / Body */}
              <Box className="p-5 transition-colors hover:bg-[#f2f2f2] dark:hover:bg-[#1a3440]/60">
                <VStack space="sm">
                  <HStack className="justify-between">
                    <HStack space="sm">
                      <span className="font-mono text-xs font-bold bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22] px-1.5 py-0.5">
                        02
                      </span>
                      <Heading size="xs" className="text-[#2b6777] dark:text-white">
                        [POP / STREET ICON] TORSO / BODY
                      </Heading>
                    </HStack>
                    <HStack space="xs">
                      <button
                        type="button"
                        onClick={() => setCustomObject('')}
                        className="px-2 py-0.5 text-[11px] font-mono border border-[#2b6777] dark:border-[#52ab98] bg-white text-[#2b6777] hover:bg-[#c8d8e4] dark:bg-[#0d1b22] dark:text-[#c8d8e4] cursor-pointer"
                        title="Clear input to auto-randomize on Mutate"
                      >
                        CLEAR
                      </button>
                      <button
                        type="button"
                        onClick={() => setLockObject(!lockObject)}
                        className={`flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono border border-[#2b6777] dark:border-[#52ab98] cursor-pointer ${
                          lockObject
                            ? 'bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22] font-bold'
                            : 'bg-white text-[#2b6777] hover:bg-[#c8d8e4] dark:bg-[#0d1b22] dark:text-[#c8d8e4]'
                        }`}
                      >
                        {lockObject ? (
                          <Lock className="w-3 h-3" />
                        ) : (
                          <Unlock className="w-3 h-3" />
                        )}
                        {lockObject ? 'LOCKED' : 'OPEN'}
                      </button>
                    </HStack>
                  </HStack>

                  <Input
                    value={customObject}
                    onChange={(e) => setCustomObject(e.target.value)}
                    placeholder={`Optional: e.g. "Campbell's soup can" (Empty = random ${currentTheme.code})`}
                  />

                  <Box className="pt-1">
                    <Text
                      mono
                      size="xs"
                      className="text-[#2b6777]/70 dark:text-[#c8d8e4]/70 mb-1.5 uppercase"
                    >
                      {currentTheme.code} CURATED POP/STREET SPECIMENS (CLICK TO INJECT):
                    </Text>
                    <div className="flex flex-wrap gap-1.5">
                      {currentTheme.objects.map((obj, idx) => {
                        const isSelected = customObject === obj;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setCustomObject(obj)}
                            className={`text-left text-[11px] font-mono px-2 py-1 border border-[#2b6777] dark:border-[#52ab98] transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22] font-bold shadow-[2px_2px_0px_0px_#52ab98] dark:shadow-[2px_2px_0px_0px_#ffffff]'
                                : 'bg-[#f2f2f2] text-[#2b6777] hover:bg-[#c8d8e4] dark:bg-[#0d1b22] dark:text-[#c8d8e4] dark:hover:bg-[#1a3440]'
                            }`}
                          >
                            {obj}
                          </button>
                        );
                      })}
                    </div>
                  </Box>
                </VStack>
              </Box>

              {/* 03 / Surreal / Pop Character Mutation */}
              <Box className="p-5 transition-colors hover:bg-[#f2f2f2] dark:hover:bg-[#1a3440]/60">
                <VStack space="sm">
                  <HStack className="justify-between">
                    <HStack space="sm">
                      <span className="font-mono text-xs font-bold bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22] px-1.5 py-0.5">
                        03
                      </span>
                      <Heading size="xs" className="text-[#2b6777] dark:text-white">
                        [SURREAL / POP CHARACTER MUTATION]
                      </Heading>
                    </HStack>
                    <HStack space="xs">
                      <button
                        type="button"
                        onClick={() => setCustomAnatomy('')}
                        className="px-2 py-0.5 text-[11px] font-mono border border-[#2b6777] dark:border-[#52ab98] bg-white text-[#2b6777] hover:bg-[#c8d8e4] dark:bg-[#0d1b22] dark:text-[#c8d8e4] cursor-pointer"
                        title="Clear input to auto-randomize on Mutate"
                      >
                        CLEAR
                      </button>
                      <button
                        type="button"
                        onClick={() => setLockAnatomy(!lockAnatomy)}
                        className={`flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono border border-[#2b6777] dark:border-[#52ab98] cursor-pointer ${
                          lockAnatomy
                            ? 'bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22] font-bold'
                            : 'bg-white text-[#2b6777] hover:bg-[#c8d8e4] dark:bg-[#0d1b22] dark:text-[#c8d8e4]'
                        }`}
                      >
                        {lockAnatomy ? (
                          <Lock className="w-3 h-3" />
                        ) : (
                          <Unlock className="w-3 h-3" />
                        )}
                        {lockAnatomy ? 'LOCKED' : 'OPEN'}
                      </button>
                    </HStack>
                  </HStack>

                  <Input
                    value={customAnatomy}
                    onChange={(e) => setCustomAnatomy(e.target.value)}
                    placeholder='Optional: e.g. "KAWS X-eyed skull" or "Dalí moustache" (Empty = random)'
                  />

                  <Box className="pt-1">
                    <Text
                      mono
                      size="xs"
                      className="text-[#2b6777]/70 dark:text-[#c8d8e4]/70 mb-1.5 uppercase"
                    >
                      {currentTheme.code} SURREAL &amp; POP MUTATION SPECIMENS:
                    </Text>
                    <div className="flex flex-wrap gap-1.5">
                      {currentTheme.anatomy.map((anat, idx) => {
                        const isSelected = customAnatomy === anat;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setCustomAnatomy(anat)}
                            className={`text-left text-[11px] font-mono px-2 py-1 border border-[#2b6777] dark:border-[#52ab98] transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22] font-bold shadow-[2px_2px_0px_0px_#52ab98] dark:shadow-[2px_2px_0px_0px_#ffffff]'
                                : 'bg-[#f2f2f2] text-[#2b6777] hover:bg-[#c8d8e4] dark:bg-[#0d1b22] dark:text-[#c8d8e4] dark:hover:bg-[#1a3440]'
                            }`}
                          >
                            {anat}
                          </button>
                        );
                      })}
                    </div>
                  </Box>
                </VStack>
              </Box>

              {/* 04 / Action / Street Pose */}
              <Box className="p-5 transition-colors hover:bg-[#f2f2f2] dark:hover:bg-[#1a3440]/60">
                <VStack space="sm">
                  <HStack className="justify-between">
                    <HStack space="sm">
                      <span className="font-mono text-xs font-bold bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22] px-1.5 py-0.5">
                        04
                      </span>
                      <Heading size="xs" className="text-[#2b6777] dark:text-white">
                        [SPECIFIC ACTION / STREET POSE]
                      </Heading>
                    </HStack>
                    <button
                      type="button"
                      onClick={() => setLockAction(!lockAction)}
                      className={`flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono border border-[#2b6777] dark:border-[#52ab98] cursor-pointer ${
                        lockAction
                          ? 'bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22] font-bold'
                          : 'bg-white text-[#2b6777] hover:bg-[#c8d8e4] dark:bg-[#0d1b22] dark:text-[#c8d8e4]'
                      }`}
                    >
                      {lockAction ? (
                        <Lock className="w-3 h-3" />
                      ) : (
                        <Unlock className="w-3 h-3" />
                      )}
                      {lockAction ? 'LOCKED' : 'OPEN'}
                    </button>
                  </HStack>

                  <Select
                    value={selectedAction}
                    onValueChange={setSelectedAction}
                    options={ACTION_OPTIONS.map((act, i) => ({
                      index: i + 1,
                      label: act,
                      value: act,
                    }))}
                  />
                </VStack>
              </Box>

              {/* 05 / Footwear / Drip / Street Movement */}
              <Box className="p-5 transition-colors hover:bg-[#f2f2f2] dark:hover:bg-[#1a3440]/60">
                <VStack space="sm">
                  <HStack className="justify-between">
                    <HStack space="sm">
                      <span className="font-mono text-xs font-bold bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22] px-1.5 py-0.5">
                        05
                      </span>
                      <Heading size="xs" className="text-[#2b6777] dark:text-white">
                        [FOOTWEAR / DRIP / STREET MOVEMENT]
                      </Heading>
                    </HStack>
                    <button
                      type="button"
                      onClick={() => setLockLegwear(!lockLegwear)}
                      className={`flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono border border-[#2b6777] dark:border-[#52ab98] cursor-pointer ${
                        lockLegwear
                          ? 'bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22] font-bold'
                          : 'bg-white text-[#2b6777] hover:bg-[#c8d8e4] dark:bg-[#0d1b22] dark:text-[#c8d8e4]'
                      }`}
                    >
                      {lockLegwear ? (
                        <Lock className="w-3 h-3" />
                      ) : (
                        <Unlock className="w-3 h-3" />
                      )}
                      {lockLegwear ? 'LOCKED' : 'OPEN'}
                    </button>
                  </HStack>

                  <Select
                    value={selectedLegwear}
                    onValueChange={setSelectedLegwear}
                    options={LEGWEAR_OPTIONS.map((leg, i) => ({
                      index: i + 1,
                      label: leg,
                      value: leg,
                    }))}
                  />
                </VStack>
              </Box>
            </div>

            {/* MASSIVE MUTATE SPECIMEN BUTTON */}
            <Box className="p-5 bg-[#c8d8e4] dark:bg-[#1a3440] border-t-2 border-b-2 border-[#2b6777] dark:border-[#52ab98]">
              <Button
                variant="solid"
                size="xl"
                onClick={() => handleMutate(false, false)}
                className={`w-full py-6 bg-[#2b6777] text-white hover:bg-[#52ab98] dark:bg-[#52ab98] dark:text-[#0d1b22] dark:hover:bg-white shadow-[6px_6px_0px_0px_#52ab98,8px_8px_0px_0px_#2b6777] dark:shadow-[6px_6px_0px_0px_#0d1b22,8px_8px_0px_0px_#c8d8e4] transition-all ${
                  isMutating ? 'scale-[0.99]' : ''
                }`}
              >
                <Shuffle
                  className={`w-6 h-6 stroke-[2.5] ${isMutating ? 'animate-spin' : ''}`}
                />
                <span>MUTATE SPECIMEN</span>
              </Button>
              <HStack className="justify-between mt-3 flex-wrap gap-1">
                <Text mono size="xs" className="text-[#2b6777] dark:text-[#c8d8e4]">
                  UNLOCKED SLOTS RANDOMIZE [{currentTheme.code}]
                </Text>
                <Text
                  mono
                  size="xs"
                  className="font-bold text-[#2b6777] dark:text-[#52ab98]"
                >
                  POP {popartozLockedCount}/4 · OPTICS {opticsLockedCount}/
                  {OPTICS_SECTIONS.length} LOCKED
                </Text>
              </HStack>
            </Box>

            {/* 07 // EMBEDDED COLLAPSIBLE OPTICS & COMPOSITION MATRIX */}
            <Box className="p-4 bg-[#f2f2f2] dark:bg-[#0d1b22]">
              <OpticsSectionPanel
                expanded={opticsExpanded}
                onToggleExpanded={() => setOpticsExpanded((prev) => !prev)}
                opticsEnabled={opticsEnabled}
                onToggleOptics={handleToggleOptics}
                values={opticsValues}
                locks={opticsLocks}
                lockAllOptics={lockAllOptics}
                lang={opticsLang}
                gfxMode={opticsGfxMode}
                onSelectOption={handleSelectOpticsOption}
                onSelectAnchorSide={handleSelectAnchorSide}
                onToggleLock={handleToggleOpticsLock}
                onToggleLockAll={handleToggleLockAllOptics}
                onMutateOptics={handleMutateOptics}
                onResetOptics={handleResetOptics}
                scrollTargetSection={scrollTargetSection}
                onScrollHandled={handleScrollHandled}
              />
            </Box>
          </section>

          {/* RIGHT COLUMN (7 COLS): 06 CLI + 48 MATRIX + BLUEPRINT + STUDIO DECK + LOG */}
          <section className="lg:col-span-7 flex flex-col bg-white dark:bg-[#132730] divide-y-2 divide-[#2b6777] dark:divide-[#52ab98]">
            {/* 06 // PROMPT VARIABLES & CLI FLAGS */}
            <Box className="p-5 bg-[#c8d8e4]/55 dark:bg-[#1a3440]">
              <VStack space="sm">
                <HStack className="justify-between flex-wrap gap-2">
                  <HStack space="sm">
                    <span className="font-mono text-xs font-bold bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22] px-1.5 py-0.5">
                      06
                    </span>
                    <Terminal className="w-4 h-4 text-[#2b6777] dark:text-[#52ab98]" />
                    <Heading size="xs" className="text-[#2b6777] dark:text-white">
                      PROMPT VARIABLES &amp; CLI FLAGS (APPENDED TO END)
                    </Heading>
                  </HStack>

                  <HStack space="xs" className="flex-wrap">
                    <button
                      type="button"
                      onClick={() => {
                        setCliParams(DEFAULT_CLI_PARAMS);
                        showToast('RESTORED DEFAULT CLI PARAMETERS');
                      }}
                      className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono font-bold border border-[#2b6777] dark:border-[#52ab98] bg-white text-[#2b6777] hover:bg-[#c8d8e4] dark:bg-[#0d1b22] dark:text-[#c8d8e4] dark:hover:bg-[#132730] cursor-pointer transition-colors"
                    >
                      <RotateCcw className="w-3 h-3" />
                      RESET DEFAULT
                    </button>

                    <button
                      type="button"
                      onClick={() => setLockCliParams(!lockCliParams)}
                      className={`flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono font-bold border border-[#2b6777] dark:border-[#52ab98] cursor-pointer transition-colors ${
                        lockCliParams
                          ? 'bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22]'
                          : 'bg-white text-[#2b6777] hover:bg-[#c8d8e4] dark:bg-[#0d1b22] dark:text-[#c8d8e4]'
                      }`}
                    >
                      {lockCliParams ? (
                        <Lock className="w-3 h-3" />
                      ) : (
                        <Unlock className="w-3 h-3" />
                      )}
                      {lockCliParams ? 'LOCK PARAMETERS' : 'PARAMETERS UNLOCKED'}
                    </button>
                  </HStack>
                </HStack>

                <Input
                  value={cliParams}
                  onChange={(e) => setCliParams(e.target.value)}
                  placeholder={DEFAULT_CLI_PARAMS}
                  className="font-bold tracking-wide"
                />

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {CLI_PRESET_CHIPS.map((preset, idx) => {
                      const active = cliParams.trim() === preset.value;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setCliParams(preset.value)}
                          className={`text-[10px] font-mono px-2.5 py-1 border border-[#2b6777] dark:border-[#52ab98] cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22] font-bold'
                              : 'bg-white text-[#2b6777] hover:bg-[#c8d8e4] dark:bg-[#0d1b22] dark:text-[#c8d8e4] dark:hover:bg-[#132730]'
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setFinisherMode((prev) =>
                        prev === 'AUTO' ? 'ELECTRO' : prev === 'ELECTRO' ? 'POP' : 'AUTO'
                      )
                    }
                    className="text-[10px] font-mono font-bold px-2.5 py-1 border border-[#2b6777] dark:border-[#52ab98] bg-white text-[#2b6777] hover:bg-[#c8d8e4] dark:bg-[#0d1b22] dark:text-[#52ab98] cursor-pointer transition-colors"
                    title="Cycle style finisher suffix mode"
                  >
                    STYLE SUFFIX: {finisherMode} (
                    {resolveFinisherSuffix(currentTheme, finisherMode) ===
                    ELECTRO_FINISHER_SUFFIX
                      ? 'ELECTRO'
                      : 'POP/STREET'}
                    )
                  </button>
                </div>
              </VStack>
            </Box>

            {/* COLLAPSIBLE 48-DOMAIN MATRIX */}
            <Box className="bg-[#c8d8e4] dark:bg-[#0d1b22]">
              <Box className="px-5 py-2.5 bg-[#2b6777] dark:bg-[#0d1b22] text-white flex flex-wrap items-center justify-between gap-2">
                <HStack
                  space="sm"
                  onClick={() => setTaxonomyExpanded(!taxonomyExpanded)}
                  className="cursor-pointer select-none"
                >
                  <Grid className="w-4 h-4 text-[#52ab98]" />
                  <Text mono size="xs" className="font-bold uppercase tracking-widest">
                    48-DOMAIN MATRIX // CLICK CELL TO SWITCH
                  </Text>
                </HStack>

                <HStack space="xs">
                  <button
                    type="button"
                    onClick={() => {
                      handleThemeSelect('modular-electro-acoustics');
                      showToast('LOADED [MOD-44] MODULAR SYNTHESIZERS & ELECTRO-ACOUSTICS');
                    }}
                    className="px-2 py-0.5 bg-[#52ab98] text-[#0d1b22] font-mono text-[10px] font-black uppercase tracking-wider border border-white cursor-pointer hover:bg-white hover:text-[#2b6777]"
                  >
                    ⚡ JUMP TO MOD-44
                  </button>
                  <button
                    type="button"
                    onClick={() => setTaxonomyExpanded(!taxonomyExpanded)}
                    className="flex items-center gap-1 font-mono text-[10px] text-[#c8d8e4] dark:text-[#52ab98] uppercase px-2 py-0.5 border border-[#c8d8e4]/40 cursor-pointer"
                  >
                    <span>{taxonomyExpanded ? 'HIDE 48' : 'SHOW 48'}</span>
                    {taxonomyExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5 text-[#52ab98]" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5 text-[#52ab98]" />
                    )}
                  </button>
                </HStack>
              </Box>

              {taxonomyExpanded && (
                <>
                  <div className="px-4 py-2 bg-[#f2f2f2] dark:bg-[#132730] border-t border-b border-[#2b6777] dark:border-[#52ab98] flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1">
                      {(
                        [
                          { id: 'ALL', label: 'ALL 48' },
                          { id: 'CORE_24', label: '01–24 CORE' },
                          { id: 'ARCHIVE_48', label: '25–48 ARCHIVE & ELECTRO' },
                        ] as const
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setDomainTab(tab.id)}
                          className={`px-2.5 py-1 font-mono text-[10px] font-bold uppercase border border-[#2b6777] dark:border-[#52ab98] cursor-pointer transition-colors ${
                            domainTab === tab.id
                              ? 'bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22]'
                              : 'bg-white text-[#2b6777] hover:bg-[#c8d8e4] dark:bg-[#0d1b22] dark:text-[#c8d8e4]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    <div className="relative flex-1 min-w-[180px] max-w-xs">
                      <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[#2b6777] dark:text-[#52ab98]" />
                      <input
                        type="text"
                        value={domainSearch}
                        onChange={(e) => setDomainSearch(e.target.value)}
                        placeholder="FILTER 48 DOMAINS (e.g. MOD-44, Beuys)..."
                        className="w-full pl-8 pr-2.5 py-1 text-[11px] font-mono bg-white dark:bg-[#0d1b22] text-[#2b6777] dark:text-white border border-[#2b6777] dark:border-[#52ab98] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="max-h-[250px] overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 divide-x divide-y divide-[#2b6777] dark:divide-[#52ab98]">
                    {filteredDomains.map((theme) => {
                      const active = theme.id === selectedThemeId;
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => handleThemeSelect(theme.id)}
                          className={`p-2.5 text-left transition-colors cursor-pointer flex flex-col justify-between min-h-[70px] ${
                            active
                              ? 'bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22]'
                              : 'bg-white text-[#2b6777] hover:bg-[#c8d8e4] dark:bg-[#132730] dark:text-[#c8d8e4] dark:hover:bg-[#1a3440]'
                          }`}
                        >
                          <div className="flex items-center justify-between w-full">
                            <span
                              className={`font-mono text-[10px] font-bold ${
                                active
                                  ? 'text-[#c8d8e4] dark:text-[#0d1b22]'
                                  : 'opacity-75'
                              }`}
                            >
                              {String(theme.index).padStart(2, '0')} // {theme.code}
                            </span>
                            {active && (
                              <span className="w-2 h-2 bg-[#52ab98] dark:bg-[#0d1b22] border border-white dark:border-[#0d1b22] inline-block" />
                            )}
                          </div>
                          <p className="font-sans text-[11px] font-bold leading-tight line-clamp-2 mt-1">
                            {theme.name}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </Box>

            {/* 5-CARD INTERACTIVE VISUAL BLUEPRINT */}
            <VisualBlueprintPanel
              theme={currentTheme}
              activeTokens={activeTokens}
              locks={{
                theme: lockTheme,
                object: lockObject,
                anatomy: lockAnatomy,
                action: lockAction,
                legwear: lockLegwear,
              }}
              onRerollSlot={rerollSingleSlot}
            />

            {/* 2-COLUMN STUDIO DECK: OUTPUT TERMINAL + LIVE OPTICS VIEWFINDER */}
            <div className="grid grid-cols-1 xl:grid-cols-12 divide-y-2 xl:divide-y-0 xl:divide-x-2 divide-[#2b6777] dark:divide-[#52ab98] bg-white dark:bg-[#132730]">
              {/* OUTPUT // TERMINAL */}
              <Box className="xl:col-span-6 p-4 md:p-5 flex flex-col justify-between bg-white dark:bg-[#132730]">
                <VStack space="md" className="flex-1 flex flex-col">
                  <HStack className="justify-between flex-wrap gap-2">
                    <HStack space="xs" className="flex-wrap">
                      <span className="bg-[#52ab98] text-white dark:text-[#0d1b22] border border-[#2b6777] dark:border-[#52ab98] font-mono text-[10px] font-bold px-2 py-0.5 uppercase">
                        OUTPUT // TERMINAL
                      </span>
                      <span
                        className={`font-mono text-[10px] font-bold px-1.5 py-0.5 border uppercase ${
                          opticsEnabled
                            ? 'border-[#2b6777] bg-[#2b6777]/10 text-[#2b6777] dark:border-[#52ab98] dark:bg-[#52ab98]/15 dark:text-[#52ab98]'
                            : 'border-[#d9116e] bg-[#d9116e]/10 text-[#d9116e] dark:border-[#ff2e93] dark:text-[#ff2e93]'
                        }`}
                      >
                        {opticsEnabled ? `OPTICS: ${opticsFormat.toUpperCase()}` : 'OPTICS: OFF'}
                      </span>
                    </HStack>

                    <button
                      type="button"
                      onClick={() => setViewHighlightMode(!viewHighlightMode)}
                      className={`flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-mono font-bold uppercase border-2 border-[#2b6777] dark:border-[#52ab98] cursor-pointer transition-colors ${
                        viewHighlightMode
                          ? 'bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22]'
                          : 'bg-white text-[#2b6777] hover:bg-[#c8d8e4] dark:bg-[#0d1b22] dark:text-[#c8d8e4]'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      {viewHighlightMode ? 'RAW TEXTAREA' : 'TOKEN X-RAY'}
                    </button>
                  </HStack>

                  {!viewHighlightMode ? (
                    <Box className="relative flex-1 flex flex-col">
                      <textarea
                        ref={outputTextareaRef}
                        readOnly
                        value={finalPromptString}
                        rows={11}
                        onClick={(e) => (e.target as HTMLTextAreaElement).select()}
                        className="w-full flex-1 min-h-[260px] bg-[#c8d8e4]/40 text-[#2b6777] border-2 border-[#2b6777] p-4 font-mono text-xs md:text-sm leading-relaxed focus:outline-none resize-none selection:bg-[#2b6777] selection:text-white dark:bg-[#0d1b22] dark:text-[#c8d8e4] dark:border-[#52ab98] dark:selection:bg-[#52ab98] dark:selection:text-[#0d1b22] shadow-[5px_5px_0px_0px_#2b6777] dark:shadow-[5px_5px_0px_0px_#52ab98]"
                      />
                      <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-[#2b6777]/70 dark:text-[#c8d8e4]/70">
                        <span>CLICK TO SELECT ALL · READ-ONLY</span>
                        <span>
                          {wordCount} WORDS // {finalPromptString.length} CHARS
                        </span>
                      </div>
                    </Box>
                  ) : (
                    <Box className="flex-1 min-h-[260px] max-h-[420px] overflow-y-auto bg-[#c8d8e4]/40 dark:bg-[#0d1b22] border-2 border-[#2b6777] dark:border-[#52ab98] p-4 font-mono text-xs leading-relaxed shadow-[5px_5px_0px_0px_#2b6777] dark:shadow-[5px_5px_0px_0px_#52ab98]">
                      <span className="text-[#2b6777]/80 dark:text-[#c8d8e4]/80">
                        {MASTER_STYLE_PREFIX}
                      </span>
                      <span className="bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22] px-1 py-0.5 font-bold">
                        {assembled.cleanObj}
                      </span>
                      <span className="text-[#2b6777] dark:text-white font-semibold">
                        {' '}
                        serves as a torso/body, with{' '}
                      </span>
                      <span className="bg-[#52ab98] text-white dark:bg-[#c8d8e4] dark:text-[#0d1b22] px-1 py-0.5 font-bold">
                        {assembled.cleanAnat}
                      </span>
                      <span className="text-[#2b6777] dark:text-white font-semibold">
                        {' '}
                        merging into it{' '}
                      </span>
                      <span className="underline decoration-2 bg-white dark:bg-[#1a3440] px-1 font-bold text-[#2b6777] dark:text-[#52ab98]">
                        {assembled.cleanAct}
                      </span>
                      <span className="text-[#2b6777] dark:text-white font-semibold">, </span>
                      <span className="underline decoration-2 bg-white dark:bg-[#1a3440] px-1 font-bold text-[#2b6777] dark:text-[#52ab98]">
                        {assembled.cleanLeg}
                      </span>
                      <span className="text-[#2b6777] dark:text-white font-semibold">. </span>

                      {opticsEnabled ? (
                        opticsFormat === 'block' ? (
                          <div className="my-2 p-2.5 border-2 border-[#d9116e] dark:border-[#ff2e93] bg-[#d9116e]/10 dark:bg-[#ff2e93]/10 space-y-1">
                            <div className="text-[10px] font-black text-[#d9116e] dark:text-[#ff2e93] tracking-wider">
                              [OPTICS &amp; FRAMING LOCK]
                            </div>
                            {assembled.opticsSentences.map((sentence, idx) => (
                              <div key={idx} className="text-[#1b4956] dark:text-[#e4eef2]">
                                <span className="inline-block mr-1.5 px-1 py-0 bg-[#d9116e] dark:bg-[#ff2e93] text-white dark:text-[#081217] text-[9px] font-bold">
                                  {assembled.opticsLabels[idx]}
                                </span>
                                <span>{sentence}</span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <span className="bg-[#d9116e]/15 dark:bg-[#ff2e93]/20 text-[#1b4956] dark:text-[#e4eef2] border border-[#d9116e]/50 dark:border-[#ff2e93]/50 px-1 py-0.5">
                            <span className="text-[9px] font-black text-[#d9116e] dark:text-[#ff2e93] mr-1">
                              [OPTICS]
                            </span>
                            {assembled.opticsText}
                          </span>
                        )
                      ) : (
                        <span className="inline-block px-1.5 py-0.5 mx-1 border border-dashed border-[#6c8491] text-[#6c8491] dark:text-[#6c8a96] text-[10px] font-bold uppercase">
                          OPTICS: OFF
                        </span>
                      )}

                      <span className="text-[#2b6777]/80 dark:text-[#c8d8e4]/80">
                        {' '}
                        {assembled.finisher}{' '}
                      </span>
                      {assembled.cliSuffix.trim() && (
                        <span className="bg-[#2b6777] text-white dark:bg-[#52ab98] dark:text-[#0d1b22] px-1 py-0.5 font-bold">
                          {assembled.cliSuffix.trim()}
                        </span>
                      )}
                    </Box>
                  )}

                  {/* Word/Char counter for X-Ray mode */}
                  {viewHighlightMode && (
                    <div className="flex items-center justify-between text-[10px] font-mono text-[#2b6777]/70 dark:text-[#c8d8e4]/70">
                      <span>COLOR-CODED TOKEN X-RAY</span>
                      <span>
                        {wordCount} WORDS // {finalPromptString.length} CHARS
                      </span>
                    </div>
                  )}

                  {/* MASSIVE COPY BUTTON */}
                  <Box className="pt-1">
                    <Button
                      variant="parchment"
                      size="xl"
                      onClick={() => handleCopyPrompt(finalPromptString, 'PROMPT')}
                      className="w-full py-5 text-lg md:text-xl font-black tracking-tight border-2 border-[#2b6777] dark:border-[#c8d8e4] shadow-[6px_6px_0px_0px_#2b6777] dark:shadow-[6px_6px_0px_0px_#c8d8e4] hover:shadow-[3px_3px_0px_0px_#2b6777] transition-all"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-5 h-5 stroke-[3]" />
                          <span>COPIED</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-5 h-5 stroke-[2.5]" />
                          <span>COPY</span>
                        </>
                      )}
                    </Button>
                  </Box>
                </VStack>
              </Box>

              {/* PERSISTENT LIVE COMPOSITE VIEWFINDER */}
              <Box className="xl:col-span-6 p-4 md:p-5 bg-[#f2f2f2] dark:bg-[#0d1b22] flex flex-col justify-between">
                <OpticsViewfinder
                  values={opticsValues}
                  lang={opticsLang}
                  gfxMode={opticsGfxMode}
                  opticsEnabled={opticsEnabled}
                  opticsFormat={opticsFormat}
                  showThirds={showThirds}
                  lockAllOptics={lockAllOptics}
                  onToggleOptics={handleToggleOptics}
                  onToggleGfxMode={setOpticsGfxMode}
                  onToggleThirds={() => setShowThirds((prev) => !prev)}
                  onChangeFormat={setOpticsFormat}
                  onSelectPreset={handleSelectOpticsPreset}
                  onMutateOptics={handleMutateOptics}
                  onToggleLockAll={handleToggleLockAllOptics}
                  onCopyOpticsOnly={handleCopyOpticsOnly}
                  onJumpToSection={handleJumpToSection}
                  activePresetId={activePresetId}
                />
              </Box>
            </div>

            {/* MUTATION LOG */}
            <Box className="bg-white dark:bg-[#132730]">
              <Box className="px-5 py-3 bg-[#2b6777] dark:bg-[#0d1b22] text-white flex items-center justify-between">
                <HStack space="sm">
                  <History className="w-4 h-4 text-[#52ab98]" />
                  <Text mono size="xs" className="font-bold uppercase tracking-widest">
                    MUTATION LOG // RECENT SPECIMENS ({history.length})
                  </Text>
                </HStack>
                {history.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setHistory((prev) => prev.slice(0, 1))}
                    className="flex items-center gap-1 text-[11px] font-mono text-[#c8d8e4] hover:text-white cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    PURGE LOG
                  </button>
                )}
              </Box>

              <div className="max-h-[240px] overflow-y-auto divide-y divide-[#2b6777] dark:divide-[#52ab98]">
                {history.map((item, idx) => (
                  <div
                    key={item.id}
                    className="p-4 hover:bg-[#c8d8e4]/30 dark:hover:bg-[#1a3440] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1 flex-1 min-w-0">
                      <HStack space="xs" className="flex-wrap">
                        <span className="font-mono text-[10px] font-bold bg-[#52ab98] text-white dark:text-[#0d1b22] border border-[#2b6777] dark:border-[#52ab98] px-1.5 py-0.5">
                          {item.themeCode}
                        </span>
                        <span
                          className={`font-mono text-[9px] font-bold px-1.5 py-0.5 border uppercase ${
                            item.opticsEnabled
                              ? 'border-[#d9116e] text-[#d9116e] dark:border-[#ff2e93] dark:text-[#ff2e93]'
                              : 'border-[#6c8491] text-[#6c8491] dark:text-[#6c8a96]'
                          }`}
                        >
                          {item.opticsEnabled
                            ? `OPTICS:${item.opticsFormat.toUpperCase()}`
                            : 'OPTICS:OFF'}
                        </span>
                        <Text
                          mono
                          size="xs"
                          className="font-bold truncate text-[#2b6777] dark:text-white"
                        >
                          {item.themeName}
                        </Text>
                        <Text
                          mono
                          size="xs"
                          className="text-[#2b6777]/60 dark:text-[#c8d8e4]/60"
                        >
                          {item.timestamp}
                        </Text>
                      </HStack>
                      <Text
                        mono
                        size="xs"
                        className="text-[#2b6777] dark:text-[#c8d8e4] line-clamp-2"
                      >
                        <strong className="uppercase">[Scene]:</strong> {item.object} +{' '}
                        {item.anatomy} ({item.action})
                      </Text>
                    </div>

                    <HStack space="xs" className="shrink-0">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleRestoreHistory(item)}
                        title="Restore POPARTOZ tokens, CLI flags, and OPTICS state"
                      >
                        LOAD
                      </Button>
                      <Button
                        variant="solid"
                        size="sm"
                        onClick={() =>
                          handleCopyPrompt(item.fullPrompt, `LOG #${history.length - idx}`)
                        }
                      >
                        <Copy className="w-3 h-3" />
                        COPY
                      </Button>
                    </HStack>
                  </div>
                ))}
              </div>
            </Box>
          </section>
        </main>
      </Box>
    </div>
  );
}
