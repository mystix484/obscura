# OBSCURA

The hosted project starts private. Sign in and open /#studio with the one-time key in your separate setup file. The server binds the first valid claim to the signed-in Sites identity. Resetting a round preserves that identity. Claim before widening access. When returning as owner, use Studio in the header.

1. Choose a PNG, JPEG or WebP. Adjust crop, zoom and position. Only the 128 × 128 RGB result goes to private D1 storage. Preview privately before launch. Leaving the editor for preview discards unsaved changes, so reselect the image when ready.
2. Enter the mainnet mint and X handle. Set four unique names, select the answer and review the eight increasing caps. The last cap sets the maximum. Leave fees empty if unknown.
3. Start a new round and confirm. This replaces artwork, votes and history. During the round use Save settings for X and reported fees. Reset project clears all round settings.
4. Exit simulation to view the live round. A public sample and local practice picks are separate from the real image. Replay animates the visible pixels. Reset clears the simulated peak.

## Operations

The server verifies a parsed initialised SPL mint through Solana mainnet RPC. This checks mint validity only, not Pump.fun provenance. Data depends on RPC availability and a DEX Screener pool listing the mint as base token. The most liquid matching pair supplies cap, price and five-minute volume. No FDV fallback. Market checks are request-driven with a 15-second database lease while users have the tab visible. Highs before launch, between polls or during downtime may be missed. No trading or wallet connection is involved.

Votes are keyed by a random browser-local ID. Clearing site data creates a new identity. This is a casual poll, not abuse-resistant identity verification.

## Development

Use Node 24, npm ci, npm run build, the local D1 migration instructions in README.md and npm run dev. Use node --experimental-strip-types test.mjs for reveal checks. The host must strip client-provided authentication headers and inject trusted Sites identity. Do not expose the local development server. A separate deployment needs its own project ID, private D1 database and new bootstrap fingerprint in lib/claim.ts. Generate a fresh random key offline and store only its SHA-256 hex digest in that file.
