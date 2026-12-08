# Ace Data Cloud Node-RED plugins

Install the services you need from **Manage palette → Install** in Node-RED. Search for the npm package ID in the table below. Each package has its own nodes, examples and version. Use the product guide to configure an Ace application key and wire your first flow.

| Category | Product guide | npm package |
| --- | --- | --- |
| Music and speech | [Suno](suno/README.md) | [`@acedatacloud/node-red-suno`](https://www.npmjs.com/package/@acedatacloud/node-red-suno) |
| Music and speech | [ACE Music](acemusic/README.md) | [`@acedatacloud/node-red-acemusic`](https://www.npmjs.com/package/@acedatacloud/node-red-acemusic) |
| Music and speech | [Fish Audio](fish-audio/README.md) | [`@acedatacloud/node-red-fish-audio`](https://www.npmjs.com/package/@acedatacloud/node-red-fish-audio) |
| Images | [GPT Image](gpt-image/README.md) | [`@acedatacloud/node-red-gpt-image`](https://www.npmjs.com/package/@acedatacloud/node-red-gpt-image) |
| Images | [Nano Banana](nano-banana/README.md) | [`@acedatacloud/node-red-nano-banana`](https://www.npmjs.com/package/@acedatacloud/node-red-nano-banana) |
| Images | [Midjourney](midjourney/README.md) | [`@acedatacloud/node-red-midjourney`](https://www.npmjs.com/package/@acedatacloud/node-red-midjourney) |
| Images | [Seedream](seedream/README.md) | [`@acedatacloud/node-red-seedream`](https://www.npmjs.com/package/@acedatacloud/node-red-seedream) |
| Images | [Qwen Image](qwen-image/README.md) | [`@acedatacloud/node-red-qwen-image`](https://www.npmjs.com/package/@acedatacloud/node-red-qwen-image) |
| Images | [Flux](flux/README.md) | [`@acedatacloud/node-red-flux`](https://www.npmjs.com/package/@acedatacloud/node-red-flux) |
| Images | [Face Transform](face-transform/README.md) | [`@acedatacloud/node-red-face-transform`](https://www.npmjs.com/package/@acedatacloud/node-red-face-transform) |
| Video | [Veo](veo/README.md) | [`@acedatacloud/node-red-veo`](https://www.npmjs.com/package/@acedatacloud/node-red-veo) |
| Video | [Grok Video](grok-video/README.md) | [`@acedatacloud/node-red-grok-video`](https://www.npmjs.com/package/@acedatacloud/node-red-grok-video) |
| Video | [HappyHorse](happyhorse/README.md) | [`@acedatacloud/node-red-happyhorse`](https://www.npmjs.com/package/@acedatacloud/node-red-happyhorse) |
| Video | [Seedance](seedance/README.md) | [`@acedatacloud/node-red-seedance`](https://www.npmjs.com/package/@acedatacloud/node-red-seedance) |
| Video | [Wan](wan/README.md) | [`@acedatacloud/node-red-wan`](https://www.npmjs.com/package/@acedatacloud/node-red-wan) |
| Video | [Kling](kling/README.md) | [`@acedatacloud/node-red-kling`](https://www.npmjs.com/package/@acedatacloud/node-red-kling) |
| Video | [MiniMax](minimax/README.md) | [`@acedatacloud/node-red-minimax`](https://www.npmjs.com/package/@acedatacloud/node-red-minimax) |
| Search | [Google Search](serp/README.md) | [`@acedatacloud/node-red-serp`](https://www.npmjs.com/package/@acedatacloud/node-red-serp) |
| Chat | [Ace Data Cloud](aichat/README.md) | [`@acedatacloud/node-red-aichat`](https://www.npmjs.com/package/@acedatacloud/node-red-aichat) |
| Collection | [Ace Media and Tools](media/README.md) | [`@acedatacloud/node-red-media`](https://www.npmjs.com/package/@acedatacloud/node-red-media) |

**Ace Data Cloud** provides the shared conversation node. **Grok Video** generates videos and looks up video tasks. **Ace Media and Tools** combines media operations and Google image search in a single installation.

## Development

Run `npm ci` and `npm test` in the repository root using Node.js 22 or later. The root package is private. To inspect a distributable package, run `npm pack ./suno --dry-run` or replace `suno` with another directory from the table. ACE Music lives in `acemusic/` and retains the npm package ID `@acedatacloud/node-red-acemusic`. Existing flows use the same node type IDs.

Older package directories remain available for users maintaining existing flows. Their published versions are still addressed by their original npm IDs.
