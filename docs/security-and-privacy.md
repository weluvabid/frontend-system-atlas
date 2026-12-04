# Security and privacy

The site has no accounts or application backend. Reading progress stays in the browser and is not sent to the application server.

## Local progress

Progress contains article IDs, completion states, reading positions and timestamps. It is stored in `localStorage` for the current site origin and browser profile. Anyone with access to that profile or its developer tools may inspect it. Clearing site data removes the local copy.

If browser storage is unavailable or full, progress may remain in memory for the current page session. It can be lost on reload or tab closure. There is no server-side backup or automatic cross-device sync.

## QR transfer

QR exports contain progress data and are **not encrypted or signed**. The manifest fingerprint checks article ordering; the CRC detects accidental corruption. Neither authenticates the payload or prevents deliberate modification. Treat an exported image as readable personal data.

Import is user-initiated. The application checks file type and size, limits decoded images to 16 megapixels, validates the payload and previews the changes before merge or replace. Malformed data is not silently written over the local snapshot.

## Browser and third-party code

The application handles expected browser storage failures such as `SecurityError` and `QuotaExceededError`. Unexpected errors are allowed to surface rather than being reported as successful saves.

The site is served as static files from GitHub Pages. The browser still downloads application assets, fonts and third-party packages. The application does not implement analytics, account tracking or a progress API; third-party dependencies have their own code and policies.
