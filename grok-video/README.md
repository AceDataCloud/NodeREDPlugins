# Grok Video

<img src="https://cdn.acedata.cloud/p1ge98.png" alt="Grok Video" width="64" height="64">

Generate a video from text or a reference image and retrieve the finished clip in your workflow.

## Install and configure

1. Use **Manage palette → Install** to install `@acedatacloud/node-red-grok-video`. For a manual installation, run `npm install @acedatacloud/node-red-grok-video` from your Node-RED user directory, then restart Node-RED.
2. Sign in to [Ace Data Cloud Applications](https://platform.acedata.cloud/console/applications?utm_source=node-red&utm_medium=referral&utm_campaign=evergreen). Copy your application key and enable `/grok/videos` and `/grok/tasks` if you restrict its allowed APIs.
3. Open **Import → Examples → @acedatacloud/node-red-grok-video → generate-and-check**. Select a **Grok Video account** in each node and enter the raw key in its password field.

## Generate and retrieve

Click the example input once to submit a billable video generation. The **Grok Video generate** node accepts an object in `msg.payload` and returns the original task ID. For text-to-video, try the following payload.

```json
{"model":"grok-imagine-video-1.5-fast","prompt":"A kite drifts above a quiet beach at sunrise.","duration":6}
```

For image-to-video, pass an HTTPS reference in `image_url`. See the [Grok Video service](https://platform.acedata.cloud/services/cbfe0ade-0b4e-4c42-83f4-3e2d5b429545?utm_source=node-red&utm_medium=referral&utm_campaign=evergreen) for model options and pricing.

Connect the returned ID to **Grok Video task**. The first output returns a completed task with the first playable URL at `msg.payload.result.video_url` and every delivered URL at `msg.payload.result.video_urls`. The second output returns a pending task. To poll again, pass its `msg.payload.id` to the task node as a string. Each lookup reads the original task. Use a Catch node for errors and check the original request history before retrying an interrupted submission.

[Source](https://github.com/AceDataCloud/NodeREDPlugins/tree/main/grok-video)
