# UK Bank Holidays

A free Manifest v3 extension for Firefox and Edge. The toolbar badge shows the days to the next bank holiday. The popup lists the next five for England and Wales, Scotland or Northern Ireland. Your region choice is saved locally.

- Permissions: `storage` only (see `PERMISSIONS.md`). No network, no tracking, no remote code.
- Data: `data/bank-holidays.json` covers 2026 and 2027. Source: UK Government, https://www.gov.uk/bank-holidays (Open Government Licence v3.0). Dates were entered by hand and must be checked against that page before release.
- Limit: the badge refreshes when the browser starts, when you change region and when you open the popup (no alarms permission, by design).
- Licence: MIT (`LICENSE`).

## Support

Free to use.

## Install (developer mode)

1. Download `uk-bank-holidays-1.0.0.zip` from the latest Release (Releases, right-hand side of this page) and unzip it to a folder.
2. Firefox 142 or later: open `about:debugging`, This Firefox, Load Temporary Add-on, pick `manifest.json`.
3. Chrome or Edge: open `chrome://extensions`, turn on Developer mode, Load unpacked, pick the folder.

Bundled dates run to 28 Dec 2027; an update will be needed after that. Dates are from gov.uk (Open Government Licence v3.0). Not legal advice.
