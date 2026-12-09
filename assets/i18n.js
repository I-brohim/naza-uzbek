// Page text in Uzbek and Russian. Elements name their text with
// data-i18n (plain text), data-i18n-html (text with markup) or
// data-i18n-aria (aria-label). Uzbek is the default.
const strings = {
  uz: {
    indexTitle: 'NAZA',
    watchTitle: 'NAZA filmini subtitrlar bilan ko‘rish',
    watchWithSubtitles: 'Subtitrlar bilan ko‘rish',
    watchOnGuardian: 'The Guardian saytida ko‘rish',
    watchOnGuardianAria: 'The Guardian saytida ko‘rish (yangi oynada ochiladi)',
    subtitles: 'Subtitrlar',
    off: 'O‘chirilgan',
    loadingSubtitles: 'Subtitrlar yuklanmoqda…',
    subtitlesUnavailable: 'Subtitrlarni yuklab bo‘lmadi.',
    watchOnYouTube: 'YouTube’da subtitrlar bilan ko‘rish',
    thisDevice: 'Shu qurilma',
    copyCode: 'Subtitr kodini nusxalash',
    copyFilm: 'Film havolasini nusxalash',
    copied: 'Nusxalandi',
    computerTitle: 'Kompyuterda',
    computerDrag: 'Bu tugmani «bookmarks/закладки» paneliga sudrab qo‘ying: <a class="button bookmarklet"></a> <span class="hint">Panel ko‘rinmayaptimi? Ctrl+Shift+B ni, Mac’da esa ⌘+Shift+B ni bosing.</span>',
    computerOpen: '<a class="film-link" target="_blank" rel="noopener">Filmni YouTube’da oching</a>, so‘ng «bookmarks/закладки»dagi NAZA tugmasini bosing. <span class="hint">Subtitrlar 1:03 dan boshlanadi. O‘chirish uchun uni yana bir marta bosing.</span>',
    computerAuto: 'Subtitrlar o‘zi yoqilishi uchun Tampermonkey yoki Violentmonkey brauzer kengaytmasini o‘rnating, so‘ng <a class="userscript">ushbu userscript’ni o‘rnating</a>.',
    iosTitle: 'iPhone yoki iPad’da',
    iosBookmark: 'Shu sahifani «bookmarks/закладки»ga qo‘shing (Share → Add Bookmark yoki Поделиться → Добавить закладку). Keyin «bookmarks/закладки»ni ochib, «Edit» yoki «Изменить» tugmasini bosing: yangi saqlangan sahifa nomini <strong>NAZA</strong> deb qo‘ying, manzilini esa nusxalangan kod bilan almashtiring.',
    iosOpen: 'Filmni Safari’da oching: <button type="button" data-copy="film" data-i18n="copyFilm"></button> va havolani Safari manzil satriga joylashtiring.',
    iosRun: 'Film ochilgach, «bookmarks/закладки»ni ochib, <strong>NAZA</strong>ni bosing. Videoni ishga tushiring: subtitrlar 1:03 dan boshlanadi.',
    androidTitle: 'Android’da',
    androidBookmark: 'Chrome’da shu sahifani «bookmarks/закладки»ga qo‘shing (⋮, so‘ng ☆). Chiqqan xabarda «Edit» yoki «Изменить» tugmasini bosing, nomini <strong>NAZA</strong> deb qo‘ying va URL manzilini nusxalangan kod bilan almashtiring.',
    androidOpen: 'Filmni Chrome’da oching: <button type="button" data-copy="film" data-i18n="copyFilm"></button> va havolani Chrome manzil satriga joylashtiring.',
    androidRun: 'Film ochilgach, manzil satriga bosing, <strong>NAZA</strong> deb yozing va takliflar ichidan NAZA ni tanlang.',
    androidAuto: 'Android uchun Firefox’da buning o‘rniga Violentmonkey kengaytmasini qo‘shib, <a class="userscript">ushbu userscript’ni o‘rnatishingiz</a> mumkin. Shunda subtitrlar o‘zi yoqiladi.',
  },
  ru: {
    indexTitle: 'NAZA',
    watchTitle: 'Смотреть NAZA с субтитрами',
    watchWithSubtitles: 'Смотреть с субтитрами',
    watchOnGuardian: 'Смотреть на сайте The Guardian',
    watchOnGuardianAria: 'Смотреть на сайте The Guardian (откроется в новой вкладке)',
    subtitles: 'Субтитры',
    off: 'Выкл.',
    loadingSubtitles: 'Загрузка субтитров…',
    subtitlesUnavailable: 'Не удалось загрузить субтитры.',
    watchOnYouTube: 'Смотреть на YouTube с субтитрами',
    thisDevice: 'Это устройство',
    copyCode: 'Скопировать код субтитров',
    copyFilm: 'Скопировать ссылку на фильм',
    copied: 'Скопировано',
    computerTitle: 'На компьютере',
    computerDrag: 'Перетащите эту кнопку на панель закладок: <a class="button bookmarklet"></a> <span class="hint">Не видно панели? Нажмите Ctrl+Shift+B, а на Mac — ⌘+Shift+B.</span>',
    computerOpen: '<a class="film-link" target="_blank" rel="noopener">Откройте фильм на YouTube</a>, затем нажмите на закладку. <span class="hint">Субтитры начинаются с 1:03. Чтобы выключить их, нажмите на закладку ещё раз.</span>',
    computerAuto: 'Чтобы субтитры включались сами, установите расширение браузера Tampermonkey или Violentmonkey, а затем <a class="userscript">установите этот юзерскрипт</a>.',
    iosTitle: 'На iPhone или iPad',
    iosBookmark: 'Добавьте эту страницу в закладки (Поделиться → Добавить закладку). Затем откройте закладки, нажмите «Изменить», назовите новую закладку <strong>NAZA</strong> и замените её адрес скопированным кодом.',
    iosOpen: 'Откройте фильм в Safari: <button type="button" data-copy="film" data-i18n="copyFilm"></button> и вставьте ссылку в адресную строку Safari.',
    iosRun: 'Когда фильм откроется, откройте закладки и нажмите <strong>NAZA</strong>. Запустите видео: субтитры начинаются с 1:03.',
    androidTitle: 'На Android',
    androidBookmark: 'В Chrome добавьте эту страницу в закладки (⋮, затем ☆). В появившемся сообщении нажмите «Изменить», назовите закладку <strong>NAZA</strong> и замените её URL скопированным кодом.',
    androidOpen: 'Откройте фильм в Chrome: <button type="button" data-copy="film" data-i18n="copyFilm"></button> и вставьте ссылку в адресную строку Chrome.',
    androidRun: 'Когда фильм откроется, нажмите на адресную строку, введите <strong>NAZA</strong> и выберите закладку NAZA в подсказках.',
    androidAuto: 'В Firefox для Android можно вместо этого добавить расширение Violentmonkey и <a class="userscript">установить этот юзерскрипт</a>. Тогда субтитры будут включаться сами.',
  },
};

const storageKey = 'naza-subtitle-language';
let current = 'uz';

export const t = key => strings[current][key];

// The saved subtitle choice: 'uz', 'ru' or 'off'.
export function savedChoice() {
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

export function saveChoice(value) {
  try {
    localStorage.setItem(storageKey, value);
  } catch {
    // Browser settings can prevent saving the choice between visits.
  }
}

// Switches all page text. 'off' and unknown values keep the current language.
export function applyLanguage(language) {
  if (!Object.hasOwn(strings, language)) return current;
  current = language;
  document.documentElement.lang = language;
  // Markup first, so text keys inside it get filled too.
  for (const element of document.querySelectorAll('[data-i18n-html]')) element.innerHTML = t(element.dataset.i18nHtml);
  for (const element of document.querySelectorAll('[data-i18n]')) element.textContent = t(element.dataset.i18n);
  for (const element of document.querySelectorAll('[data-i18n-aria]')) element.setAttribute('aria-label', t(element.dataset.i18nAria));
  return current;
}
