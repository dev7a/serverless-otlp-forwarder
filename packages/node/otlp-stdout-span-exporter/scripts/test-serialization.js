// Run against the built package on the oldest supported Node.js runtime.
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { gunzipSync } = require('node:zlib');
const { BasicTracerProvider, SimpleSpanProcessor } = require('@opentelemetry/sdk-trace-base');
const { OTLPStdoutSpanExporter } = require('@dev7a/otlp-stdout-span-exporter');

test('a real SDK span reaches stdout as gzip-compressed OTLP protobuf', async (t) => {
  process.env.OTLP_STDOUT_SPAN_EXPORTER_OUTPUT_TYPE = 'stdout';
  const provider = new BasicTracerProvider({
    spanProcessors: [new SimpleSpanProcessor(new OTLPStdoutSpanExporter())],
  });
  const span = provider.getTracer('smoke-test').startSpan('test-serialization');
  const write = t.mock.method(process.stdout, 'write', (_line, callback) => {
    callback(null);
    return true;
  });
  span.end();
  await provider.shutdown();
  write.mock.restore();

  assert.equal(write.mock.callCount(), 1);
  const envelope = JSON.parse(write.mock.calls[0].arguments[0]);
  assert.equal(envelope['content-type'], 'application/x-protobuf');
  assert.equal(envelope['content-encoding'], 'gzip');
  const payload = gunzipSync(Buffer.from(envelope.payload, 'base64'));
  assert.ok(payload.includes(Buffer.from(span.spanContext().traceId, 'hex')));
  assert.ok(payload.includes('test-serialization'));
});
