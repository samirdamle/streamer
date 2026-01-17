# Streamer

> **Streams made simple.**
> Read and write data streams in Node.js and the Browser with zero boilerplate.

## Installation

```bash
npm install @samirdamle/streamer
```

## Quick Start

### 1. Reading Data

```typescript
import { streamer } from '@samirdamle/streamer';

// Get JSON from an API
const data = await streamer.read('https://api.example.com/users', { 
  format: 'json',
  buffer: true 
});
```

### 2. Writing Data

```typescript
import { streamer } from '@samirdamle/streamer';

const data = { message: "Hello World" };

// Write to a file (Node.js)
await streamer.write('./log.txt', data);
```

## API

* `read(source, options)`: Returns `Promise<Data>` or `AsyncIterable`.
* `write(destination, data, options)`: Returns `Promise<boolean>`.
