'use strict';

const { after, afterEach, before, test } = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const helper = require('node-red-node-test-helper');
const { generationRequest, taskResult } = require('../grok-video/lib/grok-video');
const account = require('../grok-video/nodes/grok-video-account');
const generate = require('../grok-video/nodes/grok-video-generate');
const task = require('../grok-video/nodes/grok-video-task');

helper.init(require.resolve('node-red'));
before(() => helper.startServer());
after(() => helper.stopServer());
afterEach(() => helper.unload());

test('submits once, polls the original ID and routes only delivered Grok video URLs', async t => {
  await helper.load([account, generate, task], [
    { id: 'tab', type: 'tab' },
    { id: 'account', type: 'acedatacloud-grok-video-account' },
    { id: 'generate', z: 'tab', type: 'acedatacloud-grok-video-generate', account: 'account', wires: [['task']] },
    { id: 'task', z: 'tab', type: 'acedatacloud-grok-video-task', account: 'account', wires: [['output'], ['pending']] },
    { id: 'pending', z: 'tab', type: 'helper' }, { id: 'output', z: 'tab', type: 'helper' }
  ], { account: { token: 'test-key' } });
  const clip = 'https://example.org/clip.mp4';
  const responses = [
    { task_id: 'original' },
    { id: 'original', finished_at: null, response: { task_id: 'original', success: true, data: [{ video_url: clip }] } },
    { id: 'original', finished_at: 123, response: { task_id: 'original', success: true, data: [{ video_url: clip }] } }
  ];
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json(responses.shift()));
  const pending = once(helper.getNode('pending'), 'input', { signal: AbortSignal.timeout(3000) });
  helper.getNode('generate').receive({ payload: { prompt: 'An open field.', async: false } });
  const [waiting] = await pending;
  assert.equal(waiting.payload.state, 'pending');
  const finished = once(helper.getNode('output'), 'input', { signal: AbortSignal.timeout(3000) });
  helper.getNode('task').receive({ payload: waiting.payload.id });
  assert.deepEqual((await finished)[0].payload, { id: 'original', state: 'succeeded', result: { video_url: clip, video_urls: [clip] } });
  assert.deepEqual(fetch.mock.calls.map(({ arguments: [url, opts] }) => [url, JSON.parse(opts.body)]), [
    ['https://api.acedata.cloud/grok/videos', { prompt: 'An open field.', async: true }],
    ['https://api.acedata.cloud/grok/tasks', { action: 'retrieve', id: 'original' }],
    ['https://api.acedata.cloud/grok/tasks', { action: 'retrieve', id: 'original' }]
  ]);
});

test('handles image inputs, conflicting IDs, failed tasks and completed tasks without video', () => {
  assert.deepEqual(generationRequest({ image_url: 'https://example.org/frame.png' }), { image_url: 'https://example.org/frame.png', async: true });
  assert.throws(() => generationRequest({}), /prompt/);
  assert.throws(() => taskResult({ id: 'id', response: { task_id: 'other' } }, 'id'), /matched/);
  assert.throws(() => taskResult({ id: 'id', status: 'failed' }, 'id'), /failed/);
  assert.throws(() => taskResult({ id: 'id', status: 'completed', response: { data: [{ image_url: 'https://example.org/frame.png' }] } }, 'id'), /no playable/);
});
