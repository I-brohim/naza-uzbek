import { parseSrt } from './srt.mjs';
import { applyLanguage, saveChoice, savedChoice, t } from './i18n.js';

const tracks = { uz: 'uzbek.srt', ru: 'russian.srt' };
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
  subtitle.hidden = !file || playerFailed;
  subtitleStatus.hidden = !file || playerFailed;
  syncSubtitle();
  if (!file) return;

  showSubtitleStatus('loadingSubtitles');
  try {
    const cues = await loadTrack(file);
    if (version !== selectionVersion) return;
    activeCues = cues;
    subtitleStatus.hidden = true;
    syncSubtitle();
  } catch {
    if (version === selectionVersion) {
      showSubtitleStatus('subtitlesUnavailable');
    }
  }
}

// Messages keep their key, so switching language translates them too.
function showSubtitleStatus(key) {
  subtitleStatus.dataset.i18n = key;
  subtitleStatus.textContent = t(key);
}

function showPlayerMessage(key) {
  playerMessage.dataset.i18n = key;
  playerMessage.textContent = t(key);
  playerStatus.hidden = false;
}

const saved = savedChoice();
if (saved === 'off' || Object.hasOwn(tracks, saved)) selector.value = saved;
applyLanguage(selector.value);

selector.addEventListener('change', () => {
  saveChoice(selector.value);
  applyLanguage(selector.value);
  selectTrack(selector.value);
});
selectTrack(selector.value);

const loadTimer = setTimeout(() => {
  showPlayerMessage('playerSlow');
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
        // The language menu stays, because it also switches the page text.
        for (const element of [document.querySelector('.video'), subtitle, subtitleStatus]) {
          element.hidden = true;
        }
        selector.querySelector('option[value="off"]').hidden = true;
        showPlayerMessage(event.data === 101 || event.data === 150 ? 'playerBlocked' : 'playerFailed');
      },
    },
  });
};

const api = document.createElement('script');
api.src = 'https://www.youtube.com/iframe_api';
api.async = true;
api.addEventListener('error', () => {
  clearTimeout(loadTimer);
  showPlayerMessage('playerNoLoad');
});
document.head.append(api);
