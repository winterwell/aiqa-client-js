// GENERATED FILE - do not edit.
// Straight copy of aiqa/server/src/common, which is the canonical source.
// Edit the original in the aiqa server repo, then run `npm run sync-types`.

import Metric from './types/Metric.js';
import { SpanStats } from './types/Span.js';



export const COST_METRIC_ID = 'cost';
export const TOTAL_TOKENS_METRIC_ID = 'totalTokens';
export const DURATION_METRIC_ID = 'duration';
export const TIME_TO_FIRST_TOKEN_METRIC_ID = 'timeToFirstOutputToken';
export const ERRORS_METRIC_ID = 'errors';
export const SPECIFIC_METRIC_ID = 'specific';
/** Number of spances in the trace (minus 1 for the root span - which is typically RunExample and we dont want to count it) */
export const SPAN_COUNT_METRIC_ID = 'descendants';
/**
 * Default system metrics that are always available for datasets.
 * These are built-in metrics that AIQA handles automatically.
 */
export const DEFAULT_SYSTEM_METRICS: Metric[] = [
//   {
//     name: 'usage_count',
//     description: 'Number of times this example was used',
//     unit: 'count',
//     type: 'system',
//   },
  {
    /** matches SpanStats.duration */
    id: DURATION_METRIC_ID,
    name: 'Duration',
    description: 'Total duration of the trace',
    unit: 'ms',
    type: 'system',
  },
  {
    /** matches SpanStats.totalTokens */
    id: TOTAL_TOKENS_METRIC_ID,
    name: 'Token Count',
    description: 'Total number of tokens used',
    unit: 'tokens',
    type: 'system',
  },
  {
    /** matches SpanStats.cost */
    id: COST_METRIC_ID,
    name: 'Token Cost',
    description: 'Total cost of tokens used',
    unit: 'USD',
    type: 'system',
  },
  // {
  //   /** matches SpanStats.timeToFirstOutputToken */
  //   id: TIME_TO_FIRST_TOKEN_METRIC_ID,
  //   name: 'Time to First Token',
  //   description: 'Time to first output token seen by the user',
  //   unit: 's',
  //   type: 'system',
  // },
  {
    id: SPAN_COUNT_METRIC_ID,
    name: 'Spans',
    description: 'Number of spans in the trace',
    unit: 'spans',
    type: 'system',
  }
];

/** LLM-as-judge, using the example's good / bad outputs and criteria. */
export const SPECIFIC_METRIC: Metric = {
  id: SPECIFIC_METRIC_ID,
  name: 'LLM as Judge',
  description: "Does the output match the example's good output, avoid its bad output, and meet its criteria?",
  unit: 'fraction',
  type: 'llm',
  specific: true,
};

/**
 * The metrics a dataset starts with, until the user edits them (see transformDataset in the server's db_sql.ts).
 * Each is specific: the example sets the value, and examples which leave it blank skip it.
 */
export const DEFAULT_DATASET_METRICS: Metric[] = [
  {
    id: 'must_contain',
    name: 'Must contain',
    description: 'The output must contain this',
    unit: 'fraction',
    type: 'contains',
    specific: true,
  },
  {
    id: 'must_not_contain',
    name: 'Must not contain',
    description: 'The output must not contain this',
    unit: 'fraction',
    type: 'not_contains',
    specific: true,
  },
  SPECIFIC_METRIC,
];
