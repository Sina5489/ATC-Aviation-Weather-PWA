/* ATC Aviation Weather - language, direction, regional airport settings */
/* Automated syntax validation is configured in .github/workflows/validate-settings.yml. */
(() => {
  'use strict';
  const LANGUAGES = [
    {code:'en',name:'English',native:'English',dir:'ltr'},
    {code:'fa',name:'Persian',native:'فارسی',dir:'rtl'},
    {code:'ar',name:'Arabic',native:'العربية',dir:'rtl'},
    {code:'ur',name:'Urdu',native:'اردو',dir:'rtl'},
    {code:'he',name:'Hebrew',native:'עברית',dir:'rtl'},
    {code:'tr',name:'Turkish',native:'Türkçe',dir:'ltr'},
    {code:'nl',name:'Dutch',native:'Nederlands',dir:'ltr'},
    {code:'de',name:'German',native:'Deutsch',dir:'ltr'},
    {code:'fr',name:'French',native:'Français',dir:'ltr'},
    {code:'es',name:'Spanish',native:'Español',dir:'ltr'},
    {code:'pt',name:'Portuguese',native:'Português',dir:'ltr'},
    {code:'it',name:'Italian',native:'Italiano',dir:'ltr'},
    {code:'ru',name:'Russian',native:'Русский',dir:'ltr'},
    {code:'zh-CN',name:'Chinese (Simplified)',native:'简体中文',dir:'ltr'},
    {code:'ja',name:'Japanese',native:'日本語',dir:'ltr'},
    {code:'ko',name:'Korean',native:'한국어',dir:'ltr'},
    {code:'hi',name:'Hindi',native:'हिन्दी',dir:'ltr'},
    {code:'el',name:'Greek',native:'Ελληνικά',dir:'ltr'},
    {code:'pl',name:'Polish',native:'Polski',dir:'ltr'},
    {code:'sv',name:'Swedish',native:'Svenska',dir:'ltr'}
  ];
  const RTL = new Set(['fa','ar','ur','he']);
  const TZ_AIRPORTS = {
    'Asia/Tehran':['OIIE','OIII','OIMM','OISS','OIFM','OITT','OIKB','OIAW','OIBK','OIZH'],
    'Europe/Amsterdam':['EHAM','EHRD','EDDF','LFPG','EGLL','LTFM'],
    'Europe/London':['EGLL','LFPG','EDDF','EHAM','EHRD'],
    'Europe/Paris':['LFPG','EDDF','EGLL','EHAM','EHRD'],
    'Europe/Berlin':['EDDF','LFPG','EGLL','EHAM','EHRD'],
    'Europe/Istanbul':['LTFM','EHAM','EDDF','LFPG'],
    'Asia/Dubai':['OMDB','OMAA','OOMS','OTHH','OEJN'],
    'Asia/Qatar':['OTHH','OMDB','OMAA','OOMS'],
    'Asia/Muscat':['OOMS','OMDB','OMAA','OTHH'],
    'Asia/Kuwait':['OKBK','OMDB','ORBI','OTHH'],
    'Asia/Baghdad':['ORBI','OKBK','OMDB','OTHH'],
    'Asia/Riyadh':['OEJN','OMDB','OTHH','OMAA'],
    'Asia/Karachi':['OPIS','OMDB','OMAA','OOMS'],
    'Asia/Tokyo':['RJTT','KJFK','KLAX'],
    'America/New_York':['KJFK','EGLL','LFPG','EDDF'],
    'America/Los_Angeles':['KLAX','KJFK','RJTT']
  };
  let language = localStorage.getItem('atc_language') || 'en';
  let translationCache = {};
  try { translationCache = JSON.parse(localStorage.getItem('atc_translation_cache') || '{}'); } catch (_) {}
  let observer = null;
  let translationRun = false;
  let rerunRequested = false;

  function getRegionalAirportIcaos() {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (TZ_AIRPORTS[tz]) return TZ_AIRPORTS[tz];
    const region = (navigator.language || 'en-US').split('-')[1] || '';
    const byRegion = {
      IR:TZ_AIRPORTS['Asia/Tehran'], NL:TZ_AIRPORTS['Europe/Amsterdam'],
      GB:TZ_AIRPORTS['Europe/London'], FR:TZ_AIRPORTS['Europe/Paris'],
      DE:TZ_AIRPORTS['Europe/Berlin'], TR:TZ_AIRPORTS['Europe/Istanbul'],
      AE:TZ_AIRPORTS['Asia/Dubai'], QA:TZ_AIRPORTS['Asia/Qatar'],
      OM:TZ_AIRPORTS['Asia/Muscat'], KW:TZ_AIRPORTS['Asia/Kuwait'],
      IQ:TZ_AIRPORTS['Asia/Baghdad'], SA:TZ_AIRPORTS['Asia/Riyadh'],
      PK:TZ_AIRPORTS['Asia/Karachi'], JP:TZ_AIRPORTS['Asia/Tokyo'],
      US:TZ_AIRPORTS['America/New_York']
    };
    return byRegion[region] || ['EGLL','LFPG','EDDF','EHAM','LTFM'];
  }
  window.getRegionalAirportIcaos = getRegionalAirportIcaos;

  function isRawOrProtected(node) {
    const el = node.parentElement;
    if (!el) return true;
    if (el.closest('script,style,noscript,textarea,input,select,option,pre,code,.raw-message-box,.apk-home-raw-metar,.chip-codes,.icao-code,#live-utc-clock,.header-title,.header-airport-pill,[data-no-translate]')) return true;
    const value = (node.nodeValue || '').trim();
    if (!value || /^[A-Z0-9\s./:+\-•]+$/.test(value)) return true;
    return false;
  }
  function saveCache() {
    try {
      const keys = Object.keys(translationCache);
      if (keys.length > 1200) keys.slice(0, keys.length - 1200).forEach(k => delete translationCache[k]);
      localStorage.setItem('atc_translation_cache', JSON.stringify(translationCache));
    } catch (_) {}
  }
  async function translateText(source, target) {
    const key = target + '|' + source;
    if (translationCache[key]) return translationCache[key];
    const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=' +
      encodeURIComponent(target) + '&dt=t&q=' + encodeURIComponent(source);
    const response = await fetch(url, {cache:'force-cache'});
    if (!response.ok) throw new Error('Translation service HTTP ' + response.status);
    const data = await response.json();
    const result = Array.isArray(data?.[0]) ? data[0].map(part => part?.[0] || '').join('') : '';
    if (!result) throw new Error('Empty translation');
    translationCache[key] = result;
    return result;
  }
  function setStatus(message, isError=false) {
    const el = document.getElementById('atc-translation-status');
    if (el) { el.textContent = message; el.style.color = isError ? '#b91c1c' : '#475569'; }
  }
  async function applyTranslations() {
    if (translationRun) { rerunRequested = true; return; }
    translationRun = true;
    try {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (isRawOrProtected(node)) continue;
        if (node.__atcAppliedLanguage === language) continue;
        if (node.__atcOriginalText === undefined) node.__atcOriginalText = node.nodeValue;
        const source = node.__atcOriginalText;
        if (!source.trim()) continue;
        const hasPersianScript = /[\u0600-\u06FF]/.test(source);
        if ((language === 'fa' && hasPersianScript) || (language === 'en' && !hasPersianScript)) {
          node.nodeValue = source;
          node.__atcAppliedLanguage = language;
          node.__atcLastTranslatedText = source;
          continue;
        }
        nodes.push(node);
      }
      let failed = 0;
      for (let i=0; i<nodes.length; i+=5) {
        const batch = nodes.slice(i,i+5);
        await Promise.all(batch.map(async node => {
          try {
            const translated = await translateText(node.__atcOriginalText, language);
            node.nodeValue = translated;
            node.__atcAppliedLanguage = language;
            node.__atcLastTranslatedText = translated;
          } catch (error) {
            failed++;
            node.nodeValue = node.__atcOriginalText;
            node.__atcAppliedLanguage = language;
            node.__atcLastTranslatedText = node.__atcOriginalText;
          }
        }));
      }
      saveCache();
      setStatus(failed ? 'Some text could not be translated. Check your internet connection.' : 'Language updated.', failed > 0);
    } finally {
      translationRun = false;
      if (rerunRequested) { rerunRequested = false; applyTranslations(); }
    }
  }
  function applyDirection() {
    const dir = RTL.has(language) ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
    document.body.dir = dir;
    document.body.classList.toggle('locale-rtl', dir === 'rtl');
    document.body.classList.toggle('locale-ltr', dir === 'ltr');
    const header = document.querySelector('.atc-header');
    if (header) header.setAttribute('dir','ltr');
    const title = document.getElementById('atc-current-language');
    const selected = LANGUAGES.find(item => item.code === language);
    if (title && selected) title.textContent = 'Selected: ' + selected.name + ' (' + selected.native + ')';
  }
  function renderLanguageOptions(query='') {
    const host = document.getElementById('atc-language-list');
    if (!host) return;
    host.innerHTML = '';
    LANGUAGES.filter(item => (item.name+' '+item.native+' '+item.code).toLowerCase().includes(query.toLowerCase()))
      .forEach(item => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'atc-language-option' + (item.code === language ? ' active' : '');
        button.innerHTML = '<span>'+item.native+'</span><small>'+item.name+'</small>';
        button.addEventListener('click', () => chooseLanguage(item.code));
        host.appendChild(button);
      });
  }
  async function chooseLanguage(code) {
    if (!LANGUAGES.some(item => item.code === code)) return;
    language = code;
    localStorage.setItem('atc_language', code);
    applyDirection();
    renderLanguageOptions(document.getElementById('atc-language-search')?.value || '');
    setStatus('Updating language…');
    await applyTranslations();
  }
  function init() {
    const settingsButton = document.getElementById('btn-open-settings');
    if (settingsButton) {
      settingsButton.addEventListener('click', () => {
        renderLanguageOptions(document.getElementById('atc-language-search')?.value || '');
        const modal = document.getElementById('atc-settings-modal');
        if (modal && window.bootstrap) bootstrap.Modal.getOrCreateInstance(modal).show();
      });
    }
    const search = document.getElementById('atc-language-search');
    if (search) search.addEventListener('input', () => renderLanguageOptions(search.value));
    renderLanguageOptions();
    applyDirection();
    if (typeof window.renderQuickChips === 'function') {
      const originalRender = window.renderQuickChips;
      window.renderQuickChips = function(filter='iran', searchQuery='') {
        if (filter === 'iran' && !searchQuery) {
          const codes = getRegionalAirportIcaos();
          const regionList = codes.filter(code => Array.isArray(AIRPORTS) && AIRPORTS.some(a => a.icao === code));
          if (regionList.length && document.getElementById('quick-chips-wrapper')) {
            const host = document.getElementById('quick-chips-wrapper');
            const oldFilter = window.chipFilter;
            chipFilter = filter;
            ['iran','intl','all'].forEach(f => document.getElementById('filter-btn-'+f)?.classList.toggle('active',f===filter));
            host.innerHTML = '';
            regionList.slice(0,20).forEach(code => {
              const apt = AIRPORTS.find(a => a.icao === code);
              if (!apt) return;
              const chip = document.createElement('div');
              chip.className = 'apk-station-chip '+(apt.icao===currentAirport?.icao?'selected ':'')+(apt.icao.startsWith('OI')?'domestic':'intl');
              chip.innerHTML = '<div class="chip-codes">'+apt.icao+(apt.iata?' <span class="chip-iata"> / '+apt.iata+'</span>':'')+'</div><div class="chip-name-fa">'+(apt.nameEn || apt.nameFa || apt.icao)+'</div>';
              chip.onclick = () => selectAirport(apt);
              host.appendChild(chip);
            });
            return;
          }
        }
        return originalRender(filter,searchQuery);
      };
    }
    if (typeof renderQuickChips === 'function') renderQuickChips('iran');
    const currentFilterLabel = document.getElementById('filter-btn-iran');
    if (currentFilterLabel) currentFilterLabel.textContent = 'My region';
    applyTranslations();
    observer = new MutationObserver(records => {
      let needsTranslation = false;
      for (const record of records) {
        if (record.type === 'characterData') {
          const node = record.target;
          if (node.__atcLastTranslatedText !== undefined &&
              node.nodeValue !== node.__atcLastTranslatedText) {
            node.__atcOriginalText = node.nodeValue;
            node.__atcAppliedLanguage = null;
            node.__atcLastTranslatedText = undefined;
            needsTranslation = true;
          }
        } else if (record.addedNodes && record.addedNodes.length) {
          needsTranslation = true;
        }
      }
      if (needsTranslation && !translationRun) applyTranslations();
    });
    observer.observe(document.body,{subtree:true,childList:true,characterData:true});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();