# NAZA with Uzbek and Russian subtitles

Uzbek and Russian subtitles for **NAZA**, the Guardian's documentary, and a site that helps viewers watch it with them.

**Site:** https://i-brohim.github.io/naza-uzbek/

The Guardian doesn't allow the film to be embedded on other websites, so viewers watch the official video on YouTube and a small script adds these subtitles there. The script runs in the viewer's own browser. It doesn't copy or re-host the video.

## How viewers watch

The site opens in Uzbek, has a switch for Russian, and shows the steps for the viewer's device first.

- **Computer:** drag the bookmark button to the bookmarks bar, open the film on YouTube, and click the bookmark. Click it again to turn the subtitles off. Viewers with Tampermonkey or Violentmonkey can install the userscript instead, and the subtitles then turn on by themselves.
- **iPhone, iPad and Android:** save the same code as a bookmark, open the film in the browser rather than the YouTube app, and tap the bookmark.

The subtitles are added as a native text track on YouTube's own video, so the browser draws them, including in full screen. YouTube's own captions are hidden while they show, and they stay off during ads and on other videos. They can't be added in the YouTube app or on TVs.

## Layout

```
index.html               Setup page; the home page
player.html              Old embedded player (blocked by the Guardian; kept in case that changes)
watch.html               Redirect from the old setup page address

assets/
  styles.css
  i18n.js                All page text in Uzbek and Russian
  player.js              Embedded player with synced subtitles, used by player.html
  srt.mjs                SRT parser

subtitles/
  uzbek.srt
  russian.srt
  english-reference.srt  The Guardian's English captions, used to check timings

userscripts/             Generated; don't edit by hand
  naza-uzbek.user.js
  naza-russian.user.js
  bookmarklets.json      Bookmark code used by index.html

scripts/
  build-watch-tools.mjs  Builds userscripts/ from subtitles/
  check-subtitles.mjs    Checks the translations' cues and timings against the English
```

## Editing the subtitles

Edit `subtitles/uzbek.srt` or `subtitles/russian.srt`, then run (Node 18 or later):

```sh
node scripts/check-subtitles.mjs      # each cue must match the English number and timing
node scripts/build-watch-tools.mjs    # rebuild the bookmarks and userscripts
```

Commit the rebuilt `userscripts/` files with your change. Otherwise the bookmarks keep the old text.

To change the wording on the site, edit `assets/i18n.js`.

## Running locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000. The pages need a web server, not `file://`. The copy buttons work only on `localhost` or HTTPS.

## Publishing

GitHub Pages serves the `main` branch from the repository root, so pushing to `main` updates the site.
