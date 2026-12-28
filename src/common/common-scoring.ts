// GENERATED FILE - do not edit.
// Straight copy of aiqa/server/src/common, which is the canonical source.
// Edit the original in the aiqa server repo, then run `npm run sync-types`.

/**
 * Plain-code scoring for contains / not_contains metrics.
 */
import type Metric from './types/Metric.js';
import type { MetricResult } from './types/Experiment.js';
import { asArray } from './utils/miscutils';

/** metric.value as a list, without blanks */
export function getMetricValues(metric: Metric): string[] {
  return asArray(metric.value).map(v => String(v).trim()).filter(Boolean);
}

/** Follow a dot-path into an object, e.g. "analysis.tags". Returns undefined if there is nothing there. */
export function getField(output: any, path?: string): any {
  if (!path) return output;
  return path.split('.').reduce((value, key) => value?.[key], output);
}

/** Lists match on a whole item. Text matches on a substring. Objects match on their JSON. Ignores case. */
function containsValue(actual: any, wanted: string): boolean {
  if (Array.isArray(actual)) {
    return actual.some(item => typeof item === 'object' ? containsValue(item, wanted) : isSameText(item, wanted));
  }
  const text = typeof actual === 'string' ? actual : JSON.stringify(actual) ?? '';
  return text.toLowerCase().includes(wanted.toLowerCase());
}

function isSameText(a: any, b: string): boolean {
  return String(a).trim().toLowerCase() === b.toLowerCase();
}

/**
 * Score a contains / not_contains metric: 1 = pass, 0 = fail (with a message saying why).
 * Throws if there is nothing to check, as a missing output should not pass a "must not contain".
 */
export function scoreContains(metric: Metric, output: any): MetricResult {
  const actual = getField(output, metric.field);
  if (actual === undefined || actual === null) {
    throw new Error(metric.field ? `The output has no field "${metric.field}"` : 'There is no output to check');
  }
  const shouldContain = metric.type === 'contains';
  const failures = getMetricValues(metric).filter(value => containsValue(actual, value) !== shouldContain);
  if (failures.length === 0) return { score: 1 };
  return { score: 0, message: `${shouldContain ? 'Missing' : 'Found'}: ${failures.join(', ')}` };
}
