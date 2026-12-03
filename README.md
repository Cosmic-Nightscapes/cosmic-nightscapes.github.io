# cosmicnightscapes.com

Website for the Cosmic Nightscapes astrophotography apps: Stack Timelapse and NightWindow.
Served by GitHub Pages at https://cosmicnightscapes.com.

- `index.html`: the home page, information about both apps (no download buttons).
- `download/index.html`: the Downloads page at /download/, for both apps.
- `how-it-works/index.html`: the detailed How it works page at /how-it-works/ (pictures in `assets/hiw/`).
- `assets/site.css`: styles shared by all pages.
- `assets/menu.js`: closes the site menu that opens from the logo in the header (on a tap outside, Escape, or a choice).

The download buttons use each app's `releases/latest/download/<file>` links and read the
version and release notes from the GitHub API, so the site follows every new release
without edits. Keep the release file names the same:

- Cosmic-Nightscapes/StackTimelapse.exe: `StackTimelapse.exe`, `StackTimelapse-Mac-AppleSilicon.zip`, `StackTimelapse-Mac-Intel.zip`
- Cosmic-Nightscapes/NightWindow: `NightWindow.exe`

Instagram: [@Cosmic.Nightscapes](https://www.instagram.com/cosmic.nightscapes/)
