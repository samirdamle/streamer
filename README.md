# Streamer

> **Streams made simple.**
> Read and write data streams in Node.js and the Browser with zero boilerplate.

[![npm version](https://img.shields.io/npm/v/@samirdamle/streamer.svg)](https://www.npmjs.com/package/@samirdamle/streamer)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/%3C%2F%3E-TypeScript-blue.svg)](https://www.typescriptlang.org/)

Handling streams in JavaScript is notoriously difficult. Developers often struggle with `pipe` errors, memory leaks, unhandled backpressure, and the differences between Node streams and Web streams.

**Streamer** abstracts all that complexity into two simple methods: `read` and `write`.

## Installation

```bash
npm install @samirdamle/streamer
```

---

## 🚀 Running the Examples

This repository includes a full end-to-end example showing how to stream data from a Node.js server to a Browser client.

### Prerequisites

1. Install dependencies: `npm install`
2. Build the library (the client uses the built version): `npm run build`

### Step 1: Start the Stream Server

Open a terminal and run the Node.js server. This will expose a streaming endpoint at `http://localhost:3000/stream`.

```bash
npx ts-node src/example/server/index.ts
```

### Step 2: Start the Client

Open a **second terminal**. We need a static file server to host the HTML file (browsers block local file imports due to CORS).

```bash
npx serve .
```

### Step 3: See it in action

1. Open the URL provided by the `serve` command (usually `http://localhost:5000`).
2. Navigate to the folder: `src/example/client/`.
3. Click **index.html**.
4. Click the **Start Streaming** button to see data arriving chunk-by-chunk!

---

## Quick Start Codes

### 1. Reading Data (Client or Server)

Fetch data from a URL or read a file. Streamer automatically detects the source type.

```typescript
import { streamer } from '@samirdamle/streamer';

// Get JSON from an API (Buffered mode)
const data = await streamer.read('https://api.example.com/users', { 
  format: 'json',
  buffer: true 
});

console.log(data); 
```

### 2. Writing Data (Server Side)

Write data to a file or an HTTP response. Streamer handles the "drain" events for you to prevent memory crashes.

```typescript
import { streamer } from '@samirdamle/streamer';

const data = { message: "Hello World" };

// Write to a file (Node.js)
await streamer.write('./log.txt', data);
```

---

## API Reference

### `read(source, options)`

Reads from a source.

**Arguments:**

* `source`: `string` (URL or File Path), `ReadableStream`, `Buffer`, or `AsyncIterable`.
* `options`: `object`
  * `buffer`: `boolean` (Default: `false`). If true, waits for the stream to end and returns the full data. If false, returns an Async Iterator.
  * `format`: `'json' | 'text' | 'buffer'` (Default: `'buffer'`). usage with `buffer: true`.
  * `encoding`: `string` (Default: `'utf8'`).

**Returns:** `Promise<Data>` (if buffered) or `AsyncIterable` (if streaming).

### `write(destination, data, options)`

Writes data to a destination.

**Arguments:**

* `destination`: `string` (File Path) or `WritableStream` (Node response or Request).
* `data`: `string`, `object`, `Buffer`, `ReadableStream`, or `AsyncIterable`.
* `options`: `object`
  * `append`: `boolean` (Default: `false`). Only for file paths.
  * `end`: `boolean` (Default: `true`). Whether to close the destination stream when finished.

**Returns:** `Promise<boolean>`. Resolves `true` when writing is finished.

---

## License

MIT
