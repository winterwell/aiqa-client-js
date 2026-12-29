// GENERATED FILE - do not edit.
// Straight copy of aiqa/server/src/common, which is the canonical source.
// Edit the original in the aiqa server repo, then run `npm run sync-types`.

/**
 * OpenTelemetry semantic convention constants for GenAI attributes.
 * These follow the OpenTelemetry GenAI semantic conventions:
 * https://opentelemetry.io/docs/specs/semconv/gen-ai/gen-ai-spans/
 */

// Token usage attributes
export const GEN_AI_USAGE_TOTAL_TOKENS = 'gen_ai.usage.total_tokens';
export const GEN_AI_USAGE_INPUT_TOKENS = 'gen_ai.usage.input_tokens';
export const GEN_AI_USAGE_OUTPUT_TOKENS = 'gen_ai.usage.output_tokens';
export const GEN_AI_USAGE_CACHE_CREATION_INPUT_TOKENS = 'gen_ai.usage.cache_creation.input_tokens';
/** When set to '1h', cache creation is costed at cache_write_1h_Mtkn; otherwise 5m (default). */
export const GEN_AI_USAGE_CACHE_WRITE_TTL = 'gen_ai.usage.cache_write.ttl';
export const GEN_AI_USAGE_CACHE_READ_INPUT_TOKENS = 'gen_ai.usage.cache_read.input_tokens';

// Cost attributes (non-standard)
export const GEN_AI_COST_USD = 'gen_ai.cost.usd';
export const GEN_AI_COST_CALCULATOR = 'gen_ai.costcalculator';

// Server-side generation timing (seconds)
export const GEN_AI_SERVER_TIME_TO_FIRST_OUTPUT_TOKEN = 'gen_ai.server.time_to_first_output_token';

// Provider and model attributes
export const GEN_AI_PROVIDER_NAME = 'gen_ai.provider.name';
export const GEN_AI_REQUEST_MODEL = 'gen_ai.request.model';
export const GEN_AI_REQUEST_MODE = 'gen_ai.request.mode';

// Tool
export const GEN_AI_TOOL_NAME = 'gen_ai.tool.name';
export const GEN_AI_TOOL_CALL_ID = 'gen_ai.tool.call.id';

// AIQA-specific attributes
/**
 * The experiment ID for the trace of an experiment running an Example.
 * This is set by the experiment runner.
 */
export const AIQA_EXPERIMENT_ID = 'aiqa.experiment';

/**
 * The example ID for the example being run by the experiment.
 * This is set by the experiment runner.
 */
export const AIQA_EXAMPLE_ID = 'aiqa.example';

// Evaluation / feedback attributes. Used on feedback spans (see specs/feedback/spec.md).
// https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-events.md
/** Required on feedback spans - marks the span as feedback. e.g. "user_feedback" */
export const GEN_AI_EVALUATION_NAME = 'gen_ai.evaluation.name';
/** number e.g. 1 (thumbs-up), -1 (thumbs-down), 0 (neutral) */
export const GEN_AI_EVALUATION_SCORE_VALUE = 'gen_ai.evaluation.score.value';
/** low-cardinality string e.g. positive, negative, neutral */
export const GEN_AI_EVALUATION_SCORE_LABEL = 'gen_ai.evaluation.score.label';
/** free-text comment */
export const GEN_AI_EVALUATION_EXPLANATION = 'gen_ai.evaluation.explanation';
// Optional correction on a feedback span: what the output should have been, as values for contains / not_contains metrics.
/** Dot-path of the output field which the correction is about, e.g. "tags". Blank = the whole output. */
export const AIQA_FEEDBACK_FIELD = 'aiqa.feedback.field';
/** string[] - values the output should contain */
export const AIQA_FEEDBACK_CONTAINS = 'aiqa.feedback.contains';
/** string[] - values the output should not contain */
export const AIQA_FEEDBACK_NOT_CONTAINS = 'aiqa.feedback.not_contains';
/** Parent span ID meaning "unknown" - e.g. for feedback spans when the root span ID is not known.
 * OTel needs a valid (non-zero) parent ID to keep the trace ID. */
export const UNKNOWN_PARENT_SPAN_ID = 'ffffffffffffffff';
export const GEN_AI_OPERATION_NAME = 'gen_ai.operation.name';
