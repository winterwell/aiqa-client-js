/**
 * submitFeedback must reach the trace it is about, using the attributes the server reads.
 */

import * as http from 'http';
import tap from 'tap';
import { initTracing, submitFeedback } from '../dist/index.js';
import { spansFromOtlpBody } from './fixtures/otlp';

const TRACE_ID = 'a'.repeat(32);

tap.test('submitFeedback → a gen_ai.evaluation span on the given trace', async t => {
	const collected: any[] = [];
	const server = http.createServer((req, res) => {
		let body = '';
		req.on('data', chunk => { body += chunk; });
		req.on('end', () => {
			collected.push(...spansFromOtlpBody(JSON.parse(body)));
			res.writeHead(200, { 'Content-Type': 'application/json' });
			res.end('{}');
		});
	});
	await new Promise<void>(resolve => server.listen(0, resolve));
	t.teardown(() => new Promise<void>(resolve => { server.close(() => resolve()); }));
	initTracing({ apiKey: 'key', serverUrl: `http://127.0.0.1:${(server.address() as any).port}`, flushIntervalSeconds: 0 });

	await submitFeedback(TRACE_ID, { thumbsUp: false, comment: 'Wrong' });
	await submitFeedback(TRACE_ID, {});

	const [negative, neutral] = collected;
	t.equal(negative.trace_id, TRACE_ID);
	t.match(negative.attributes, {
		'gen_ai.evaluation.name': 'user_feedback',
		'gen_ai.evaluation.score.value': -1,
		'gen_ai.evaluation.score.label': 'negative',
		'gen_ai.evaluation.explanation': 'Wrong',
	});
	t.equal(neutral.attributes['gen_ai.evaluation.score.value'], 0);
	t.notOk('gen_ai.evaluation.explanation' in neutral.attributes);
	t.end();
});
