import { streamer } from '../src/index';
import { Writable } from 'stream';
import * as fs from 'fs';
import * as path from 'path';

const TEST_FILE = path.join(__dirname, 'test-output.txt');

afterEach(() => {
  if (fs.existsSync(TEST_FILE)) fs.unlinkSync(TEST_FILE);
});

describe('Streamer Library', () => {
  describe('read()', () => {
    it('should read a string source into a buffer', async () => {
      const input = Buffer.from('Hello World');
      const result = await streamer.read(input, { buffer: true });
      expect(Buffer.isBuffer(result)).toBe(true);
      expect(result.toString()).toBe('Hello World');
    });

    it('should read an AsyncIterable source as JSON', async () => {
      async function* generate() { yield JSON.stringify({ success: true }); }
      const result = await streamer.read(generate(), { buffer: true, format: 'json' });
      expect(result).toEqual({ success: true });
    });
  });

  describe('write()', () => {
    it('should write data to a file path', async () => {
      const data = "File Content";
      await streamer.write(TEST_FILE, data);
      const content = fs.readFileSync(TEST_FILE, 'utf8');
      expect(content).toBe("File Content");
    });

    it('should correctly handle Backpressure', async () => {
      const slowStream = new Writable({
        highWaterMark: 2,
        write(chunk, encoding, callback) {
          if (this.writableLength >= this.writableHighWaterMark) {
            setTimeout(() => { this.emit('drain'); callback(); }, 50);
          } else {
            callback();
          }
        }
      });

      async function* source() {
        for (let i = 0; i < 10; i++) yield Buffer.from(`chunk-${i}`);
      }

      await streamer.write(slowStream, source());
      expect(slowStream.writableFinished).toBe(true);
    });
  });
});
