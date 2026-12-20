export type MediumPatternType =
  | 'halftone'
  | 'silkscreen'
  | 'stencil'
  | 'electro'
  | 'mosaic'
  | 'editorial'
  | 'collage'
  | 'chrome'
  | 'polkadot'
  | 'terrazzo';

export interface ThemeArchive {
  id: string;
  index: number;
  name: string;
  code: string;
  medium: string;
  pattern: MediumPatternType;
  objects: string[];
  anatomy: string[];
}

export type FinisherMode = 'AUTO' | 'POP' | 'ELECTRO';

export type OpticsLang = 'ru' | 'en';
export type OpticsGfxMode = 'wireframe' | 'flat';
export type OpticsFormat = 'inline' | 'block';

export type OpticsSectionId =
  | 'angle'
  | 'lens'
  | 'position'
  | 'shot'
  | 'anchor'
  | 'foreshortening'
  | 'lines'
  | 'vp'
  | 'horizon'
  | 'fx';

export type AnchorSideId = 'left' | 'right' | 'bottom' | 'both';

export interface LocalizedText {
  ru: string;
  en: string;
}

export interface AnchorSideOption {
  id: AnchorSideId;
  label: LocalizedText;
  prompt: string;
}

export interface OpticsOption {
  id: string;
  badge: string;
  hud: string;
  label: LocalizedText;
  sub: LocalizedText;
  prompt: string;
  svg: (flat: boolean) => string;
}

export interface OpticsSection {
  id: OpticsSectionId;
  num: string;
  title: LocalizedText;
  short: LocalizedText;
  hasSubSelector?: 'anchorSide';
  options: OpticsOption[];
}

export interface OpticsValues {
  angle: string;
  lens: string;
  position: string;
  shot: string;
  anchor: string;
  anchorSide: AnchorSideId;
  foreshortening: string;
  lines: string;
  vp: string;
  horizon: string;
  fx: string;
}

export type OpticsLocks = Partial<Record<OpticsSectionId, boolean>>;

export interface OpticsPreset {
  id: string;
  name: string;
  values: OpticsValues;
}

export interface MutationHistoryItem {
  id: string;
  timestamp: string;
  themeName: string;
  themeCode: string;
  object: string;
  anatomy: string;
  action: string;
  legwear: string;
  cliParams: string;
  opticsEnabled: boolean;
  opticsFormat: OpticsFormat;
  opticsValues: OpticsValues;
  fullPrompt: string;
}
