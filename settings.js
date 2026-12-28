/* ATC Aviation Weather - translate Persian UI and interpretation text to the selected language. */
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
  // Translate Persian text throughout the visible app, while preserving raw aviation data and controls.
  const RAW_EXCLUSIONS = 'script,style,noscript,textarea,input,select,option,pre,code,.raw-message-box,.apk-home-raw-metar,.chip-codes,.icao-code,.atc-language-option,#atc-current-language,[data-no-translate]';
  let language = localStorage.getItem('atc_language') || 'en';
  let translationCache = {};
  try { translationCache = JSON.parse(localStorage.getItem('atc_translation_cache') || '{}'); } catch (_) {}
  const pending = new Map();
  let observer = null, scheduled = false, applying = false;
  const MAX_CACHE = 1200;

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

  function roots() {
    return document.body ? [document.body] : [];
  }
  function isProtected(node) {
    const parent = node.parentElement;
    if (!parent || parent.closest(RAW_EXCLUSIONS)) return true;
    const value = node.nodeValue || '';
    if (!value.trim() || !/[\p{L}]/u.test(value)) return true;
    const isInterpretation = !!parent.closest('#metar-persian-interpretation, #taf-persian-interpretation');
    const hasPersianScript = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/u.test(value);
    // Translate Persian UI text everywhere. Also translate English interpretation prose
    // when Persian is selected; leave all other English UI and aviation data unchanged.
    if (!hasPersianScript && !(language === 'fa' && isInterpretation && /[A-Za-z]/.test(value))) return true;
    // Do not translate strings that consist only of aviation codes/tokens.
    if (/^[A-Z0-9\s./:+_\-=(),]+$/.test(value.trim())) return true;
    return false;
  }
  function saveCache() {
    try {
      const keys = Object.keys(translationCache);
      if (keys.length > MAX_CACHE) keys.slice(0, keys.length - MAX_CACHE).forEach(key => delete translationCache[key]);
      localStorage.setItem('atc_translation_cache', JSON.stringify(translationCache));
    } catch (_) {}
  }
  // Preserve operational identifiers, coded groups, levels, times, numbers and units.
  const TOKEN_RE = /\b(?:[A-Z]{4}\b|(?:METAR|SPECI|TAF|SNOWTAM|SIGMET|AIRMET|CAVOK|NSW|NOSIG|BECMG|TEMPO|PROB\d{2}|FM\d{6}|TL\d{4}|VFR|MVFR|IFR|LIFR|ILS|RNP|VOR|NDB|AGL|MSL|UTC|CB|TCU|FEW|SCT|BKN|OVC|VV|SKC|CLR|NSC|FG|BR|RA|SN|TS|DZ|HZ|FU|DU|SA|SQ|FC|GR|GS|UP|VA|IC)\b|\bFL\d{2,3}\b|\b\d{1,4}(?:,\d{3})*(?:\.\d+)?\s?(?:FT|KT|NM|SM|M|KM|°C|C|%|hPa|mb)\b|\b\d{1,2}:\d{2}(?:Z|\s?UTC)?\b|\b\d{6}Z\b|\b\d{1,4}\/\d{1,4}\b)/g;
  function maskTokens(source) {
    const tokens = [];
    const masked = source.replace(TOKEN_RE, token => {
      const key = 'ZXQ' + tokens.length + 'QXZ';
      tokens.push([key, token]);
      return key;
    });
    return {masked, tokens};
  }
  function restoreTokens(value, tokens) {
    let output = value;
    for (const [key, token] of tokens) output = output.split(key).join(token);
    return output;
  }
  async function translateText(source, target) {
    const cacheKey = target + '|' + source;
    if (Object.prototype.hasOwnProperty.call(translationCache, cacheKey)) return translationCache[cacheKey];
    if (pending.has(cacheKey)) return pending.get(cacheKey);
    const task = (async () => {
      const protectedText = maskTokens(source);
      const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=' +
        encodeURIComponent(target) + '&dt=t&q=' + encodeURIComponent(protectedText.masked);
      const response = await fetch(url, {cache:'force-cache'});
      if (!response.ok) throw new Error('Translation service HTTP ' + response.status);
      const data = await response.json();
      const translated = Array.isArray(data?.[0]) ? data[0].map(part => part?.[0] || '').join('') : '';
      if (!translated) throw new Error('Empty translation');
      const restored = restoreTokens(translated, protectedText.tokens);
      translationCache[cacheKey] = restored;
      return restored;
    })();
    pending.set(cacheKey, task);
    try { return await task; } finally { pending.delete(cacheKey); }
  }
  function setStatus(message, isError=false) {
    const el = document.getElementById('atc-translation-status');
    if (el) { el.textContent = message; el.style.color = isError ? '#b91c1c' : '#475569'; }
  }
  function collectTextNodes() {
    const found = new Set();
    roots().forEach(root => {
      if (root.matches(RAW_EXCLUSIONS) || root.closest(RAW_EXCLUSIONS)) return;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (!isProtected(node)) found.add(node);
      }
    });
    return Array.from(found);
  }
  async function applyTranslations() {
    if (applying) return;
    applying = true;
    let failed = 0;
    try {
      const nodes = collectTextNodes();
      for (let i=0; i<nodes.length; i+=3) {
        const batch = nodes.slice(i,i+3);
        await Promise.all(batch.map(async node => {
          if (node.__atcLastTranslatedText !== undefined &&
              node.nodeValue !== node.__atcLastTranslatedText) {
            node.__atcOriginalText = node.nodeValue;
            node.__atcAppliedLanguage = null;
          }
          if (node.__atcOriginalText === undefined) node.__atcOriginalText = node.nodeValue;
          const original = node.__atcOriginalText;
          // Persian source text remains unchanged in Persian; English interpretation prose
          // is translated to Persian, while protected aviation tokens are masked/restored.
          if (language === 'fa' && /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/u.test(original)) {
            node.nodeValue = original;
            node.__atcAppliedLanguage = 'fa';
            node.__atcLastTranslatedText = original;
            return;
          }
          if (node.__atcAppliedLanguage === language) return;
          try {
            const result = await translateText(original, language);
            node.nodeValue = result;
            node.__atcAppliedLanguage = language;
            node.__atcLastTranslatedText = result;
          } catch (_) {
            failed++;
            node.nodeValue = original;
            node.__atcAppliedLanguage = language;
            node.__atcLastTranslatedText = original;
          }
        }));
      }
      saveCache();
      setStatus(failed ? 'Some interpretation text could not be translated; original text was kept.' : 'Interpretation language updated.', failed > 0);
    } finally {
      applying = false;
    }
  }
  function scheduleTranslations() {
    if (scheduled) return;
    scheduled = true;
    setTimeout(() => {
      scheduled = false;
      if (!applying) applyTranslations();
    }, 120);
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
    setStatus('Updating interpretation language…');
    await applyTranslations();
  }
  function init() {
    const settingsButton = document.getElementById('btn-open-settings');
    if (settingsButton) settingsButton.addEventListener('click', () => {
      renderLanguageOptions(document.getElementById('atc-language-search')?.value || '');
      const modal = document.getElementById('atc-settings-modal');
      if (modal && window.bootstrap) bootstrap.Modal.getOrCreateInstance(modal).show();
    });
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
      if (typeof renderQuickChips === 'function') renderQuickChips('iran');
    }
    const currentFilterLabel = document.getElementById('filter-btn-iran');
    if (currentFilterLabel) currentFilterLabel.textContent = 'My region';
    applyTranslations();
    observer = new MutationObserver(records => {
      const allowed = roots();
      const changed = records.some(record => {
        const target = record.target.nodeType === Node.TEXT_NODE ? record.target.parentElement : record.target;
        return target && allowed.some(root => root === target || root.contains(target));
      });
      if (changed) scheduleTranslations();
    });
    roots().forEach(root => observer.observe(root,{subtree:true,childList:true,characterData:true}));
    // Re-observe interpretation panels created later by the weather renderer.
    const panelObserver = new MutationObserver(() => {
      if (!observer) return;
      roots().forEach(root => {
        try { observer.observe(root,{subtree:true,childList:true,characterData:true}); } catch (_) {}
      });
      scheduleTranslations();
    });
    panelObserver.observe(document.body,{subtree:true,childList:true});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
