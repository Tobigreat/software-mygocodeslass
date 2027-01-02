# MovieVault
Use Node.js 22.12+ and run npm ci followed by npm run dev in this folder.
Open the local URL printed by Vite. Use npm run build for production.

Select a poster or title to visit /movies/:id. Back to home returns to / with the filters intact.
Edit accepts YouTube watch, share and embed URLs. Existing custom movies without trailers can be updated through Edit.
Saved movies use browser storage on the same origin. YouTube playback requires internet access.
Configure static hosting to serve index.html for deep links.
