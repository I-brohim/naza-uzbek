import { parseSrt } from './srt.mjs';

const tracks = { uz: 'uzbek.srt', ru: 'russian.srt' };
const storageKey = 'naza-subtitle-language';
const cachedTracks = new Map();
const selector = document.querySelector('#subtitle-language');
const subtitle = document.querySelector('#subtitle');
const subtitleStatus = document.querySelector('#subtitle-status');
const playerStatus = document.querySelector('#player-status');
const playerMessage = document.querySelector('#player-message');

let player;
let playerFailed = false;
let syncTimer;
let activeCues = [];
let selectionVersion = 0;

function syncSubtitle() {
  const time = (player?.getCurrentTime() ?? 0) * 1000;
  const visible = [];
  if (player) {
    for (const cue of activeCues) {
      if (cue.start > time) break;
      if (time < cue.end) visible.push(cue.text);
    }
  }
  const text = visible.join('\n');
  if (subtitle.textContent !== text) subtitle.textContent = text;
}

async function loadTrack(file) {
  if (cachedTracks.has(file)) return cachedTracks.get(file);

  const response = await fetch(new URL(file, import.meta.url));
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const source = new TextDecoder('utf-8', { fatal: true }).decode(await response.arrayBuffer());
  const cues = parseSrt(source).sort((a, b) => a.start - b.start);
  cachedTracks.set(file, cues);
  return cues;
}

async function selectTrack(language) {
  const version = ++selectionVersion;
  const file = tracks[language];
  activeCues = [];
  subtitle.lang = file ? language : 'en';
  subtitle.hidden = !file;
  subtitleStatus.hidden = !file;
  syncSubtitle();
  if (!file) return;

  subtitleStatus.textContent = 'Loading subtitles…';
  try {
    const cues = await loadTrack(file);
    if (version !== selectionVersion) return;
    activeCues = cues;
    subtitleStatus.hidden = true;
    syncSubtitle();
  } catch {
    if (version === selectionVersion) {
      subtitleStatus.textContent = `Subtitles unavailable. Check that ${file} is a valid UTF-8 SRT file in the site root.`;
    }
  }
}

try {
  const saved = localStorage.getItem(storageKey);
  if (saved === 'off' || Object.hasOwn(tracks, saved)) selector.value = saved;
} catch {
  // The selector still works when browser storage is unavailable.
}

selector.addEventListener('change', () => {
  try {
    localStorage.setItem(storageKey, selector.value);
  } catch {
    // Browser settings can prevent saving the choice between visits.
  }
  selectTrack(selector.value);
});
selectTrack(selector.value);

function showPlayerMessage(message) {
  playerMessage.textContent = message;
  playerStatus.hidden = false;
}

const loadTimer = setTimeout(() => {
  showPlayerMessage('The embedded YouTube player is taking too long to load.');
}, 15000);

window.onYouTubeIframeAPIReady = () => {
  new window.YT.Player('player', {
    videoId: 'DZTgLBZ9Zuc',
    playerVars: { origin: location.origin, playsinline: 1, start: 1992 },
    events: {
      onReady(event) {
        if (playerFailed) return;
        clearTimeout(loadTimer);
        playerStatus.hidden = true;
        player = event.target;
        syncSubtitle();
        // Poll even while paused because the IFrame API has no seek event.
        syncTimer = setInterval(syncSubtitle, 100);
      },
      onStateChange: syncSubtitle,
      onPlaybackRateChange: syncSubtitle,
      onError(event) {
        playerFailed = true;
        player = undefined;
        clearInterval(syncTimer);
        clearTimeout(loadTimer);
        syncSubtitle();
        // Nothing can play here, so drop the dead player and point to watch.html.
        for (const element of [document.querySelector('.video'), subtitle, subtitleStatus,
          selector.closest('.subtitle-picker')]) element.hidden = true;
        showPlayerMessage(event.data === 101 || event.data === 150
          ? 'The Guardian doesn’t allow this film to play on other websites.'
          : 'YouTube couldn’t play the film here.');
      },
    },
  });
};

const api = document.createElement('script');
api.src = 'https://www.youtube.com/iframe_api';
api.async = true;
api.addEventListener('error', () => {
  clearTimeout(loadTimer);
  showPlayerMessage('The embedded YouTube player could not load.');
});
document.head.append(api);
