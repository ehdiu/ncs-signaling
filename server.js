// PeerServer signaling for NEON CITY STRIKE — self-hosted, deployable on Railway.
// No external dependencies beyond the `peer` npm package.
const { PeerServer } = require('peer');

const PORT = process.env.PORT || 9000;
const KEY = 'neonstrike';           // path prefix: /neonstrike
const ALLOW_DISCOVERY = false;

const peerServer = PeerServer({
  port: Number(PORT),
  host: '0.0.0.0',
  path: '/' + KEY,
  key: KEY,
  allow_discovery: ALLOW_DISCOVERY,
  proxied: true,                    // behind Railway's proxy
});

// health endpoint for Railway (and you!) — proves the app is alive
peerServer.get('/health', (_req, res) => res.status(200).json({ ok: true, uptime: process.uptime() }));
peerServer.get('/', (_req, res) => res.status(200).send('NCS signaling server is running'));

peerServer.on('connection', (id) => {
  console.log(`[${new Date().toISOString()}] peer connected: ${id}`);
});

peerServer.on('disconnect', (id) => {
  console.log(`[${new Date().toISOString()}] peer disconnected: ${id}`);
});

peerServer.on('error', (e) => {
  console.error('peer-server error:', e);
});

console.log(`NEON CITY STRIKE signaling server running on 0.0.0.0:${PORT} at path /${KEY}`);
console.log(`health check: GET /health`);
