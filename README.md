# Piano Practice Timer

A phone web app that counts only the time you actually play piano or violin. It listens through the microphone, recognises the instrument on the phone, runs the clock while you play, and pauses when you stop. Talking, TV and household noise are not counted.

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
- **Count these instruments:** Piano (on by default) and Violin. Uses Google's YAMNet sound-recognition model, which runs on the phone, to tell these instruments apart from other sounds. With both on, each session in History shows the time per instrument, for example "Piano 18m, violin 6m", and the CSV export has a column for each. While you're not playing, the status line shows what it hears, for example "Hearing speech · not counted", and the keys turn grey instead of red. Turn both off to count any music-like sound. It needs an internet connection the first time, to download a few megabytes. After that it works offline.
- **Instrument match:** choose Relaxed if some of your playing isn't counted, or Strict if other sounds still are.
- **Export CSV:** a backup of your sessions.

## Privacy and data

Sound is analysed on the phone and never recorded or uploaded. Instrument recognition uses Google's MediaPipe library, which sends Google anonymous usage statistics (no audio). Your history is kept in the phone's browser storage for this app. Clearing the browser's website data or removing the app erases it, so export a CSV now and then. On iPhone, use the home-screen icon rather than a Safari tab.

## Updating

To install a new version, upload the changed files to the same repository (Add file → Upload files replaces files with the same name). Then open the app on your phone, wait a few seconds, close it completely and open it again.

Recorded piano or violin music, such as a radio or TV, counts too.

## Files

- `index.html`: the whole app
- `manifest.webmanifest`, `sw.js`, `icon*.png`, `apple-touch-icon.png`, `icon.svg`: home-screen install, offline use and icons
