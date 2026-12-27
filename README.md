<p align="center"><img src="public/favicon.svg" width="76" alt=""></p>

# MIRRAGE

**An on-demand capture-the-flag range with three flags to find.** Each player gets an isolated environment and a time-limited VPN connection. Your progress stays with your account between sessions.

[Visit the player portal](https://www.themirrage.me/) · [Player documentation](https://www.themirrage.me/docs) · [MIT license](LICENSE)

## Play a session

1. Open the portal and use the availability notice to request a date, time and time zone.
2. Sign in with the code sent to your email. Open **Sessions** and request an environment. If the range is full, join the waiting list.
3. Wait for **Ready**. Download the VPN profile and import it into OpenVPN. Keep the profile private.
4. Use the target shown in your current session. Stay within your assigned environment. Submit each flag through the portal and end the session when finished.

**Trouble connecting?** Confirm the session is ready and check its current address. Profiles expire 24 hours after issuance. If yours has expired, download and import a fresh profile from a ready session.

## Run the signal explorer

This repository includes the interactive signal from the portal. It runs in your browser using React, TypeScript and Canvas 2D. No account, backend or VPN is needed for the preview. The live exercise and its answers stay separate.

Use Node.js 22.13 or later in the 22 series and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. Drag the signal or focus it and use the arrow keys to rotate. Press Enter or Space to expand it. Pause, reset and theme controls are available on the page. The preview respects reduced motion preferences.

Run `npm run build` to type-check and create a production build in `dist/`.

## How the signal works

- [Geometry](src/design-system/visuals/coreGeometry.ts) builds the rings, shell and particles once.
- [Projection](src/design-system/visuals/sceneMath.ts) maps the rotating geometry onto the canvas.
- [Rendering](src/design-system/visuals/renderCore.ts) draws the projected shapes in depth order.
- [Canvas lifecycle](src/design-system/visuals/useCanvasScene.ts) pauses work while the signal is offscreen or the tab is hidden.

## Feedback

For display or accessibility issues, include your browser, screen size and what you expected to happen. Keep solutions, private session details, sign-in codes and VPN files out of public discussions.
