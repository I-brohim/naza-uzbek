// Builds the tools that show these subtitles on the official video on YouTube:
//   userscripts/naza-uzbek.user.js, naza-russian.user.js  userscripts (automatic, install once)
//   userscripts/bookmarklets.json                          one-click bookmarks used by index.html
// Run `node scripts/build-watch-tools.mjs` again whenever a file in subtitles/ changes.
import { readFile, writeFile } from 'node:fs/promises';
import { deflateRawSync } from 'node:zlib';
import { parseSrt } from '../assets/srt.mjs';

const videoId = 'DZTgLBZ9Zuc';

const languages = [
  {
    lang: 'uz', file: '../subtitles/uzbek.srt', script: '../userscripts/naza-uzbek.user.js',
    name: 'NAZA — o‘zbekcha subtitrlar', label: 'O‘zbekcha',
    on: 'NAZA: o‘zbekcha subtitrlar yoqildi', off: 'NAZA: subtitrlar o‘chirildi',
    description: 'Shows Uzbek subtitles on the official NAZA documentary on YouTube.',
  },
  {
    lang: 'ru', file: '../subtitles/russian.srt', script: '../userscripts/naza-russian.user.js',
    name: 'NAZA — русские субтитры', label: 'Русский',
    on: 'NAZA: русские субтитры включены', off: 'NAZA: субтитры выключены',
    description: 'Shows Russian subtitles on the official NAZA documentary on YouTube.',
  },
];

// Runs on youtube.com in the viewer's browser. It adds the subtitles as a native
// text track on YouTube's own <video>, so the browser draws them, including in
// full screen and in the iPhone's built-in player. It is serialised with
// toString(), so it must not use anything from this module, and it uses no
// line comments because it also travels as a javascript: URL.
async function showSubtitles(config) {
  const { videoId, lang, label, on, off, payload, auto } = config;
  const root = document.documentElement;
  const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;

  const currentId = () => {
    const url = new URL(location.href);
    return url.searchParams.get('v')
      || (url.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})/) || [])[1] || '';
  };

  const toast = text => {
    const player = document.querySelector('.html5-video-player');
    const box = document.createElement('div');
    box.textContent = text;
    Object.assign(box.style, {
      position: player ? 'absolute' : 'fixed', top: '16px', left: '50%',
      transform: 'translateX(-50%)', zIndex: '2147483647', maxWidth: '90%',
      padding: '8px 14px', borderRadius: '8px', background: 'rgba(0, 0, 0, 0.85)',
      color: '#fff', font: '600 15px/1.4 system-ui, sans-serif', pointerEvents: 'none',
    });
    (player || document.body).append(box);
    setTimeout(() => box.remove(), 3500);
  };

  if (!auto) {
    if (!/(^|\.)youtube\.com$/.test(location.hostname) || currentId() !== videoId) {
      location.href = watchUrl;
      return;
    }
    if (root.dataset.nazaSubtitles === lang) {
      root.dataset.nazaSubtitles = 'off';
      toast(off);
      return;
    }
  }
  root.dataset.nazaSubtitles = lang;

  const bytes = Uint8Array.from(atob(payload), char => char.charCodeAt(0));
  const json = await new Response(
    new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw')),
  ).text();
  const cues = JSON.parse(json);

  if (!document.getElementById('naza-subtitles-style')) {
    const style = document.createElement('style');
    style.id = 'naza-subtitles-style';
    style.textContent = 'video::cue { background: rgba(0, 0, 0, 0.78); color: #fff;'
      + ' font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }'
      + ' html[data-naza-showing] .ytp-caption-window-container,'
      + ' html[data-naza-showing] .caption-window { display: none !important; }';
    (document.head || root).append(style);
  }

  const trackLabel = `${label} · NAZA`;
  let video;
  let track;
  let timer;
  let announced = false;

  const setMode = mode => {
    if (track && track.mode !== mode) track.mode = mode;
    if (mode === 'showing') root.dataset.nazaShowing = lang;
    else if (root.dataset.nazaShowing === lang) delete root.dataset.nazaShowing;
  };

  const tick = () => {
    if (root.dataset.nazaSubtitles !== lang) {
      clearInterval(timer);
      setMode('disabled');
      return;
    }
    const element = document.querySelector('.html5-video-player video')
      || document.querySelector('video');
    if (element !== video) {
      setMode('disabled');
      video = element;
      track = undefined;
    }
    if (!video) return;
    if (!track) {
      track = [...video.textTracks].find(item => item.label === trackLabel)
        || video.addTextTrack('subtitles', trackLabel, lang);
      track.mode = 'hidden';
      if (!track.cues || track.cues.length === 0) {
        for (const [start, end, text] of cues) {
          const cue = new VTTCue(start / 1000, end / 1000, text);
          cue.line = -3;
          track.addCue(cue);
        }
      }
    }
    const here = currentId() === videoId;
    const advert = video.closest('.html5-video-player')?.classList.contains('ad-showing');
    setMode(here && !advert ? 'showing' : 'disabled');
    if (here && !announced) {
      announced = true;
      toast(on);
    }
  };

  tick();
  timer = setInterval(tick, 500);
}

const version = new Date().toISOString().slice(0, 16).replace(/[-T:]/g, '.');
const bookmarklets = {};

for (const language of languages) {
  const source = new TextDecoder('utf-8', { fatal: true })
    .decode(await readFile(new URL(language.file, import.meta.url)));
  const cues = parseSrt(source)
    .sort((a, b) => a.start - b.start)
    .map(cue => [cue.start, cue.end, cue.text]);
  const payload = deflateRawSync(Buffer.from(JSON.stringify(cues)), { level: 9 })
    .toString('base64');

  const config = auto => JSON.stringify({
    videoId, lang: language.lang, label: language.label,
    on: language.on, off: language.off, payload, auto,
  });

  const header = [
    '// ==UserScript==',
    `// @name         ${language.name}`,
    '// @namespace    naza-subtitles',
    `// @version      ${version}`,
    `// @description  ${language.description}`,
    '// @match        https://www.youtube.com/*',
    '// @match        https://m.youtube.com/*',
    '// @match        https://www.youtube-nocookie.com/embed/*',
    '// @run-at       document-idle',
    '// @grant        none',
    '// ==/UserScript==',
  ].join('\n');
  await writeFile(
    new URL(language.script, import.meta.url),
    `${header}\n\n(${showSubtitles})(${config(true)});\n`,
  );

  const code = `(${showSubtitles})(${config(false)})`
    .split('\n').map(line => line.trim()).filter(Boolean).join('\n');
  bookmarklets[language.lang] = `javascript:${encodeURIComponent(code)}`;
  console.log(`${language.script.replace('../', '')}: ${cues.length} cues, bookmarklet ${bookmarklets[language.lang].length} characters`);
}

await writeFile(new URL('../userscripts/bookmarklets.json', import.meta.url), `${JSON.stringify(bookmarklets)}\n`);
