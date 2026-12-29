/** Token usage is recorded once per LLM call. The server adds up usage over the span tree. */
process.env.AIQA_API_KEY = 'test-key';
process.env.AIQA_SERVER_URL = 'http://127.0.0.1:9';

import tap from 'tap';
import { withTracing, getActiveSpan, setTokenUsage, startSpan } from '../dist/index.js';

const INPUT = 'gen_ai.usage.input_tokens';
const OUTPUT = 'gen_ai.usage.output_tokens';

/** Trace `fn`, and keep its span so the test can read the attributes. */
function traced(name: string, spans: Record<string, any>, fn: () => any) {
	return withTracing(async () => {
		spans[name] = getActiveSpan();
		return fn();
	}, { name });
}

const response = () => ({ usage: { input_tokens: 100, output_tokens: 10, cache_read_input_tokens: 900 } });

tap.test('input tokens include Anthropic cache reads', async t => {
	const spans: Record<string, any> = {};
	await traced('llm', spans, response)();
	t.equal(spans.llm.attributes[INPUT], 1000);
	t.equal(spans.llm.attributes['gen_ai.usage.total_tokens'], 1010);
	t.equal(spans.llm.attributes['gen_ai.usage.cache_read.input_tokens'], 900);
});

tap.test('OpenAI prompt_tokens already include cache reads', async t => {
	const spans: Record<string, any> = {};
	await traced('llm', spans, () => ({ usage: { prompt_tokens: 1000, completion_tokens: 10, cache_read_input_tokens: 900 } }))();
	t.equal(spans.llm.attributes[INPUT], 1000);
});

tap.test('an outer span does not repeat the usage of a nested one', async t => {
	const spans: Record<string, any> = {};
	const llm = traced('llm', spans, response);
	const middle = traced('middle', spans, () => llm());
	// Return the response as text, as a copied response should be recognised too
	await traced('outer', spans, async () => JSON.stringify(await middle()))();
	t.equal(spans.llm.attributes[INPUT], 1000);
	t.notOk(INPUT in spans.middle.attributes);
	t.notOk(INPUT in spans.outer.attributes);
	t.notOk(OUTPUT in spans.outer.attributes);
});

tap.test('usage set by hand on a nested span is not repeated', async t => {
	const spans: Record<string, any> = {};
	await traced('outer', spans, () => {
		const child = startSpan('llm');
		setTokenUsage(100, 10, 110, child);
		child.end();
		return response();
	})();
	t.notOk(INPUT in spans.outer.attributes);
});

tap.test('separate calls are all recorded, even with equal usage', async t => {
	const spans: Record<string, any> = {};
	const a = traced('a', spans, response);
	const b = traced('b', spans, response);
	await traced('outer', spans, async () => {
		await a();
		await b();
		return { usage: { input_tokens: 5, output_tokens: 1 } };
	})();
	t.equal(spans.a.attributes[INPUT], 1000);
	t.equal(spans.b.attributes[INPUT], 1000);
	t.equal(spans.outer.attributes[INPUT], 5, 'the outer span has its own usage');
});

tap.teardown(() => process.exit());
