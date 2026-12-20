import type {
  AnchorSideId,
  AnchorSideOption,
  OpticsFormat,
  OpticsLocks,
  OpticsOption,
  OpticsSectionId,
  OpticsValues,
} from '../types/studio';
import { ANCHOR_SIDES, OPTICS_SECTIONS } from '../data/opticsData';

const BLOCK_LABELS = ['CAM', 'SHOT', 'FG', 'PERSP', 'HORIZ', 'FX'];

export function getOpticsOption(
  sectionId: OpticsSectionId,
  optionId: string
): OpticsOption {
  const sec = OPTICS_SECTIONS.find((s) => s.id === sectionId);
  if (!sec) {
    throw new Error(`Unknown OPTICS section: ${sectionId}`);
  }
  return sec.options.find((o) => o.id === optionId) ?? sec.options[0];
}

export function getAnchorSide(sideId: AnchorSideId): AnchorSideOption {
  return ANCHOR_SIDES.find((s) => s.id === sideId) ?? ANCHOR_SIDES[0];
}

export function buildOpticsPrompt(
  values: OpticsValues,
  format: OpticsFormat
): { plainText: string; sentences: string[]; labels: string[] } {
  const angle = getOpticsOption('angle', values.angle).prompt;
  const lens = getOpticsOption('lens', values.lens).prompt;
  const pos = getOpticsOption('position', values.position).prompt;
  const shot = getOpticsOption('shot', values.shot).prompt;
  const anchorOpt = getOpticsOption('anchor', values.anchor);
  const sideOpt = getAnchorSide(values.anchorSide);
  const fore = getOpticsOption('foreshortening', values.foreshortening).prompt;
  const linesOpt = getOpticsOption('lines', values.lines);
  const vp = getOpticsOption('vp', values.vp).prompt;
  const horizon = getOpticsOption('horizon', values.horizon).prompt;
  const fx = getOpticsOption('fx', values.fx).prompt;

  const sentences = [
    `${angle}, ${lens}, ${pos}.`,
    `${shot}.`,
    anchorOpt.prompt
      ? `${anchorOpt.prompt} ${sideOpt.prompt}, creating ${fore}.`
      : `Clean unobstructed foreground with ${fore}.`,
    linesOpt.prompt
      ? `${linesOpt.prompt} race toward a vanishing point ${vp}.`
      : `Perspective converges toward a vanishing point ${vp}.`,
    `${horizon}.`,
    `${fx}.`,
  ];

  const plainText =
    format === 'block'
      ? `[OPTICS & FRAMING LOCK]\n` + sentences.join('\n')
      : sentences.join(' ');

  return {
    plainText,
    sentences,
    labels: [...BLOCK_LABELS],
  };
}

export function mutateOpticsValues(
  current: OpticsValues,
  locks: OpticsLocks,
  overrideLocks = false
): OpticsValues {
  const next: OpticsValues = { ...current };

  OPTICS_SECTIONS.forEach((sec) => {
    if (overrideLocks || !locks[sec.id]) {
      const randomOpt =
        sec.options[Math.floor(Math.random() * sec.options.length)];
      next[sec.id] = randomOpt.id;
    }
  });

  if (overrideLocks || !locks.anchor) {
    next.anchorSide =
      ANCHOR_SIDES[Math.floor(Math.random() * ANCHOR_SIDES.length)].id;
  }

  return next;
}
