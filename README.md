# NEON CITY STRIKE — Multiplayer Signaling Server

Self-hosted [PeerJS](https://github.com/peers/peerjs-server) signaling server.
The game connects here instead of the (Iran-blocked) public `0.peerjs.com`.

## Deploy on Railway

1. Push this folder to a GitHub repo (e.g. `neon-city-strike-signaling`).
2. Railway → New Project → Deploy from GitHub repo → pick this repo.
3. Settings → Networking → Generate Domain → port `9000`.
4. Copy your domain, e.g. `https://ncs-signaling-production.up.railway.app`

## Game configuration

In the game file (`index.html`) set:

```js
new Peer('neonstrike-'+code, {
  host: 'ncs-signaling-production.up.railway.app',
  port: 443,
  path: '/neonstrike',
  secure: true,
  config: { iceServers: [...] }
})
```

## Local test

```bash
npm install
npm start        # runs on :9000 at path /neonstrike
```
