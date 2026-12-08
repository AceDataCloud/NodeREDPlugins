'use strict';

const { inputHandler, post, taskResult } = require('../lib/grok-video');

module.exports = function register(RED) {
  function Task(config) {
    inputHandler(RED, this, config, async (msg, send, token) => {
      const id = typeof msg.payload === 'string' ? msg.payload.trim() : '';
      if (!id) throw new Error('Set msg.payload to an existing Grok Video task ID.');
      if (msg.aceService && msg.aceService !== 'grok-video') throw new Error('Select a task created by Grok Video.');
      msg.payload = taskResult(await post('tasks', { action: 'retrieve', id }, token), id);
      msg.aceService = 'grok-video';
      send(msg.payload.state === 'succeeded' ? [msg, null] : [null, msg]);
    });
  }
  RED.nodes.registerType('acedatacloud-grok-video-task', Task);
};
