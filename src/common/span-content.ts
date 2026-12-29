// GENERATED FILE - do not edit.
// Straight copy of aiqa/server/src/common, which is the canonical source.
// Edit the original in the aiqa server repo, then run `npm run sync-types`.

/**
 * The input and output of a span or example, wherever the client put them.
 * Shared, so what the webapp shows is what the LLM judge is given.
 */
import type Example from './types/Example.js';

type Attributes = Record<string, any> | undefined;

function maybeParseJson(value: unknown): any {
  if (typeof value !== 'string') return value;
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
}

/** Hack function. Add gen_ai messages to a value which is unset, or is an object without messages. Text and lists are left as they are. */
function withMessages(value: any, genaiMessages: unknown): any {
  const canAdd = value === undefined || value === null || (typeof value === 'object' && !Array.isArray(value));
  if (!genaiMessages || !canAdd || value?.messages) return value;
  return { ...value, messages: maybeParseJson(genaiMessages) };
}

/** attributes.input, plus any gen_ai.input.messages */
export function getSpanInput(attributes: Attributes): any {
  return withMessages(attributes?.input, attributes?.['gen_ai.input.messages']);
}

/** attributes.output, plus any gen_ai.output.messages */
export function getSpanOutput(attributes: Attributes): any {
  return withMessages(attributes?.output, attributes?.['gen_ai.output.messages']);
}

/** The input an example runs with: example.input, else the first span's input (as in the client libraries' experiment runners). */
export function getExampleInput(example: Example | null | undefined): any {
  return example?.input ?? getSpanInput(example?.spans?.[0]?.attributes);
}
