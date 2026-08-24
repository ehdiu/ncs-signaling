// PeerServer signaling for NEON CITY STRIKE — self-hosted, deployable on Railway.
// No external dependencies beyond the `peer` npm package.
const { PeerServer } = require('peer');

const PORT = process.env.PORT || 9000;
const KEY = 'neonstrike';           // path prefix: /neonstrike
const ALLOW_DISCOVERY = false;

const peerServer = PeerServer({
  port: PORT,
  path: '/' + KEY,
  key: KEY,
  allow_discovery: ALLOW_DISCOVERY,
  corsHeaders: ['*'],
  proxied: true,                    // behind Railway's proxy
});

peerServer.on('connection', (id) => {
  console.log(`[${new Date().toISOString()}] peer connected: ${id}`);
});

peerServer.on('disconnect', (id) => {
  console.log(`[${new Date().toISOString()}] peer disconnected: ${id}`);
});

peerServer.on('error', (e) => {
  console.error('peer-server error:', e);
});

console.log(`NEON CITY STRIKE signaling server running on port ${PORT} at path /${KEY}`);
