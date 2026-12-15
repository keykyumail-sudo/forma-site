# Forma — Product Truth (PRODUCT.md)

## What Forma Is
Forma (v2.3.0) is a local-first Russian-language learning workshop for AI agents, agent harnesses, coding fundamentals, developer tools, hands-on practice, technical English, and AI video generation (Google Flow & Veo).

- **Curriculum:** 93 structured lessons across 7 tracks (Агенты, Харнессы, Код, Инструменты, Практика, Диалог, Академия Flow), 297 interactive steps, visual arrow walkthroughs, 33 curated beginner videos with auto Russian subtitles, optional NotebookLM/Flow export & BYOK AI mode, built-in technical English vocabulary & voice playback, topic map, LocalNotes ZIP import, and offline Service Worker cache.
- **Distribution:** Runs locally on Windows (`Forma-Windows.zip`, self-contained portable Node + SQLite + `Forma.cmd`), offline on Android (`Forma.apk`, `versionCode 8`, with optional local PC sync), and in the cloud via browser/PWA (Render Free + Neon PostgreSQL on a separate origin with optional free Google OAuth 2.0 Sign-In).
- **Privacy & Security:** Zero ads, zero tracking, AES-256-GCM encryption at rest (`FORMA_SERVER_KEY` / `server.key`), TOTP 2FA, one-time recovery codes, `__Host-` `SameSite=Strict` cookies, and SHA-256 verifiable installers.

## Role of `forma-site`
`forma-site` is the standalone, minimalist public showcase and entry point before launching or installing Forma:
1. Explain clearly what Forma is and how its curriculum works using real screenshots and verifiable facts.
2. Provide OS-aware, SHA-256-verifiable download links for Windows (`Forma-Windows.zip`) and Android (`Forma.apk`) hosted via GitHub Releases.
3. Provide a dedicated **Web Access** hub separating PC browser/PWA launch and Phone browser/PWA launch (including a locally rendered SVG QR code and home-screen install guidance), pointing to the separate cloud app origin.

## Visual World & Mode
- **Surface Mode:** Persuade (showcase + download + web-access entry).
- **Established World:** Inherited directly from Forma 2.1.2 (calm light-first Apple/Cupertino editorial clarity `#f2f2f7` / `#ffffff` / `#18181b` / `#585962` with single cobalt accent `#0069da`, toggleable to OLED `#000000` dark theme; self-hosted `Onest Variable` and `IBM Plex Mono` for hashes/commands only).
- **Non-Goals:** No user accounts, cookies, analytics, third-party CDNs, marketing hype, or mixing with the authenticated cloud app origin.
