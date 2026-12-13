const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { once } = require('node:events');
const { createServer } = require('node:http');
const { json } = require('node:stream/consumers');

test('the scheduled fetch and SQS messages propagate the same trace', async (t) => {
  const todo = { id: 42, todo: 'Check traces', completed: false, userId: 3 };
  const messages = [];
  let fetchTrace;
  const server = createServer(async (request, response) => {
    response.setHeader('Content-Type', 'application/json');
    if (request.method === 'GET') {
      fetchTrace = request.headers.traceparent;
      response.end(JSON.stringify([todo]));
      return;
    }
    const message = await json(request);
    messages.push(message);
    response.end(JSON.stringify({
      MessageId: 'local-message',
      MD5OfMessageBody: createHash('md5').update(message.MessageBody).digest('hex')
    }));
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => server.close());

  const endpoint = `http://127.0.0.1:${server.address().port}`;
  Object.assign(process.env, {
    AWS_REGION: 'us-east-1',
    AWS_ACCESS_KEY_ID: 'test',
    AWS_SECRET_ACCESS_KEY: 'test',
    AWS_SESSION_TOKEN: 'test',
    AWS_ENDPOINT_URL_SQS: endpoint,
    TODOS_QUEUE_URL: `${endpoint}/000000000000/todos`,
    OTEL_PROPAGATORS: 'tracecontext',
  });
  delete process.env.AWS_PROFILE;

  // Load the handler first so its instrumentation hooks see Axios and the SDK.
  const { handler } = require('./dist/index.js');
  require('axios').interceptors.request.use(config => {
    config.url = endpoint + new URL(config.url).pathname;
    config.proxy = false;
    return config;
  });

  // Keep the trace unsampled so that the exporter does not log the payload.
  const traceId = '1234567890abcdef1234567890abcdef';
  const result = await handler({
    id: 'event', source: 'aws.events', time: new Date().toISOString(), resources: [],
    traceparent: `00-${traceId}-1234567890abcdef-00`
  }, {
    awsRequestId: 'request',
    invokedFunctionArn: 'arn:aws:lambda:us-east-1:000000000000:function:fetcher'
  });

  assert.equal(result.statusCode, 200);
  assert.equal(messages.length, 1);
  assert.deepEqual(JSON.parse(messages[0].MessageBody), todo);
  assert.equal(messages[0].MessageAttributes.todo_id.StringValue, '42');
  assert.equal(fetchTrace?.split('-')[1], traceId);
  assert.equal(messages[0].MessageAttributes.traceparent?.StringValue.split('-')[1], traceId);
});
