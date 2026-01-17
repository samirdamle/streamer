import { WriteOptions, StreamDestination, StreamSource } from './types';
import { normalizeInput, isNode } from './utils';

export async function write(
  destination: StreamDestination, 
  data: StreamSource, 
  options: WriteOptions = { end: true }
): Promise<boolean> {
  
  let destStream: any;

  if (typeof destination === 'string' && isNode) {
    const fs = await import('fs');
    const flags = options.append ? 'a' : 'w';
    destStream = fs.createWriteStream(destination, { flags });
  } else {
    destStream = destination;
  }

  const sourceIterator = normalizeInput(data);

  try {
    for await (const chunk of sourceIterator) {
      const payload = typeof chunk === 'object' && !Buffer.isBuffer(chunk) && !(chunk instanceof Uint8Array)
        ? JSON.stringify(chunk) 
        : chunk;

      const canContinue = destStream.write(payload);

      if (!canContinue) {
        await new Promise<void>((resolve, reject) => {
          destStream.once('drain', resolve);
          destStream.once('error', reject);
        });
      }
    }
    return true;
  } catch (error) {
    if (destStream.destroy) destStream.destroy(error);
    throw error;
  } finally {
    if (options.end !== false) {
      if (destStream.end) destStream.end();
    }
  }
}
