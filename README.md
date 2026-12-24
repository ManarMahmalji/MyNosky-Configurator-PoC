# NOSKY Home Screen Installer

A static Progressive Web App installation landing page for the existing GitHub Pages project.

## Deployment

Replace the existing files in the repository root with the contents of this folder. Keep the GitHub Pages project URL:

`https://manarmahmalji.github.io/MyNosky-Configurator-PoC/`

The project uses relative paths (`./`) so it works from the repository subpath.

## Files

- `index.html` — responsive installation landing page and device-specific guidance
- `manifest.json` — PWA identity, display mode, scope and icons
- `sw.js` — basic offline cache and navigation fallback
- `icons/` — standard, maskable and Apple touch icons

## Installation behaviour

- Android browsers that emit `beforeinstallprompt` get a native install prompt after the user taps the button.
- iPhone/iPad users receive guided Share → Add to Home Screen instructions. iOS does not allow a website to invoke the system Add to Home Screen action automatically.
- If the native prompt is unavailable, Android users receive browser-menu instructions.
- Standalone mode is detected to avoid showing the install invitation after launch from the home screen.

## Deployment checklist

1. Upload all files and folders to the repository root.
2. Commit to the branch configured for GitHub Pages.
3. Wait for the Pages deployment to complete.
4. Open the live URL in Chrome on Android and Safari on iPhone.
5. Test installation on a real device; desktop emulation does not fully reproduce install prompts.
6. If a previous service worker is already installed, reload the page twice or clear the site's stored data during testing.

## Notes

- HTTPS is required for service workers; GitHub Pages serves this project over HTTPS.
- The service worker caches the landing page and app icons. It does not cache or make the separate NOSKY configurator/backend available offline.
- The iOS home-screen installation step must be completed by the user.
