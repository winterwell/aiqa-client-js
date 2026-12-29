// GENERATED FILE - do not edit.
// Straight copy of aiqa/server/src/common, which is the canonical source.
// Edit the original in the aiqa server repo, then run `npm run sync-types`.

/**
 * Combine a dataset's metrics with the values set on an example.
 * An example metric with the same id as a dataset metric extends it, so the example only stores the id and what it sets.
 */
import Metric, { isExampleSpecificMetric } from './types/Metric.js';
import type Dataset from './types/Dataset.js';
import type Example from './types/Example.js';
import { getMetricValues } from './common-scoring';
import { asArray, isDeepEqual } from './utils/miscutils';

/** Scores are keyed by metric id (or name if there is no id) */
export function getMetricKey(metric: Metric): string {
  return metric.id || metric.name;
}

function isBlank(value: any): boolean {
  return value === undefined || value === null || (typeof value === 'string' && !value.trim())
    || (typeof value === 'object' && Object.keys(value).length === 0);
}

/** Example settings win, except where they are blank. */
export function mergeMetric(datasetMetric: Metric | undefined, exampleMetric: Metric): Metric {
  const overrides = Object.fromEntries(Object.entries(exampleMetric).filter(([, value]) => !isBlank(value))) as Metric;
  const merged = { ...datasetMetric, ...overrides };
  if (datasetMetric?.parameters && exampleMetric.parameters) {
    merged.parameters = { ...datasetMetric.parameters, ...exampleMetric.parameters };
  }
  return merged;
}

/** The dataset's metrics with the example's values filled in, plus any metrics which only the example has. */
export function mergeExampleMetrics(datasetMetrics: Metric[] | undefined, exampleMetrics: Metric[] | undefined): Metric[] {
  const metrics = new Map<string, Metric>();
  for (const metric of asArray(datasetMetrics) as Metric[]) {
    metrics.set(getMetricKey(metric), metric);
  }
  for (const metric of asArray(exampleMetrics) as Metric[]) {
    metrics.set(getMetricKey(metric), mergeMetric(metrics.get(getMetricKey(metric)), metric));
  }
  return [...metrics.values()];
}

/**
 * The opposite of merging: what an example should store for an edited metric - the id, plus what differs from the dataset's metric.
 * Returns null if nothing differs.
 */
export function getMetricOverrides(metric: Metric, datasetMetric?: Metric): Metric | null {
  const overrides = Object.entries(metric)
    .filter(([key, value]) => key !== 'id' && !isBlank(value) && !isDeepEqual(value, datasetMetric?.[key as keyof Metric]));
  if (overrides.length === 0) return null;
  return { id: metric.id, ...Object.fromEntries(overrides) } as Metric;
}

/** False if the metric has nothing to check for this example, so should be skipped (no score and no error). */
function isSetForExample(metric: Metric, example: Example): boolean {
  switch (metric.type) {
    case 'system':
      return false; // always tracked, from the trace's stats
    case 'contains':
    case 'not_contains':
      return getMetricValues(metric).length > 0;
    case 'llm': {
      if (!isBlank(example.outputs?.good) || !isBlank(example.outputs?.bad)) return true;
      // No target outputs. LLM calls cost money, so an example-specific judge only runs if the example itself has criteria.
      const source = isExampleSpecificMetric(metric)
        ? (asArray(example.metrics) as Metric[]).find(m => getMetricKey(m) === getMetricKey(metric))
        : metric;
      return [source?.prompt, source?.parameters?.prompt, source?.promptCriteria].some(value => !isBlank(value));
    }
    case 'javascript':
      return !metric.specific || !isBlank(metric.code || metric.parameters?.code || metric.parameters?.script);
    default:
      return true;
  }
}

/** The metrics to score for this example. */
export function getMetricsForExample(dataset: Dataset, example: Example): Metric[] {
  return mergeExampleMetrics(dataset.metrics, example.metrics).filter(metric => isSetForExample(metric, example));
}
