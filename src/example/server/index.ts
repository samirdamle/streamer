import * as http from 'http';
import { streamer } from '../../index'; 

const PORT = 3000;

// 1. Data Source: An Async Generator simulating a slow process
async function* dataGenerator() {
  const messages = [
    { id: 1, text: "Initializing stream..." },
    { id: 2, text: "Loading user data..." },
    { id: 3, text: "Processing widgets..." },
    { id: 4, text: "Finalizing..." },
    { id: 5, text: "Done!" }
  ];

  for (const msg of messages) {
    // Yield NDJSON (Newline Delimited JSON)
    yield JSON.stringify(msg) + "\n"; 
    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
}

const server = http.createServer(async (req, res) => {
  // CORS headers to allow browser fetch
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');

  if (req.url === '/stream') {
    console.log('Client connected to stream...');
    try {
      // 2. Write to Stream: Pipes generator to response
      await streamer.write(res, dataGenerator());
      console.log('Stream finished.');
    } catch (err) {
      console.error('Stream error:', err);
      res.end();
    }
  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`Stream Server running at http://localhost:${PORT}`);
});
