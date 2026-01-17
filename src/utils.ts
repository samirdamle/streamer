import { Readable } from 'stream';

export const isNode = typeof process !== 'undefined' && process.versions != null && process.versions.node != null;

export function isReadableStream(input: any): input is ReadableStream {
  return typeof ReadableStream !== 'undefined' && input instanceof ReadableStream;
}

export function isNodeReadable(input: any): input is Readable {
  return isNode && input instanceof Readable;
}

export async function* normalizeInput(source: any): AsyncGenerator<any> {
  if (typeof source === 'string') {
    if (source.startsWith('http://') || source.startsWith('https://')) {
      const response = await fetch(source);
      if (!response.body) throw new Error(`Empty body from ${source}`);
      yield* normalizeInput(response.body);
      return;
    } else if (isNode) {
      const fs = await import('fs');
      const stream = fs.createReadStream(source);
      yield* stream;
      return;
    }
  }

  if (isReadableStream(source)) {
    const reader = source.getReader();
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        yield value;
      }
    } finally {
      reader.releaseLock();
    }
    return;
  }

  if (isNodeReadable(source)) {
    for await (const chunk of source) {
      yield chunk;
    }
    return;
  }

  if (source instanceof Uint8Array || (isNode && Buffer.isBuffer(source))) {
    yield source;
    return;
  }

  throw new Error('Unknown source type. Must be URL, File Path, Stream, or Buffer.');
}
