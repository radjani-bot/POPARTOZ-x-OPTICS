import type {
  FinisherMode,
  OpticsFormat,
  OpticsValues,
  ThemeArchive,
} from '../types/studio';
import {
  ACTION_OPTIONS,
  ELECTRO_FINISHER_SUFFIX,
  LEGWEAR_OPTIONS,
  MASTER_STYLE_PREFIX,
  POP_FINISHER_SUFFIX,
} from '../data/popartozData';
import { buildOpticsPrompt } from './opticsPrompt';

export interface AssembleMasterPromptParams {
  theme: ThemeArchive;
  object: string;
  anatomy: string;
  action: string;
  legwear: string;
  finisherMode: FinisherMode;
  cliParams: string;
  opticsEnabled: boolean;
  opticsFormat: OpticsFormat;
  opticsValues: OpticsValues;
}

export interface AssembledMasterPrompt {
  fullPrompt: string;
  sceneSentence: string;
  opticsText: string;
  opticsSentences: string[];
  opticsLabels: string[];
  finisher: string;
  cliSuffix: string;
  cleanObj: string;
  cleanAnat: string;
  cleanAct: string;
  cleanLeg: string;
}

export function resolveFinisherSuffix(
  theme: ThemeArchive,
  finisherMode: FinisherMode
): string {
  if (finisherMode === 'ELECTRO') return ELECTRO_FINISHER_SUFFIX;
  if (finisherMode === 'POP') return POP_FINISHER_SUFFIX;
  return theme.pattern === 'electro'
    ? ELECTRO_FINISHER_SUFFIX
    : POP_FINISHER_SUFFIX;
}

export function assembleMasterPrompt(
  params: AssembleMasterPromptParams
): AssembledMasterPrompt {
  const {
    theme,
    object,
    anatomy,
    action,
    legwear,
    finisherMode,
    cliParams,
    opticsEnabled,
    opticsFormat,
    opticsValues,
  } = params;

  const cleanObj = (object || theme.objects[0]).trim().replace(/\.$/, '');
  const cleanAnat = (anatomy || theme.anatomy[0]).trim().replace(/\.$/, '');
  const cleanAct = (action || ACTION_OPTIONS[0]).trim().replace(/\.$/, '');
  const cleanLeg = (legwear || LEGWEAR_OPTIONS[0]).trim().replace(/\.$/, '');

  const sceneSentence = `${cleanObj} serves as a torso/body, with ${cleanAnat} merging into it ${cleanAct}, ${cleanLeg}.`;
  const finisher = resolveFinisherSuffix(theme, finisherMode);

  const normalizedFlags = cliParams
    .replace(/[\r\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const cliSuffix = normalizedFlags ? ` ${normalizedFlags}` : '';

  const opticsResult = buildOpticsPrompt(opticsValues, opticsFormat);
  const opticsText = opticsResult.plainText;

  let fullPrompt: string;
  if (!opticsEnabled) {
    fullPrompt = `${MASTER_STYLE_PREFIX}${sceneSentence} ${finisher}${cliSuffix}`;
  } else if (opticsFormat === 'block') {
    fullPrompt = `${MASTER_STYLE_PREFIX}${sceneSentence}\n${opticsText}\n${finisher}${cliSuffix}`;
  } else {
    fullPrompt = `${MASTER_STYLE_PREFIX}${sceneSentence} ${opticsText} ${finisher}${cliSuffix}`;
  }

  return {
    fullPrompt,
    sceneSentence,
    opticsText,
    opticsSentences: opticsResult.sentences,
    opticsLabels: opticsResult.labels,
    finisher,
    cliSuffix,
    cleanObj,
    cleanAnat,
    cleanAct,
    cleanLeg,
  };
}
