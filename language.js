// Only the two general links for the App Store run this script. Explicit locale
// paths from PitchMeter or the language menu always work without JavaScript.
(() => {
  const path = document.currentScript.dataset.path;
  function match(tag) {
    const parts = tag.toLowerCase().replaceAll('_', '-').split('-');
    const base = parts[0];
    if (base === 'zh') {
      if (parts.includes('hant')) return 'zh-Hant';
      if (parts.includes('hans')) return 'zh-Hans';
      return ['tw', 'hk', 'mo'].includes(parts[1]) ? 'zh-Hant' : 'zh-Hans';
    }
    if (['en', 'ja', 'ko', 'fr', 'ru', 'es', 'ar'].includes(base)) return base;
  }
  // Previous versions linked directly to the English section using #en.
  const languages = navigator.languages || [navigator.language];
  const locale = location.hash === '#en' ? 'en' : languages.map(match).find(Boolean) || 'en';
  location.replace('./' + locale + '/' + path);
})();
