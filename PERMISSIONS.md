# Permissions: UK Bank Holidays 1.0.0

Requested permissions: **storage**.

- `storage`: saves the one setting the user picks (region: England and Wales, Scotland or Northern Ireland) in `chrome.storage.local`, so the badge and popup use it next time. Nothing else is stored.
- No host permissions, no content scripts, no network calls, no remote code, no analytics.
- The background script (`background.js`) only updates the toolbar badge from the bundled `data/bank-holidays.json`.
- Firefox: `data_collection_permissions` is `none`.
