# Piano Practice Timer

A phone web app that counts only the time you actually play. It listens through the microphone, runs the clock while it hears music, and pauses when the music stops.

## 1. Put it online (free, one time)

Browsers only allow the microphone on secure `https://` pages, so the app needs a host. Upload **all files in this folder** to any free static host. For example:

**GitHub Pages**
1. Create a free account at github.com and make a new public repository, for example `piano-timer`.
2. Click **Add file → Upload files**, drag in every file from this folder, and click **Commit changes**.
3. Go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After a minute or two the page shows your link, for example `https://yourname.github.io/piano-timer/`.

**Netlify or Cloudflare Pages:** both let you drag this folder onto their site to publish it.

## 2. Install it on your phone

- **iPhone:** open the link in Safari, tap **Share → Add to Home Screen**.
- **Android:** open the link in Chrome, tap **⋮ → Add to Home screen** (or **Install app**).

Open it from the new icon. The first time you tap **Start listening**, allow the microphone.

## 3. Using it

- Put the phone on the music stand and tap **Start listening**. Stay quiet for the first 1.5 seconds while it measures the room.
- The clock starts when you play and pauses after a few seconds of silence. Short rests still count as playing.
- Tap **Finish & save** when you're done. History, daily goal, streak and the 7-day chart update automatically.
- Keep the app open. It keeps the screen awake, because phones stop the microphone when the screen locks. If that happens, tap **Resume listening**.

**Settings**
- **Sensitivity:** lower it if a noisy room starts the clock. Raise it if very soft playing doesn't register.
- **Pause after N s of silence:** how long a stop can be before the clock pauses.
- **Ignore steady noise:** skips hiss-like sounds such as fans and running water. Talking close to the phone can still count as playing.
- **Export CSV:** a backup of your sessions.

## Privacy and data

Sound is analysed on the phone and never recorded or uploaded. Your history is kept in the phone's browser storage for this app. Clearing the browser's website data or removing the app erases it, so export a CSV now and then. On iPhone, use the home-screen icon rather than a Safari tab.

## Files

- `index.html`: the whole app
- `manifest.webmanifest`, `sw.js`, `icon*.png`, `apple-touch-icon.png`, `icon.svg`: home-screen install, offline use and icons
