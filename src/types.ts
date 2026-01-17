import { Readable, Writable } from 'stream';

export type StreamSource = string | Readable | ReadableStream | AsyncIterable<any> | Buffer | Uint8Array;
export type StreamDestination = string | Writable | WritableStream;

export interface ReadOptions {
  buffer?: boolean;
  format?: 'json' | 'text' | 'buffer';
  encoding?: BufferEncoding;
}

export interface WriteOptions {
  append?: boolean;
  end?: boolean;
}
