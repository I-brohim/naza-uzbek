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
    playerSlow: 'YouTube pleyeri juda uzoq yuklanmoqda.',
    playerNoLoad: 'YouTube pleyerini yuklab bo‘lmadi.',
    playerBlocked: 'The Guardian bu filmni boshqa saytlarda ko‘rsatishga ruxsat bermaydi.',
    playerFailed: 'YouTube filmni bu yerda ijro eta olmadi.',
    watchOnYouTube: 'YouTube’da subtitrlar bilan ko‘rish',
    back: 'Orqaga',
    lead: 'The Guardian bu filmni faqat YouTube’da va o‘z saytida ko‘rsatishga ruxsat beradi. Siz filmni YouTube’da ko‘rasiz, bu vosita esa u yerdagi videoga bizning subtitrlarimizni qo‘shadi. Har bir qurilmada buni bir marta sozlaysiz.',
    thisDevice: 'Shu qurilma',
    copyCode: 'Subtitr kodini nusxalash',
    copyFilm: 'Film havolasini nusxalash',
    copied: 'Nusxalandi',
    computerTitle: 'Kompyuterda',
    computerDrag: 'Bu tugmani xatcho‘plar paneliga sudrab qo‘ying: <a class="button bookmarklet"></a> <span class="hint">Panel ko‘rinmayaptimi? Ctrl+Shift+B ni, Mac’da esa ⌘+Shift+B ni bosing.</span>',
    computerOpen: '<a class="film-link" target="_blank" rel="noopener">Filmni YouTube’da oching</a>, so‘ng xatcho‘pni bosing. <span class="hint">Subtitrlar 1:03 dan boshlanadi. O‘chirish uchun xatcho‘pni yana bir marta bosing.</span>',
    computerAuto: 'Subtitrlar o‘zi yoqilishi uchun Tampermonkey yoki Violentmonkey brauzer kengaytmasini o‘rnating, so‘ng <a class="userscript">ushbu userscript’ni o‘rnating</a>.',
    iosTitle: 'iPhone yoki iPad’da',
    iosBookmark: 'Shu sahifani xatcho‘pga qo‘shing (Share → Add Bookmark yoki Поделиться → Добавить закладку). Keyin xatcho‘plarni ochib, «Edit» yoki «Изменить» tugmasini bosing: yangi xatcho‘p nomini <strong>NAZA</strong> deb qo‘ying, manzilini esa nusxalangan kod bilan almashtiring.',
    iosOpen: 'Filmni Safari’da oching: <button type="button" data-copy="film" data-i18n="copyFilm"></button> va havolani Safari manzil satriga joylashtiring. <span class="hint">Shunda film Safari’da ochiladi. YouTube ilovasi bu subtitrlarni ko‘rsata olmaydi.</span>',
    iosRun: 'Film ochilgach, xatcho‘plarni ochib, <strong>NAZA</strong>ni bosing. Videoni ishga tushiring: subtitrlar 1:03 dan boshlanadi.',
    androidTitle: 'Android’da',
    androidBookmark: 'Chrome’da shu sahifani xatcho‘pga qo‘shing (⋮, so‘ng ☆). Chiqqan xabarda «Edit» yoki «Изменить» tugmasini bosing, nomini <strong>NAZA</strong> deb qo‘ying va URL manzilini nusxalangan kod bilan almashtiring.',
    androidOpen: 'Filmni Chrome’da oching: <button type="button" data-copy="film" data-i18n="copyFilm"></button> va havolani Chrome manzil satriga joylashtiring. <span class="hint">Shunda film Chrome’da ochiladi. YouTube ilovasi bu subtitrlarni ko‘rsata olmaydi.</span>',
    androidRun: 'Film ochilgach, manzil satriga bosing, <strong>NAZA</strong> deb yozing va takliflar ichidan NAZA xatcho‘pini tanlang.',
    androidAuto: 'Android uchun Firefox’da buning o‘rniga Violentmonkey kengaytmasini qo‘shib, <a class="userscript">ushbu userscript’ni o‘rnatishingiz</a> mumkin. Shunda subtitrlar o‘zi yoqiladi.',
    tvTitle: 'Televizorda yoki YouTube ilovasida',
    tvText: 'U yerda bu subtitrlarni qo‘shib bo‘lmaydi. Buning o‘rniga YouTube The Guardian’ning inglizcha subtitrlarini o‘zbek tiliga mashina tarjimasi bilan o‘girib berishi mumkin: subtitrlarni yoqing, so‘ng subtitr sozlamalarida «Avtomatik tarjima» → «O‘zbek» ni tanlang. Bu tarjima bizniki emas, Google’niki.',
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
    playerSlow: 'Плеер YouTube загружается слишком долго.',
    playerNoLoad: 'Не удалось загрузить плеер YouTube.',
    playerBlocked: 'The Guardian не разрешает показывать этот фильм на других сайтах.',
    playerFailed: 'YouTube не смог воспроизвести фильм здесь.',
    watchOnYouTube: 'Смотреть на YouTube с субтитрами',
    back: 'Назад',
    lead: 'The Guardian разрешает показывать этот фильм только на YouTube и на своём сайте. Вы смотрите его на YouTube, а этот инструмент добавляет к видео наши субтитры. Настроить это нужно один раз на каждом устройстве.',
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
    iosOpen: 'Откройте фильм в Safari: <button type="button" data-copy="film" data-i18n="copyFilm"></button> и вставьте ссылку в адресную строку Safari. <span class="hint">Так фильм откроется в Safari. Приложение YouTube не может показывать эти субтитры.</span>',
    iosRun: 'Когда фильм откроется, откройте закладки и нажмите <strong>NAZA</strong>. Запустите видео: субтитры начинаются с 1:03.',
    androidTitle: 'На Android',
    androidBookmark: 'В Chrome добавьте эту страницу в закладки (⋮, затем ☆). В появившемся сообщении нажмите «Изменить», назовите закладку <strong>NAZA</strong> и замените её URL скопированным кодом.',
    androidOpen: 'Откройте фильм в Chrome: <button type="button" data-copy="film" data-i18n="copyFilm"></button> и вставьте ссылку в адресную строку Chrome. <span class="hint">Так фильм откроется в Chrome. Приложение YouTube не может показывать эти субтитры.</span>',
    androidRun: 'Когда фильм откроется, нажмите на адресную строку, введите <strong>NAZA</strong> и выберите закладку NAZA в подсказках.',
    androidAuto: 'В Firefox для Android можно вместо этого добавить расширение Violentmonkey и <a class="userscript">установить этот юзерскрипт</a>. Тогда субтитры будут включаться сами.',
    tvTitle: 'На телевизоре или в приложении YouTube',
    tvText: 'Там эти субтитры добавить нельзя. Вместо этого YouTube может машинно перевести английские субтитры The Guardian на русский: включите субтитры, затем в их настройках выберите «Автоперевод» → «Русский». Это перевод Google, а не наш.',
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
