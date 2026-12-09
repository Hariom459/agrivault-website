# AgriVault Website (`agrivault-website`)

Dedicated React + Vite showcase, animated project workflow film player, interactive Mandi Tally desk, APK download portal, and strictly private browser-local evaluation notebook for **[AgriVault](https://github.com/Hariom459/agrivault)**.

Built around the visual identity of shifting manual *Krishi Upaj Mandi* paper bahi-khata work onto software — cotton-paper ruled surfaces, crop forest green (`#143624`), harvest wheat-amber (`#D99242`), and full **English / हिन्दी** support.

## Key Sections

- **Mandi Paper → Software Overview**: Interactive toggle contrasting traditional paper mandi slips against AgriVault digital vaults (`#overview`).
- **A Day at the Mandi**: 4-stage interactive walkthrough with custom visuals (`#how-it-works`).
- **Dedicated Project Workflow Video**: Built-in 48-second HTML5 Canvas animated walkthrough with chapter scrubbing, playback speed (`1x` / `1.5x` / `2x`), bilingual narration captions, and `.webm` download (`#workflow-video`).
- **Mandi Tally Desk**: Interactive Grain Sale vs. Grain Purchase vs. Cleaning Work ledger simulator (`#tally`).
- **APK Release Hub**: Direct downloads for `app-arm64-v8a-release.apk`, `app-release.apk`, `app-armeabi-v7a-release.apk`, and `app-x86_64-release.apk`, automatically falling back to GitHub Releases when hosted without bundled binaries (`#download`).
- **Private Self-Evaluation Khata**: 100% browser-local (`localStorage`) opinion & rating scratchpad that never uploads anything to any server, with `.md` export (`#private-review`).

## Run Locally

```powershell
npm install
npm run dev
```

## Production Build & Preview

```powershell
npm run build
npm run preview
```

Output is emitted to `dist/` with relative asset paths (`base: './'`) so it deploys cleanly on **GitHub Pages**, **Netlify**, **Cloudflare Pages**, or **Vercel**.

> **Note:** `public/downloads/*.apk` is gitignored so large release binaries do not bloat Git history. Locally generated `dist/` keeps all copied APKs for direct local/USB/LAN distribution, while hosted static deployments gracefully link visitors to GitHub Releases.

## License & Attribution

AgriVault & this showcase were created by **Hariom Pareek (`Hariom459`)** under the Apache-2.0 License with attribution notice ([NOTICE](https://github.com/Hariom459/agrivault/blob/main/NOTICE)).
