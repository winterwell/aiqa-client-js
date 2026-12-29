// GENERATED FILE - do not edit.
// Straight copy of aiqa/server/src/common, which is the canonical source.
// Edit the original in the aiqa server repo, then run `npm run sync-types`.

/**
 * Read feedback from feedback spans. Used by the server (root span summary) and the webapp (draft examples).
 * See specs/feedback/spec.md
 */
import type Span from './types/Span.js';
import { type Feedback, getSpanId } from './types/Span.js';
import {
  GEN_AI_EVALUATION_NAME,
  GEN_AI_EVALUATION_SCORE_VALUE,
  GEN_AI_EVALUATION_SCORE_LABEL,
  GEN_AI_EVALUATION_EXPLANATION,
} from './constants_otel.js';
import { toNumber } from './utils/miscutils.js';

/** A feedback span is any span with gen_ai.evaluation.name */
export function isFeedbackSpan(span: Span): boolean {
  return Boolean(span.attributes?.[GEN_AI_EVALUATION_NAME]);
}

/** Build the root-span summary from a feedback span, or null if not a feedback span. */
export function getFeedbackFromSpan(span: Span): Feedback | null {
  if (!isFeedbackSpan(span)) return null;
  const attrs = span.attributes;
  const str = (v: unknown) => (v === undefined || v === null || v === '' ? undefined : String(v));
  const feedback: Feedback = {
    name: str(attrs[GEN_AI_EVALUATION_NAME]),
    value: toNumber(attrs[GEN_AI_EVALUATION_SCORE_VALUE]),
    label: str(attrs[GEN_AI_EVALUATION_SCORE_LABEL]),
    explanation: str(attrs[GEN_AI_EVALUATION_EXPLANATION]),
    span: getSpanId(span)!,
    time: span.start,
  };
  // A comment without a score is treated as negative (spec rule)
  if (feedback.value === undefined && feedback.explanation) {
    feedback.value = -1;
  }
  // drop undefined so ES partial updates are clean
  Object.keys(feedback).forEach(k => (feedback as any)[k] === undefined && delete (feedback as any)[k]);
  return feedback;
}
