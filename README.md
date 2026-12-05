# Chandan AI Studio

Responsive web app starter that can also be installed on Android as a PWA-style website (host it over HTTPS and use the browser's Add to Home Screen option).

## Run locally
1. Install Node.js 18 or newer.
2. Extract this folder.
3. Run `npm install`
4. Copy `.env.example` to `.env` and add your `OPENAI_API_KEY`.
5. Run `npm start`
6. Open `http://localhost:3000`

## What works in this starter
- Responsive interface for mobile and desktop.
- AI image generation endpoint using OpenAI Images API (requires a valid API key and account access).
- Tool screens for photo-to-video, photo/character replacement, video replacement, cartoon, voice, lip sync and background editing.

## Important: provider integrations
The remaining media tools intentionally return HTTP 501 until you connect a suitable provider. Video generation, speech generation, background removal, face/character replacement and lip-sync have different APIs, pricing, input requirements and safety rules. Choose a provider, read its current API documentation, then implement the matching handler in `server.js`. Do not put secret API keys in browser JavaScript.

For uploaded media, add authenticated upload storage, file-size/type checks, malware scanning, rate limits, user consent checks, and automatic deletion/retention controls before public launch. Do not enable identity/face replacement without the depicted person's permission. Do not imitate a real person's voice without permission.

## Production checklist
- Add login and per-user project storage.
- Add billing/usage limits and rate limiting.
- Add job queue + progress polling for long video jobs.
- Store outputs in private object storage and issue expiring download URLs.
- Add privacy policy, terms, consent flow and abuse reporting.
- Deploy behind HTTPS. This starter is not yet a production-ready public service.
