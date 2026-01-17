import { ReadOptions, StreamSource } from './types';
import { normalizeInput, isNode } from './utils';

export function read<T = any>(source: StreamSource, options: ReadOptions & { buffer: true }): Promise<T>;
export function read(source: StreamSource, options?: ReadOptions): AsyncIterable<any>;

export function read(source: StreamSource, options: ReadOptions = {}) {
  const iterator = normalizeInput(source);

  if (!options.buffer) {
    return iterator;
  }

  return (async () => {
    const chunks: Uint8Array[] = [];
    let totalLength = 0;

    for await (const chunk of iterator) {
      let bufferChunk: Uint8Array;
      if (typeof chunk === 'string') {
        bufferChunk = new TextEncoder().encode(chunk);
      } else if (chunk instanceof Uint8Array) {
        bufferChunk = chunk;
      } else if (isNode && Buffer.isBuffer(chunk)) {
        bufferChunk = chunk;
      } else {
        bufferChunk = new TextEncoder().encode(String(chunk));
      }
      chunks.push(bufferChunk);
      totalLength += bufferChunk.length;
    }

    const fullBuffer = new Uint8Array(totalLength);
    let offset = 0;
    for (const chunk of chunks) {
      fullBuffer.set(chunk, offset);
      offset += chunk.length;
    }

    const format = options.format || 'buffer';
    if (format === 'buffer') return isNode ? Buffer.from(fullBuffer) : fullBuffer;
    
    const textDecoder = new TextDecoder(options.encoding as string || 'utf-8');
    const text = textDecoder.decode(fullBuffer);
    
    if (format === 'json') return JSON.parse(text);
    return text;
  })();
}
