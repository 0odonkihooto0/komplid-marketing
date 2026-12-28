import type { Signer, Tone } from './types';

/** Шаги блока «Акт не уйдёт на подпись неготовым» */
export const ACT_STEP = { draft: 0, refused: 1, fixed: 2, signed: 3 } as const;

/** Оттенок пометки в строке подписи: кроме общих — «печать» и «без пометки» */
export type LineTone = Tone | 'sign' | 'none';

/**
 * Что написано справа в строке подписи на шаге. Помеха (нет приказа о назначении)
 * держит акт до исправления: в приложении согласование АОСР не запускается, пока
 * у представителя стороны нет номера и даты приказа (roles-reality.md).
 */
export function lineState(signer: Signer, step: number, waiting: string): [LineTone, string] {
  if (signer.skip) return ['none', signer.skip];
  if (step === ACT_STEP.signed) return ['sign', `подписано ${signer.signed ?? ''}`.trim()];
  if (!signer.gap) return ['', waiting];
  return step === ACT_STEP.fixed ? ['ok', signer.fix ?? ''] : ['bad', signer.gap];
}
