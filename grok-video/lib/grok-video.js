'use strict';

const succeeded = new Set(['succeeded', 'completed', 'complete', 'success']);
const failed = new Set(['failed', 'failure', 'error', 'cancelled', 'canceled']);

function inputHandler(RED, node, config, handle) {
  RED.nodes.createNode(node, config);
  node.on('input', async (msg, send, done) => {
    try {
      const token = RED.nodes.getNode(config.account)?.credentials?.token?.trim();
      if (!token) throw new Error('Configure an application token with access to Grok Video.');
      await handle(msg, send, token);
      done();
    } catch (error) {
      done(error);
    }
  });
}

async function post(path, body, token) {
  const response = await fetch('https://api.acedata.cloud/grok/' + path, {
    method: 'POST',
    redirect: 'error',
    signal: AbortSignal.timeout(30000),
    headers: {
      Authorization: 'Bearer ' + token,
      Accept: 'application/json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });
  if (!response.ok) throw new Error('Grok Video returned HTTP ' + response.status + '.');
  try {
    return await response.json();
  } catch {
    throw new Error('Grok Video did not return valid JSON.');
  }
}

function isText(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function parseUrl(value) {
  if (!isText(value) || !URL.canParse(value)) return null;
  const url = new URL(value);
  return url.username || url.password ? null : url;
}

function isHttps(value) {
  return parseUrl(value)?.protocol === 'https:';
}

function generationRequest(payload) {
  if (Object.prototype.toString.call(payload) !== '[object Object]') {
    throw new Error('Set msg.payload to a Grok Video request object.');
  }
  if (!isText(payload.prompt) && !isHttps(payload.image_url)) {
    throw new Error('Provide a text prompt or an HTTPS image_url.');
  }
  return { ...payload, async: true };
}

const pending = new Set(['pending', 'queued', 'processing', 'running', 'submitted', 'in_progress']);

function taskResult(record, id) {
  const response = record?.response;
  if (record?.id !== id || (record.task_id != null && record.task_id !== id) ||
      (response?.task_id != null && response.task_id !== id)) {
    throw new Error('No Grok Video task matched the requested ID.');
  }
  const states = [record.state, record.status, response?.state, response?.status]
    .filter(isText).map(value => value.toLowerCase());
  if (record.error || response?.error || states.some(state => failed.has(state))) {
    throw new Error('The Grok Video task failed. Check the original task in application history.');
  }
  const stillRunning = states.some(state => pending.has(state));
  if (!stillRunning && (response?.success === false || record.success === false)) {
    throw new Error('The Grok Video task failed. Check the original task in application history.');
  }
  const data = Array.isArray(response?.data) ? response.data : [response?.data];
  const urls = [...new Set([response?.video_url, ...data.map(item => item?.video_url)].filter(isHttps))];
  const terminal = states.some(state => succeeded.has(state)) ||
    (Number.isFinite(record.finished_at) && record.finished_at > 0) ||
    (!('finished_at' in record) && response?.success === true && urls.length > 0);
  if (stillRunning || record.finished_at === null || !terminal) return { id, state: 'pending', result: null };
  if (!urls.length) throw new Error('The completed Grok Video task contains no playable HTTPS video.');
  return { id, state: 'succeeded', result: { video_url: urls[0], video_urls: urls } };
}

module.exports = { inputHandler, post, generationRequest, taskResult };
