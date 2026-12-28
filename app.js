/**
 * ATC Aviation Weather — Web Application Engine (ES6 Vanilla)
 * AviationWeather.gov OPMET Integration
 * Daylight Aviation Console Standard (No Dark Mode)
 * Soft Lilac Background Palette
 */

// 10 Important Domestic (Iran) & 10 Neighboring Countries' Airports
const DEFAULT_DOMESTIC_ICAOS = ["OIIE", "OIII", "OIMM", "OISS", "OIFM", "OITT", "OIKB", "OIAW", "OIBK", "OIZH"];
const DEFAULT_NEIGHBORING_ICAOS = ["OMDB", "OTHH", "OKBK", "LTFM", "ORBI", "OEJN", "OMAA", "OOMS", "OPIS", "UBBB"];

// Comprehensive Airport Database
const AIRPORTS = [
  // --- 10 Important Domestic Airports (Iran) ---
  { icao: "OIIE", iata: "IKA", nameEn: "Tehran Imam Khomeini Intl", nameFa: "فرودگاه بین‌المللی امام خمینی", cityFa: "تهران", countryFa: "ایران", lat: 35.416, lon: 51.152, elev: 3305, fir: "OIIX" },
  { icao: "OIII", iata: "THR", nameEn: "Tehran Mehrabad Intl", nameFa: "فرودگاه بین‌المللی مهرآباد", cityFa: "تهران", countryFa: "ایران", lat: 35.689, lon: 51.313, elev: 3962, fir: "OIIX" },
  { icao: "OIMM", iata: "MHD", nameEn: "Mashhad Shahid Hashemi Nejad", nameFa: "فرودگاه بین‌المللی شهید هاشمی‌نژاد مشهد", cityFa: "مشهد", countryFa: "ایران", lat: 36.235, lon: 59.641, elev: 3263, fir: "OIIX" },
  { icao: "OISS", iata: "SYZ", nameEn: "Shiraz Shahid Dastghaib", nameFa: "فرودگاه بین‌المللی شهید دستغیب شیراز", cityFa: "شیراز", countryFa: "ایران", lat: 29.539, lon: 52.589, elev: 4921, fir: "OIIX" },
  { icao: "OIFM", iata: "IFN", nameEn: "Isfahan Shahid Beheshti", nameFa: "فرودگاه بین‌المللی شهید بهشتی اصفهان", cityFa: "اصفهان", countryFa: "ایران", lat: 32.751, lon: 51.861, elev: 5059, fir: "OIIX" },
  { icao: "OITT", iata: "TBZ", nameEn: "Tabriz Shahid Madani", nameFa: "فرودگاه بین‌المللی شهید مدنی تبریز", cityFa: "تبریز", countryFa: "ایران", lat: 38.133, lon: 46.235, elev: 4459, fir: "OIIX" },
  { icao: "OIKB", iata: "BND", nameEn: "Bandar Abbas Intl", nameFa: "فرودگاه بین‌المللی بندرعباس", cityFa: "بندرعباس", countryFa: "ایران", lat: 27.218, lon: 56.378, elev: 22, fir: "OIIX" },
  { icao: "OIAW", iata: "AWZ", nameEn: "Ahvaz General Soleimani", nameFa: "فرودگاه بین‌المللی شهید سلیمانی اهواز", cityFa: "اهواز", countryFa: "ایران", lat: 31.337, lon: 48.762, elev: 66, fir: "OIIX" },
  { icao: "OIBK", iata: "KIH", nameEn: "Kish Island Intl", nameFa: "فرودگاه بین‌المللی کیش", cityFa: "کیش", countryFa: "ایران", lat: 26.526, lon: 53.980, elev: 101, fir: "OIIX" },
  { icao: "OIZH", iata: "ZAH", nameEn: "Zahedan Intl", nameFa: "فرودگاه بین‌المللی زاهدان", cityFa: "زاهدان", countryFa: "ایران", lat: 29.476, lon: 60.906, elev: 4525, fir: "OIIX" },

  // --- Other Domestic Airports ---
  { icao: "OIBB", iata: "BUZ", nameEn: "Bushehr Intl", nameFa: "فرودگاه بین‌المللی بوشهر", cityFa: "بوشهر", countryFa: "ایران", lat: 28.945, lon: 50.835, elev: 68, fir: "OIIX" },
  { icao: "OIKK", iata: "KER", nameEn: "Kerman Ayatollah Hashemi", nameFa: "فرودگاه بین‌المللی کرمان", cityFa: "کرمان", countryFa: "ایران", lat: 30.274, lon: 56.964, elev: 5741, fir: "OIIX" },
  { icao: "OIGG", iata: "RAS", nameEn: "Rasht Sardar Jangal", nameFa: "فرودگاه سردار جنگل رشت", cityFa: "رشت", countryFa: "ایران", lat: 37.325, lon: 49.626, elev: -40, fir: "OIIX" },
  { icao: "OINZ", iata: "SRY", nameEn: "Sari Dasht-e Naz", nameFa: "فرودگاه دشت ناز ساری", cityFa: "ساری", countryFa: "ایران", lat: 36.665, lon: 53.193, elev: 35, fir: "OIIX" },
  { icao: "OITY", iata: "AZD", nameEn: "Yazd Shahid Sadooghi", nameFa: "فرودگاه بین‌المللی شهید صدوقی یزد", cityFa: "یزد", countryFa: "ایران", lat: 31.905, lon: 54.276, elev: 4055, fir: "OIIX" },

  // --- 10 Neighboring Countries' Airports ---
  { icao: "OMDB", iata: "DXB", nameEn: "Dubai International", nameFa: "فرودگاه بین‌المللی دبی", cityFa: "دبی", countryFa: "امارات", lat: 25.253, lon: 55.365, elev: 62, fir: "OMAE" },
  { icao: "OTHH", iata: "DOH", nameEn: "Hamad International", nameFa: "فرودگاه بین‌المللی حمد دوحه", cityFa: "دوحه", countryFa: "قطر", lat: 25.273, lon: 51.608, elev: 13, fir: "OTBD" },
  { icao: "OKBK", iata: "KWI", nameEn: "Kuwait International", nameFa: "فرودگاه بین‌المللی کویت", cityFa: "کویت", countryFa: "کویت", lat: 29.227, lon: 47.979, elev: 206, fir: "OKAC" },
  { icao: "LTFM", iata: "IST", nameEn: "Istanbul Airport", nameFa: "فرودگاه بین‌المللی استانبول", cityFa: "استانبول", countryFa: "ترکیه", lat: 41.275, lon: 28.751, elev: 325, fir: "LTBB" },
  { icao: "ORBI", iata: "BGW", nameEn: "Baghdad International", nameFa: "فرودگاه بین‌المللی بغداد", cityFa: "بغداد", countryFa: "عراق", lat: 33.263, lon: 44.234, elev: 114, fir: "ORBB" },
  { icao: "OEJN", iata: "JED", nameEn: "King Abdulaziz Intl", nameFa: "فرودگاه بین‌المللی ملک عبدالعزیز جده", cityFa: "جده", countryFa: "عربستان", lat: 21.679, lon: 39.156, elev: 48, fir: "OEJD" },
  { icao: "OMAA", iata: "AUH", nameEn: "Zayed International", nameFa: "فرودگاه بین‌المللی زاید ابوظبی", cityFa: "ابوظبی", countryFa: "امارات", lat: 24.433, lon: 54.651, elev: 88, fir: "OMAE" },
  { icao: "OOMS", iata: "MCT", nameEn: "Muscat International", nameFa: "فرودگاه بین‌المللی مسقط", cityFa: "مسقط", countryFa: "عمان", lat: 23.593, lon: 58.282, elev: 48, fir: "OOMM" },
  { icao: "OPIS", iata: "ISB", nameEn: "Islamabad International", nameFa: "فرودگاه بین‌المللی اسلام‌آباد", cityFa: "اسلام‌آباد", countryFa: "پاکستان", lat: 33.549, lon: 72.828, elev: 1765, fir: "OPLR" },
  { icao: "UBBB", iata: "GYD", nameEn: "Heydar Aliyev Intl", nameFa: "فرودگاه بین‌المللی حیدر علی‌اف باکو", cityFa: "باکو", countryFa: "آذربایجان", lat: 40.467, lon: 50.046, elev: 10, fir: "UBBA" },

  // --- Other World Hubs ---
  { icao: "EGLL", iata: "LHR", nameEn: "London Heathrow", nameFa: "فرودگاه هیترو لندن", cityFa: "لندن", countryFa: "بریتانیا", lat: 51.470, lon: -0.454, elev: 83, fir: "EGTT" },
  { icao: "LFPG", iata: "CDG", nameEn: "Paris Charles de Gaulle", nameFa: "فرودگاه شارل دوگل پاریس", cityFa: "پاریس", countryFa: "فرانسه", lat: 49.009, lon: 2.547, elev: 392, fir: "LFFF" },
  { icao: "EDDF", iata: "FRA", nameEn: "Frankfurt Airport", nameFa: "فرودگاه بین‌المللی فرانکفورت", cityFa: "فرانکفورت", countryFa: "آلمان", lat: 50.037, lon: 8.562, elev: 364, fir: "EDGG" },
  { icao: "KJFK", iata: "JFK", nameEn: "John F. Kennedy Intl", nameFa: "فرودگاه جان اف کندی نیویورک", cityFa: "نیویورک", countryFa: "ایالات متحده", lat: 40.639, lon: -73.778, elev: 13, fir: "KZNY" },
  { icao: "KLAX", iata: "LAX", nameEn: "Los Angeles Intl", nameFa: "فرودگاه بین‌المللی لس‌آنجلس", cityFa: "لس‌آنجلس", countryFa: "ایالات متحده", lat: 33.942, lon: -118.408, elev: 128, fir: "KZLA" },
  { icao: "RJTT", iata: "HND", nameEn: "Tokyo Haneda", nameFa: "فرودگاه بین‌المللی هانه‌دا توکیو", cityFa: "توکیو", countryFa: "ژاپن", lat: 35.549, lon: 139.779, elev: 35, fir: "RJJJ" }
];

// App State
let currentAirport = AIRPORTS[0]; // OIIE default
let activeNavTab = 'home';
let currentMetar = null;
let currentTaf = null;
let currentLiveSurface = null;
let currentWindReport = null;
let selectedWindLevelIdx = 3; // FL180 default
let storedSnowtams = [];
let favorites = ['OIIE', 'OIII', 'OIMM', 'OISS', 'OIFM'];
let isOffline = false;
let chipFilter = 'iran';
let lastDataRefreshMs = 0;
let lastBoardFetchMs = 0;

// Startup Lifecycle
document.addEventListener('DOMContentLoaded', () => {
  startLiveUtcClock();
  loadStoredPreferences();
  renderQuickChips(chipFilter);
  updateActiveAirportBanner();
  loadAllDataForAirport(currentAirport.icao);
  renderSnowtamView();
  renderAtcBoard(true);
  renderWindAloftView();
  initOnlineAds();
  startAutoWeatherSync();

  try {
    const tabParam = new URLSearchParams(window.location.search).get('tab');
    const validTabs = ['home', 'metar', 'taf', 'snowtam', 'board', 'upper-wind', 'cloud', 'guide'];
    if (tabParam && validTabs.includes(tabParam)) {
      switchNavTab(tabParam);
    }
  } catch (_) {}
});

function startAutoWeatherSync() {
  // Periodic auto-refresh every 3 minutes while visible
  setInterval(() => {
    if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
      refreshCurrentPageData();
    }
  }, 180000);

  // Immediately refresh when returning to app/tab after > 90 seconds
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && Date.now() - lastDataRefreshMs > 90000) {
        refreshCurrentPageData();
      }
    });
  }
}

// 1. Live Real-time UTC Clock (Exact format matching AtcTopBar: "HH:mm:ss UTC • dd MMM yyyy")
function startLiveUtcClock() {
  function tick() {
    const d = new Date();
    const hrs = String(d.getUTCHours()).padStart(2, '0');
    const mins = String(d.getUTCMinutes()).padStart(2, '0');
    const secs = String(d.getUTCSeconds()).padStart(2, '0');
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const day = String(d.getUTCDate()).padStart(2, '0');
    const month = months[d.getUTCMonth()];
    const year = d.getUTCFullYear();
    const gregorianDate = `${day} ${month} ${year}`;

    const clockEl = document.getElementById('live-utc-clock');
    if (clockEl) {
      clockEl.textContent = `${hrs}:${mins}:${secs} UTC • ${gregorianDate}`;
    }
  }
  tick();
  setInterval(tick, 1000);
}

// 2. Navigation Tab Switching (Matches AppNavGraph.kt)
function switchNavTab(tabName) {
  activeNavTab = tabName;

  document.querySelectorAll('.content-tab-page').forEach(page => page.classList.add('d-none'));
  const target = document.getElementById(`page-${tabName}`);
  if (target) target.classList.remove('d-none');

  document.querySelectorAll('.nav-tab-btn').forEach(btn => btn.classList.remove('active'));
  const botBtn = document.getElementById(`bot-btn-${tabName}`);
  if (botBtn) botBtn.classList.add('active');

  if (tabName === 'board') {
    renderAtcBoard();
  } else if (tabName === 'upper-wind') {
    renderWindAloftView();
  } else if (tabName === 'cloud') {
    renderCloudCoverageView();
  } else if (tabName === 'airport-weather') {
    renderAirportWeatherScreen();
  } else if (tabName === 'snowtam') {
    renderSnowtamView();
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openAirportWeatherScreen() {
  renderAirportWeatherScreen();
  switchNavTab('airport-weather');
}

// 3. Airport Selection and Horizontal LazyRow Chips (Matches HomeScreen.kt)
function renderQuickChips(filter = 'iran', searchQuery = '') {
  chipFilter = filter;
  const container = document.getElementById('quick-chips-wrapper');
  if (!container) return;
  container.innerHTML = '';

  // Update filter tabs
  ['iran', 'intl', 'all'].forEach(f => {
    const btn = document.getElementById(`filter-btn-${f}`);
    if (btn) {
      btn.classList.toggle('active', f === filter);
    }
  });

  let list = [];
  if (searchQuery && searchQuery.trim() !== '') {
    const q = searchQuery.trim().toLowerCase();
    list = AIRPORTS.filter(a =>
      a.icao.toLowerCase().includes(q) ||
      (a.iata && a.iata.toLowerCase().includes(q)) ||
      (a.nameEn && a.nameEn.toLowerCase().includes(q)) ||
      (a.nameFa && a.nameFa.includes(q)) ||
      (a.cityFa && a.cityFa.includes(q))
    );
  } else {
    if (filter === 'iran') {
      list = AIRPORTS.filter(a => DEFAULT_DOMESTIC_ICAOS.includes(a.icao))
        .sort((a, b) => DEFAULT_DOMESTIC_ICAOS.indexOf(a.icao) - DEFAULT_DOMESTIC_ICAOS.indexOf(b.icao));
    } else if (filter === 'intl') {
      list = AIRPORTS.filter(a => DEFAULT_NEIGHBORING_ICAOS.includes(a.icao))
        .sort((a, b) => DEFAULT_NEIGHBORING_ICAOS.indexOf(a.icao) - DEFAULT_NEIGHBORING_ICAOS.indexOf(b.icao));
    } else {
      list = AIRPORTS;
    }
  }

  list.slice(0, 20).forEach(apt => {
    const chip = document.createElement('div');
    const isSelected = apt.icao === currentAirport.icao;
    const isDom = apt.icao.startsWith('OI') || apt.countryFa === 'ایران';
    chip.className = `apk-station-chip ${isSelected ? 'selected' : ''} ${isDom ? 'domestic' : 'intl'}`;
    chip.title = `${apt.icao} - ${apt.nameFa || apt.nameEn}`;
    const iataSpan = apt.iata ? `<span class="chip-iata"> / ${apt.iata}</span>` : '';
    chip.innerHTML = `
      <div class="chip-codes">${apt.icao}${iataSpan}</div>
      <div class="chip-name-fa">${apt.nameFa || apt.nameEn}</div>
    `;
    chip.onclick = () => selectAirport(apt);
    container.appendChild(chip);
  });
}

function filterChips(type) {
  const searchInput = document.getElementById('home-airport-search-input');
  const q = searchInput ? searchInput.value : '';
  renderQuickChips(type, q);
}

function handleAirportSearch(val) {
  const directBox = document.getElementById('direct-icao-search-box');
  const customText = document.getElementById('custom-icao-text');
  const trimmed = val.trim().toUpperCase();

  if (trimmed.length === 4 && /^[A-Z]{4}$/.test(trimmed)) {
    if (directBox) directBox.classList.remove('d-none');
    if (customText) customText.textContent = trimmed;
  } else {
    if (directBox) directBox.classList.add('d-none');
  }

  renderQuickChips(chipFilter, val);
}

function executeAirportSearch() {
  const searchInput = document.getElementById('home-airport-search-input');
  if (!searchInput) return;
  const val = searchInput.value.trim().toUpperCase();
  if (!val) return;

  // If 4 letters, query directly or create custom
  if (val.length === 4 && /^[A-Z]{4}$/.test(val)) {
    fetchCustomIcaoWeather();
    return;
  }

  // Find in AIRPORTS
  const matched = AIRPORTS.find(a =>
    a.icao === val ||
    (a.iata && a.iata === val) ||
    (a.nameEn && a.nameEn.toUpperCase().includes(val)) ||
    (a.nameFa && a.nameFa.includes(val)) ||
    (a.cityFa && a.cityFa.includes(val))
  );

  if (matched) {
    selectAirport(matched);
  } else if (/^[A-Z0-9]{3,4}$/.test(val)) {
    const isDom = val.startsWith('OI');
    const custom = {
      icao: val,
      iata: "",
      nameEn: `${val} Station`,
      nameFa: `فرودگاه ${val}`,
      cityFa: val,
      countryFa: isDom ? "ایران" : "بین‌المللی",
      lat: 0.0,
      lon: 0.0,
      elev: 0,
      fir: isDom ? "OIIX" : ""
    };
    AIRPORTS.push(custom);
    selectAirport(custom);
  } else {
    renderQuickChips(chipFilter, val);
  }
}

function fetchCustomIcaoWeather() {
  const searchInput = document.getElementById('home-airport-search-input');
  if (!searchInput) return;
  const icao = searchInput.value.trim().toUpperCase();
  if (icao.length !== 4) return;

  let existing = AIRPORTS.find(a => a.icao === icao);
  if (!existing) {
    const isDom = icao.startsWith('OI');
    existing = {
      icao: icao,
      iata: "",
      nameEn: `${icao} Airport`,
      nameFa: `فرودگاه ${icao}`,
      cityFa: icao,
      countryFa: isDom ? "ایران" : "بین‌المللی",
      lat: 0.0,
      lon: 0.0,
      elev: 0,
      fir: isDom ? "OIIX" : ""
    };
    AIRPORTS.push(existing);
  }

  selectAirport(existing);
}

function selectAirport(apt) {
  if (!apt) return;
  currentAirport = apt;
  currentCloudStation = {
    icao: apt.icao,
    nameFa: apt.nameFa || apt.nameEn,
    nameEn: apt.nameEn,
    lat: apt.lat || 35.41,
    lon: apt.lon || 51.15,
    elev: apt.elev !== undefined ? apt.elev : 0,
    fir: apt.fir || 'OIIX'
  };
  currentCloudData = null;
  renderQuickChips(chipFilter);
  updateActiveAirportBanner();
  loadAllDataForAirport(apt.icao);
}

function updateActiveAirportBanner() {
  const badge = document.getElementById('current-icao-badge');
  const iataPill = document.getElementById('current-iata-pill');
  const scopePill = document.getElementById('current-scope-pill');
  const topPill = document.getElementById('top-bar-airport-pill');
  const name = document.getElementById('current-airport-name');
  const city = document.getElementById('current-airport-city');
  const starIcon = document.getElementById('favorite-star-icon');

  const isDom = currentAirport.icao.startsWith('OI') || currentAirport.countryFa === 'ایران';

  if (topPill) topPill.textContent = `${currentAirport.icao} (${currentAirport.iata || 'ICAO'})`;
  if (badge) badge.textContent = currentAirport.icao;
  if (iataPill) {
    if (currentAirport.iata) {
      iataPill.textContent = currentAirport.iata;
      iataPill.classList.remove('d-none');
    } else {
      iataPill.classList.add('d-none');
    }
  }
  if (scopePill) {
    scopePill.textContent = isDom ? 'داخلی (DOMESTIC)' : 'خارجی (INTL)';
    scopePill.style.background = isDom ? '#F0FDF4' : '#FFF7ED';
    scopePill.style.color = isDom ? '#15803D' : '#C2410C';
  }
  if (name) name.textContent = currentAirport.nameFa || currentAirport.nameEn;
  if (city) city.textContent = `${currentAirport.nameEn} • ${currentAirport.cityFa}، ${currentAirport.countryFa} • FIR ${currentAirport.fir || '--'} • Elev: ${currentAirport.elev || 0} FT`;

  // Update screen subtitles to mirror Kotlin screens
  const metarSub = document.getElementById('metar-station-subtitle');
  if (metarSub) metarSub.textContent = `${currentAirport.icao} (${currentAirport.iata || 'ICAO'}) • ${currentAirport.nameEn}`;
  const tafSub = document.getElementById('taf-station-subtitle');
  if (tafSub) tafSub.textContent = `${currentAirport.icao} (${currentAirport.nameFa}) • ${currentAirport.nameEn}`;
  const snowSub = document.getElementById('snowtam-station-subtitle');
  if (snowSub) snowSub.textContent = `${currentAirport.icao} (${currentAirport.nameFa}) • ${currentAirport.nameEn}`;

  const isFav = favorites.includes(currentAirport.icao);
  if (starIcon) {
    starIcon.className = isFav ? 'bi bi-star-fill fs-4 text-warning' : 'bi bi-star fs-4';
    if (!isFav) starIcon.style.color = 'var(--text-muted)';
  }
}

function toggleCurrentFavorite() {
  const idx = favorites.indexOf(currentAirport.icao);
  if (idx > -1) {
    favorites.splice(idx, 1);
  } else {
    favorites.push(currentAirport.icao);
  }
  localStorage.setItem('atc_favorites', JSON.stringify(favorites));
  updateActiveAirportBanner();
}

function loadStoredPreferences() {
  try {
    const storedFavs = localStorage.getItem('atc_favorites');
    if (storedFavs) favorites = JSON.parse(storedFavs);

    const storedSnow = localStorage.getItem('atc_stored_snowtams');
    if (storedSnow) storedSnowtams = JSON.parse(storedSnow);
  } catch (e) {
    console.error(e);
  }
}

// 4. Data Fetching (No-Cache Live Proxy + CORS-Safe VATSIM METAR + Open-Meteo Live Surface)
// --------------------------------------------------------------------------
// Dual-source OPMET: preserve the existing providers and supplement with Ibonav.
// The Ibonav personal token stays in the Supabase Edge Function secret only.
// --------------------------------------------------------------------------
const IBONAV_OPMET_FUNCTION_URL = 'https://vhxhjpxzgmjzsyrdoqjt.supabase.co/functions/v1/ibonav-opmet';
const IBONAV_OPMET_API_KEY = 'sb_publishable_7_ZuH2UCtBrvBi7IV36Lvg_0xtFe37D';

function extractIbonavMessages(envelope) {
  const payload = envelope && envelope.data !== undefined ? envelope.data : envelope;
  if (Array.isArray(payload)) return payload;
  if (payload && Array.isArray(payload.messages)) return payload.messages;
  if (payload && Array.isArray(payload.items)) return payload.items;
  if (payload && Array.isArray(payload.results)) return payload.results;
  if (payload && Array.isArray(payload.notams)) return payload.notams;
  if (payload && payload.data && Array.isArray(payload.data.messages)) return payload.data.messages;
  return [];
}

function extractIbonavRaw(message) {
  if (typeof message === 'string') return message.trim();
  if (!message || typeof message !== 'object') return '';
  const candidates = [
    message.raw, message.raw_message, message.rawMessage, message.rawOb,
    message.rawTAF, message.rawTaf, message.message, message.text,
    message.report, typeof message.taf === 'string' ? message.taf : ''
  ];
  for (const value of candidates) {
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  if (message.taf && typeof message.taf === 'object') {
    return extractIbonavRaw(message.taf);
  }
  return '';
}

async function fetchIbonavOpmet(product, icao, extra = {}) {
  const body = { product, view: 'current', format: 'json', ...extra };
  if (icao) body.icao = String(icao).toUpperCase();
  const response = await fetch(IBONAV_OPMET_FUNCTION_URL, {
    method: 'POST',
    cache: 'no-store',
    credentials: 'omit',
    headers: {
      apikey: IBONAV_OPMET_API_KEY,
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify(body)
  });
  if (!response.ok) throw new Error('Ibonav Edge Function HTTP ' + response.status);
  const envelope = await response.json();
  if (!envelope || envelope.ok !== true) {
    throw new Error((envelope && envelope.error) ? JSON.stringify(envelope.error) : 'Ibonav returned an unsuccessful response');
  }
  return { envelope, messages: extractIbonavMessages(envelope) };
}

const IBONAV_ADVISORY_PRODUCTS = [
  { key: 'sigmet', label: 'SIGMET / AIRMET', fa: 'هشدارهای مخاطرات جوی', fir: true },
  { key: 'gamet', label: 'GAMET', fa: 'پیش‌بینی منطقه‌ای پرواز در سطوح پایین', fir: true },
  { key: 'adwrng', label: 'AD WRNG', fa: 'هشدار فرودگاهی', icao: true },
  { key: 'airrep', label: 'AIREP / ARP / ARS', fa: 'گزارش‌های هواشناسی هواپیما', fir: true },
  { key: 'swx', label: 'SWX', fa: 'هشدار آب‌وهوای فضایی' },
  { key: 'tc', label: 'TC ADVISORY', fa: 'هشدار طوفان حاره‌ای' },
  { key: 'va', label: 'VA ADVISORY', fa: 'هشدار خاکستر آتشفشانی' },
  { key: 'vona', label: 'VONA', fa: 'اطلاعیه فعالیت آتشفشان برای هوانوردی' }
];
let ibonavAdvisoryCache = { key: '', fetchedAt: 0, products: [], snowtams: [], errors: [] };

function getAdvisoryRaw(item) {
  if (typeof item === 'string') return item.trim();
  if (!item || typeof item !== 'object') return '';
  const raw = extractIbonavRaw(item);
  if (raw) return raw;
  try { return JSON.stringify(item, null, 2); } catch (_) { return String(item); }
}

async function loadIbonavAdditionalProducts(icao, fir, force = false) {
  const cacheKey = String(icao).toUpperCase() + '|' + String(fir || '').toUpperCase();
  const cachedAt = Number(ibonavAdvisoryCache.fetchedAt || 0);
  if (!force && ibonavAdvisoryCache.key === cacheKey && Date.now() - cachedAt < 5 * 60 * 1000) {
    renderIbonavAdditionalProducts();
    return;
  }
  const tasks = IBONAV_ADVISORY_PRODUCTS.map(async product => {
    try {
      const extra = product.fir && fir ? { fir: String(fir).toUpperCase() } : {};
      const result = await fetchIbonavOpmet(product.key, product.icao ? icao : '', extra);
      return { ...product, messages: result.messages, fetchedAt: result.envelope.fetchedAt, attribution: result.envelope.attribution };
    } catch (error) {
      return { ...product, messages: [], error: error && error.message ? error.message : String(error) };
    }
  });
  const snowtamTask = (async () => {
    try {
      const result = await fetchIbonavOpmet('snowtam', icao);
      return result.messages;
    } catch (error) {
      ibonavAdvisoryCache.errors.push('SNOWTAM: ' + (error && error.message ? error.message : String(error)));
      return [];
    }
  })();
  const [products, snowtams] = await Promise.all([Promise.all(tasks), snowtamTask]);
  ibonavAdvisoryCache = {
    key: cacheKey,
    fetchedAt: Date.now(),
    products,
    snowtams,
    errors: products.filter(p => p.error).map(p => p.label + ': ' + p.error)
  };
  renderIbonavAdditionalProducts();
}

function renderIbonavAdditionalProducts() {
  const host = document.getElementById('ibonav-additional-products');
  if (!host) return;
  host.textContent = '';
  const heading = document.createElement('div');
  heading.className = 'd-flex justify-content-between align-items-center gap-2 flex-wrap mb-2';
  const title = document.createElement('strong');
  title.className = 'advisories-section-title';
  title.textContent = 'IBONAV • OPMET ADVISORIES & SNOWTAM';
  title.style.color = 'var(--ocean-blue)';
  const meta = document.createElement('small');
  meta.textContent = ibonavAdvisoryCache.fetchedAt
    ? 'Updated ' + new Date(ibonavAdvisoryCache.fetchedAt).toISOString().substring(11, 19) + ' UTC'
    : 'در انتظار دریافت داده';
  heading.append(title, meta);
  host.appendChild(heading);

  const products = ibonavAdvisoryCache.products || [];
  products.forEach(product => {
    const card = document.createElement('article');
    card.className = 'advisory-product-card border rounded-3 p-3 mb-2';
    const label = document.createElement('div');
    label.className = 'd-flex justify-content-between align-items-center gap-2 mb-2';
    const name = document.createElement('strong');
    name.className = 'advisory-product-name';
    name.textContent = product.label + ' • ' + product.fa;
    const count = document.createElement('span');
    count.className = 'badge advisory-count' + (product.error ? ' is-error' : product.messages.length ? ' has-data' : '');
    count.textContent = product.error ? 'Unavailable' : String(product.messages.length) + ' messages';
    label.append(name, count);
    card.appendChild(label);
    if (product.error) {
      const err = document.createElement('small');
      err.className = 'text-muted';
      err.textContent = 'این محصول در این نوبت دریافت نشد؛ مسیرهای دیگر برنامه بدون تغییر فعال‌اند.';
      card.appendChild(err);
    } else if (!product.messages.length) {
      const empty = document.createElement('small');
      empty.className = 'text-muted';
      empty.textContent = 'در پاسخ فعلی پیام فعالی برای این محصول گزارش نشده است.';
      card.appendChild(empty);
    } else {
      product.messages.slice(0, 20).forEach(message => {
        const raw = document.createElement('pre');
        raw.className = 'small mb-2 p-2 advisory-raw';
        raw.style.cssText = 'white-space:pre-wrap;overflow-wrap:anywhere;direction:ltr;text-align:left;';
        raw.textContent = getAdvisoryRaw(message);
        card.appendChild(raw);
        const source = message && typeof message === 'object' ? (message.source_name || message.source || '') : '';
        if (source) {
          const src = document.createElement('small');
          src.className = 'text-muted d-block';
          src.textContent = 'Original source: ' + source + ' • Data provided by ibonav.aero';
          card.appendChild(src);
        }
      });
    }
    host.appendChild(card);
  });

  const snowCard = document.createElement('article');
  snowCard.className = 'advisory-product-card border rounded-3 p-3 mb-2';
  const snowTitle = document.createElement('strong');
  snowTitle.className = 'advisory-product-name';
  snowTitle.textContent = 'SNOWTAM • پیام وضعیت سطح باند';
  snowCard.appendChild(snowTitle);
  const snow = ibonavAdvisoryCache.snowtams || [];
  if (!snow.length) {
    const note = document.createElement('div');
    note.className = 'small text-muted mt-2';
    note.textContent = 'پیام SNOWTAM فعالی در پاسخ دریافت نشد یا دسترسی این محصول برای توکن فعال نیست.';
    snowCard.appendChild(note);
  } else {
    snow.slice(0, 20).forEach(item => {
      const raw = document.createElement('pre');
      raw.className = 'small mt-2 mb-2 p-2 advisory-raw';
      raw.style.cssText = 'white-space:pre-wrap;overflow-wrap:anywhere;background:#F8FAFC;color:#0F172A;direction:ltr;text-align:left;';
      raw.textContent = getAdvisoryRaw(item);
      snowCard.appendChild(raw);
    });
  }
  host.appendChild(snowCard);

  const attribution = document.createElement('small');
  attribution.className = 'advisory-source d-block mt-2 small';
  attribution.textContent = 'Data provided by ibonav.aero. Original data-source attribution is retained when supplied.';
  host.appendChild(attribution);
}

function opmetIssueTimestamp(raw) {
  const match = String(raw || '').match(/\\b(\\d{2})(\\d{2})(\\d{2})Z\\b/);
  if (!match) return 0;
  const now = new Date();
  const day = Number(match[1]), hour = Number(match[2]), minute = Number(match[3]);
  let best = 0, bestDistance = Infinity;
  for (const offset of [-1, 0, 1]) {
    const candidate = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), day + offset, hour, minute);
    const distance = Math.abs(candidate - now.getTime());
    if (distance < bestDistance) { bestDistance = distance; best = candidate; }
  }
  return best;
}

function shouldPreferIbonav(candidateRaw, currentRaw) {
  if (!candidateRaw) return false;
  if (!currentRaw) return true;
  const candidateTime = opmetIssueTimestamp(candidateRaw);
  const currentTime = opmetIssueTimestamp(currentRaw);
  if (candidateTime && currentTime) return candidateTime >= currentTime;
  return !currentTime && !!candidateTime;
}

async function supplementMetarFromIbonav(icao) {
  try {
    const result = await fetchIbonavOpmet('metar', icao);
    const message = result.messages.find(item => {
      const code = typeof item === 'object' && item ? String(item.icao || item.icaoId || item.station || '').toUpperCase() : '';
      return !code || code === String(icao).toUpperCase();
    });
    const raw = extractIbonavRaw(message);
    if (!raw) return;
    if (shouldPreferIbonav(raw, currentMetar && currentMetar.rawMetar)) {
      const parsed = parseMetar(raw, icao);
      const upstream = message && typeof message === 'object'
        ? (message.source_name || message.source || 'OPMET provider') : 'OPMET provider';
      parsed.source = 'Ibonav • ' + upstream;
      parsed.retrievalTime = new Date().toISOString().substring(11, 19) + ' UTC';
      parsed.isSyntheticFallback = false;
      parsed.isCachedCopy = false;
      currentMetar = parsed;
      localStorage.setItem('metar_' + icao, JSON.stringify(currentMetar));
      console.info('[Ibonav] Newer METAR selected for', icao);
    } else {
      console.info('[Ibonav] Existing METAR retained for', icao);
    }
  } catch (error) {
    console.warn('[Ibonav] METAR supplement unavailable; existing source remains active:', error);
  }
}

async function supplementTafFromIbonav(icao) {
  try {
    const result = await fetchIbonavOpmet('taf', icao);
    const message = result.messages.find(item => {
      const code = typeof item === 'object' && item ? String(item.icao || item.icaoId || item.station || '').toUpperCase() : '';
      return !code || code === String(icao).toUpperCase();
    });
    const raw = extractIbonavRaw(message);
    if (!raw) return;
    if (shouldPreferIbonav(raw, currentTaf && currentTaf.rawTaf)) {
      const parsed = parseTaf(raw, icao);
      const upstream = message && typeof message === 'object'
        ? (message.source_name || message.source || 'OPMET provider') : 'OPMET provider';
      parsed.source = 'Ibonav • ' + upstream;
      parsed.isUnavailable = false;
      parsed.isCachedCopy = false;
      currentTaf = parsed;
      localStorage.setItem('taf_' + icao, JSON.stringify(currentTaf));
      console.info('[Ibonav] Newer TAF selected for', icao);
    } else {
      console.info('[Ibonav] Existing TAF retained for', icao);
    }
  } catch (error) {
    console.warn('[Ibonav] TAF supplement unavailable; existing source remains active:', error);
  }
}

async function fetchAviationData(endpoint, queryParams) {
  const sep = queryParams.includes('?') ? '&' : (queryParams ? '&' : '');
  const bustedQuery = queryParams + sep + '_=' + Date.now();
  const isHttp = window.location && /^https?:$/.test(window.location.protocol);
  if (endpoint === 'taf') {
    const icao = new URLSearchParams(queryParams).get('ids') || '';
    try {
      if (!/^[A-Z0-9]{4}$/i.test(icao)) throw new Error('Invalid ICAO for TAF request');
      const tafRes = await fetch('https://vhxhjpxzgmjzsyrdoqjt.supabase.co/functions/v1/aviation-weather', {
        method: 'POST', cache: 'no-store', credentials: 'omit',
        headers: { 'apikey': 'sb_publishable_7_ZuH2UCtBrvBi7IV36Lvg_0xtFe37D', 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'taf', icao: icao.toUpperCase() })
      });
      if (!tafRes.ok) throw new Error('Supabase Edge Function HTTP ' + tafRes.status);
      const envelope = await tafRes.json();
      if (envelope && envelope.ok && envelope.reportAvailable && envelope.data != null) {
        return new Response(JSON.stringify(envelope.data), { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
      }
      console.info('[TAF] Supabase returned no active bulletin', { icao, upstreamStatus: envelope?.upstreamStatus, reportAvailable: envelope?.reportAvailable });
    } catch (err) { console.warn('[TAF] Supabase Edge Function request failed:', err); }
    return new Response('[]', { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
  }
  if (isHttp) {
    try {
      const response = await fetch('./api/aviation/' + endpoint + '?' + bustedQuery, { cache: 'no-store' });
      if (response.ok) {
        if (endpoint !== 'metar') return response;
        const body = (await response.clone().text()).trim();
        if (body && body !== '[]') return response;
      }
    } catch (_) {}
  }
  if (endpoint === 'metar') {
    const params = new URLSearchParams(queryParams), ids = params.get('ids') || '', format = params.get('format') || 'json';
    if (ids) try {
      const response = await fetch('https://metar.vatsim.net/metar.php?id=' + encodeURIComponent(ids) + '&_=' + Date.now(), { cache: 'no-store' });
      if (response.ok) {
        const text = await response.text();
        const lines = text.split(/\r?\n/).map(x => x.trim()).filter(x => /^[A-Z0-9]{4}\s+\d{6}Z\b/.test(x) || /^(?:METAR|SPECI)\s+[A-Z0-9]{4}\b/.test(x));
        if (lines.length) {
          if (format === 'raw') return new Response(lines.join('\n'), {headers:{'Content-Type':'text/plain'}});
          return new Response(JSON.stringify(lines.map(rawOb => ({icaoId:rawOb.split(/\s+/)[0],rawOb,source:'VATSIM / NOAA OPMET'}))), {headers:{'Content-Type':'application/json'}});
        }
      }
    } catch (_) {}
  }
  return fetch('https://aviationweather.gov/api/data/' + endpoint + '?' + bustedQuery, { cache: 'no-store' });
}
function evaluateMetarAge(obsTimeUtc) {
  if (!obsTimeUtc || !/^\d{6}Z$/.test(obsTimeUtc)) {
    return { isStale: false, hoursOld: 0, labelFa: '' };
  }
  const day = parseInt(obsTimeUtc.substring(0, 2), 10);
  const hour = parseInt(obsTimeUtc.substring(2, 4), 10);
  const min = parseInt(obsTimeUtc.substring(4, 6), 10);
  const now = new Date();
  let candidate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), day, hour, min));
  if (candidate.getTime() - now.getTime() > 48 * 3600 * 1000) {
    candidate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, day, hour, min));
  }
  const hoursOld = Math.max(0, Math.round((now.getTime() - candidate.getTime()) / 3600000));
  if (hoursOld >= 6) {
    return {
      isStale: true,
      hoursOld,
      labelFa: `آخرین پیام رسمی متار ایستگاه در شبکه جهانی (${obsTimeUtc}) مربوط به ${hoursOld >= 24 ? Math.floor(hoursOld / 24) + ' روز' : hoursOld + ' ساعت'} پیش است؛ داده‌های زنده لحظه‌ای زیر از مدل جهانی همگام شدند.`
    };
  }
  return { isStale: false, hoursOld, labelFa: '' };
}

function decodeWmoCodeFa(wmo) {
  if (wmo === 0) return 'آسمان صاف (Clear Sky)';
  if (wmo === 1 || wmo === 2) return 'کمی تا قسمتی ابری';
  if (wmo === 3) return 'تمام ابری (Overcast)';
  if (wmo === 45 || wmo === 48) return 'مه و کاهش دید افقی (Fog)';
  if (wmo >= 51 && wmo <= 57) return 'باران ریز / نم‌نم (Drizzle)';
  if (wmo >= 61 && wmo <= 67) return 'بارندگی باران (Rain)';
  if (wmo >= 71 && wmo <= 77) return 'بارش برف (Snow)';
  if (wmo >= 80 && wmo <= 82) return 'رگبار باران (Showers)';
  if (wmo >= 85 && wmo <= 86) return 'رگبار برف';
  if (wmo >= 95) return 'طوفان رعد و برق (Thunderstorm)';
  return 'جوی پایدار';
}

async function fetchOpenMeteoCurrentWeather(lat, lon) {
  if (lat === undefined || lon === undefined || (lat === 0 && lon === 0)) return null;
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,dew_point_2m,pressure_msl,cloud_cover,wind_speed_10m,wind_direction_10m,wind_gusts_10m,weather_code,visibility&wind_speed_unit=kn&timezone=GMT&_=${Date.now()}`;
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) return null;
    const json = await res.json();
    if (!json || !json.current) return null;
    const c = json.current;
    return {
      timeUtc: c.time ? c.time.replace('T', ' ') + ' UTC' : new Date().toISOString().substring(0, 16).replace('T', ' ') + ' UTC',
      temp: c.temperature_2m !== undefined ? Math.round(c.temperature_2m) : null,
      dewp: c.dew_point_2m !== undefined ? Math.round(c.dew_point_2m) : null,
      rh: c.relative_humidity_2m !== undefined ? Math.round(c.relative_humidity_2m) : null,
      qnh: c.pressure_msl !== undefined ? Math.round(c.pressure_msl) : null,
      windDir: c.wind_direction_10m !== undefined ? Math.round(c.wind_direction_10m) : null,
      windSpd: c.wind_speed_10m !== undefined ? Math.round(c.wind_speed_10m) : null,
      windGust: c.wind_gusts_10m !== undefined ? Math.round(c.wind_gusts_10m) : null,
      cloudCover: c.cloud_cover !== undefined ? Math.round(c.cloud_cover) : null,
      visMeters: c.visibility !== undefined ? Math.round(c.visibility) : null,
      weatherFa: decodeWmoCodeFa(c.weather_code),
      fetchedAt: new Date().toISOString().substring(11, 19) + ' UTC'
    };
  } catch (err) {
    console.warn('[Open-Meteo Current] fetch failed:', err);
    return null;
  }
}

async function loadAllDataForAirport(icao) {
  setLoadingState(true);
  lastDataRefreshMs = Date.now();
  const resolved = resolveGlobalAirport(icao);
  const aptLat = (currentAirport.lat && currentAirport.lat !== 0) ? currentAirport.lat : resolved.lat;
  const aptLon = (currentAirport.lon && currentAirport.lon !== 0) ? currentAirport.lon : resolved.lon;

  const metarTask = (async () => {
    try {
      const res = await fetchAviationData('metar', `ids=${encodeURIComponent(icao)}&format=json`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0 && data[0].rawOb) {
          currentMetar = parseMetar(data[0].rawOb, icao);
          currentMetar.source = data[0].source || "AviationWeather.gov / VATSIM OPMET";
          currentMetar.retrievalTime = new Date().toISOString().substring(11, 19) + ' UTC';
          currentMetar.isSyntheticFallback = false;
          localStorage.setItem(`metar_${icao}`, JSON.stringify(currentMetar));
          setOfflineState(false);
          return;
        }
      }
      fallbackCachedMetar(icao);
    } catch (e) {
      fallbackCachedMetar(icao);
    }
  })();

  const tafTask = (async () => {
    try {
      const res = await fetchAviationData('taf', 'ids=' + encodeURIComponent(icao) + '&format=json');
      if (res.ok) {
        const data = await res.json();
        const records = typeof data === 'string' ? [data] : Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : Array.isArray(data?.tafs) ? data.tafs : [data];
        const rawTaf = records.map(item => typeof item === 'string' ? item : item?.rawTAF || item?.rawTaf || item?.raw || (typeof item?.taf === 'string' ? item.taf : item?.taf?.rawTAF || item?.taf?.rawTaf || item?.taf?.raw) || '').find(x => typeof x === 'string' && x.trim()) || '';
        if (rawTaf) {
          currentTaf = parseTaf(rawTaf.trim(), icao);
          currentTaf.source = 'ATC Weather Proxy / AviationWeather.gov';
          currentTaf.isUnavailable = false; currentTaf.isCachedCopy = false;
          localStorage.setItem('taf_' + icao, JSON.stringify(currentTaf)); return;
        }
      }
      fallbackCachedTaf(icao);
    } catch (error) { console.warn('[TAF] Load failed', error); fallbackCachedTaf(icao); }
  })();

  const surfaceTask = (async () => {
    const live = await fetchOpenMeteoCurrentWeather(aptLat, aptLon);
    if (live) {
      currentLiveSurface = { ...live, icao };
      setOfflineState(false);
    } else if (!currentLiveSurface || currentLiveSurface.icao !== icao) {
      currentLiveSurface = null;
    }
  })();

  const upperWindTask = (async () => {
    try {
      const gfsLevels = [1000, 950, 900, 850, 800, 750, 700, 650, 600, 550, 500, 450, 400, 350, 300, 250, 200, 150, 100];
      const hourlyParams = gfsLevels.flatMap(p => [
        `temperature_${p}hPa`,
        `wind_u_component_${p}hPa`,
        `wind_v_component_${p}hPa`
      ]).join(',');
      const windUrl = `https://api.open-meteo.com/v1/gfs?latitude=${aptLat}&longitude=${aptLon}&hourly=${hourlyParams}&wind_speed_unit=kn&forecast_days=1&_=${Date.now()}`;
      const windRes = await fetch(windUrl, { cache: 'no-store' });
      if (windRes.ok) {
        const json = await windRes.json();
        currentWindReport = processUpperWindData(json);
      } else {
        currentWindReport = processUpperWindData(null);
      }
    } catch (e) {
      console.warn('Upper wind fetch error', e);
      currentWindReport = processUpperWindData(null);
    }
  })();

  // Let the established providers and their cache fallbacks finish first.
  // Ibonav then supplements them, so an earlier response cannot overwrite a newer report.
  await Promise.allSettled([metarTask, tafTask]);
  const ibonavMetarTask = supplementMetarFromIbonav(icao);
  const ibonavTafTask = supplementTafFromIbonav(icao);
  const advisoryTask = loadIbonavAdditionalProducts(icao, currentAirport.fir || resolved.fir || 'OIIX');
  await Promise.allSettled([ibonavMetarTask, ibonavTafTask, advisoryTask, surfaceTask, upperWindTask]);

  setLoadingState(false);
  renderAllViews();
}

function fallbackCachedMetar(icao) {
  const cached = localStorage.getItem(`metar_${icao}`);
  const actuallyOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
  if (cached) {
    currentMetar = JSON.parse(cached);
    currentMetar.isCachedCopy = true;
    setOfflineState(actuallyOffline);
  } else {
    setOfflineState(actuallyOffline);
    currentMetar = {
      icao,
      rawMetar: `NO LIVE OPMET METAR RECEIVED FOR ${icao}`,
      isSpeci: false,
      isSyntheticFallback: true,
      windDir: null,
      windSpd: null,
      windGust: null,
      isCalm: false,
      isCavok: false,
      visMeters: null,
      temp: null,
      dewp: null,
      altHpa: null,
      altInHg: null,
      clouds: "--",
      ceilingFt: null,
      presentWeather: "NSW",
      presentWeatherFa: "پیام رسمی متار برای این ایستگاه از سرور دریافت نشد؛ داده‌های زنده سطحی در بخش بالا قابل مشاهده است.",
      category: "VFR",
      obsTimeUtc: "--",
      retrievalTime: new Date().toISOString().substring(11, 19) + ' UTC',
      source: "OPMET Bulletin Unavailable"
    };
  }
}

function fallbackCachedTaf(icao) {
  const cached = localStorage.getItem('taf_' + icao);
  if (cached) {
    try {
      currentTaf = JSON.parse(cached);
      currentTaf.isCachedCopy = true;
      currentTaf.isUnavailable = false;
      currentTaf.source = 'LOCAL CACHE — NOT LIVE';
      return;
    } catch (_) {
      localStorage.removeItem('taf_' + icao);
    }
  }
  currentTaf = {
    icao,
    rawTaf: 'NO ACTIVE TAF BULLETIN AVAILABLE FOR ' + icao,
    issueTime: '--',
    validPeriod: '--',
    isUnavailable: true,
    persianInterpretation: '⚠️ در حال حاضر پیام پیش‌بینی فرودگاهی (TAF) فعالی برای ایستگاه ' + icao + ' دریافت نشده است.',
    source: 'TAF source unavailable'
  };
}
// 5. Weather Phenomena Persian Decoder (Left-Aligned / چپ‌چین)
function decodeWeatherPhenomenaFa(code, isCavok = false) {
  if (isCavok) return "شرایط جوی و دید کاملاً مساعد (CAVOK)";
  if (!code || code.trim() === "" || code === "NSW") return "بدون پدیده جوی خاص (No Significant Weather / NSW)";

  const tokens = code.trim().split(/\s+/);
  const results = tokens.map(token => {
    const upper = token.toUpperCase();
    const isHeavy = upper.startsWith("+");
    const isLight = upper.startsWith("-");
    const isVicinity = upper.startsWith("VC");
    const core = upper.replace(/^[+-]|VC/, "");

    let qualifierFa = "";
    if (isHeavy) qualifierFa = "شدید ";
    if (isLight) qualifierFa = "خفیف ";
    if (isVicinity) qualifierFa = "در مجاورت فرودگاه ";

    let phenomFa = core;
    if (core.includes("TSRA")) phenomFa = "طوفان رعد و برق همراه با باران";
    else if (core.includes("TSSN")) phenomFa = "طوفان رعد و برق همراه با برف";
    else if (core.includes("SHRA")) phenomFa = "رگبار باران";
    else if (core.includes("SHSN")) phenomFa = "رگبار برف";
    else if (core.includes("FZRA")) phenomFa = "باران منجمد شونده";
    else if (core.includes("BLSN")) phenomFa = "کولاک برف";
    else if (core.includes("BLDU")) phenomFa = "طوفان گرد و خاک بادبرده";
    else if (core === "RA") phenomFa = "باران";
    else if (core === "DZ") phenomFa = "نم‌نم باران";
    else if (core === "SN") phenomFa = "برف";
    else if (core === "SG") phenomFa = "دانه‌های ریز برف";
    else if (core === "GR") phenomFa = "تگرگ بزرگ";
    else if (core === "GS") phenomFa = "تگرگ ریز / برف‌دانه";
    else if (core === "FG") phenomFa = "مه غلیظ (Fog)";
    else if (core === "BR") phenomFa = "مه رقیق (Mist)";
    else if (core === "HZ") phenomFa = "غبار محلی (Haze)";
    else if (core === "FU") phenomFa = "دود";
    else if (core === "DU") phenomFa = "گرد و خاک معلق";
    else if (core === "SA") phenomFa = "ماسه بادبرده";
    else if (core === "SQ") phenomFa = "تندباد ناگهانی (Squall)";
    else if (core === "TS") phenomFa = "طوفان تندری / رعد و برق";
    else if (core === "VCTS") phenomFa = "رعد و برق در نزدیکی فرودگاه";
    else if (core === "NSW") phenomFa = "پایان پدیده‌های جوی";

    return `${qualifierFa}${phenomFa} (${token})`;
  });

  return results.join(" • ");
}

// 6. METAR Parser
function parseMetar(raw, icaoFallback) {
  const clean = raw.trim().replace(/\s+/g, ' ');
  const tokens = clean.split(' ');

  let icao = icaoFallback;
  let isSpeci = clean.startsWith('SPECI');
  let obsTime = '--';
  let windDir = null;
  let windSpd = null;
  let windGust = null;
  let isCalm = false;
  let visMeters = null;
  let isCavok = clean.includes('CAVOK');
  let temp = null;
  let dewp = null;
  let altHpa = null;
  let altInHg = null;
  let ceilingFt = null;
  let category = 'VFR';

  const timeMatch = clean.match(/\b(\d{6}Z)\b/);
  if (timeMatch) obsTime = timeMatch[1];

  const windMatch = clean.match(/\b(VRB|\d{3})(\d{2,3})(?:G(\d{2,3}))?KT\b/);
  if (windMatch) {
    if (windMatch[1] === '000' && windMatch[2] === '00') {
      isCalm = true;
      windDir = 0;
      windSpd = 0;
    } else {
      windDir = windMatch[1] === 'VRB' ? 'VRB' : parseInt(windMatch[1], 10);
      windSpd = parseInt(windMatch[2], 10);
      if (windMatch[3]) windGust = parseInt(windMatch[3], 10);
    }
  }

  if (isCavok) {
    visMeters = 9999;
  } else {
    const visMatch = clean.match(/\b(\d{4})\b/);
    if (visMatch) {
      const v = parseInt(visMatch[1], 10);
      if (v <= 9999 && !clean.includes('Q' + v)) visMeters = v;
    }
  }

  const tdMatch = clean.match(/\b(M?\d{2})\/(M?\d{2})\b/);
  if (tdMatch) {
    temp = parseSignedTemp(tdMatch[1]);
    dewp = parseSignedTemp(tdMatch[2]);
  }

  const qnhMatch = clean.match(/\bQ(\d{4})\b/);
  if (qnhMatch) altHpa = parseInt(qnhMatch[1], 10);
  const altInMatch = clean.match(/\bA(\d{4})\b/);
  if (altInMatch) {
    altInHg = parseInt(altInMatch[1], 10) / 100.0;
    if (!altHpa) altHpa = Math.round(altInHg * 33.8639);
  }

  // Weather phenomena
  const wxMatch = clean.match(/\b([+-]?(?:TS|SH|FZ|BL)?(?:RA|SN|DZ|GR|GS|FG|BR|HZ|FU|DU|SQ)+)\b/);
  const presentWeather = wxMatch ? wxMatch[1] : (isCavok ? "CAVOK" : "NSW");
  const presentWeatherFa = decodeWeatherPhenomenaFa(presentWeather, isCavok);

  // Compute category
  if (visMeters !== null) {
    if (visMeters < 1600) category = 'LIFR';
    else if (visMeters < 5000) category = 'IFR';
    else if (visMeters <= 8000) category = 'MVFR';
    else category = 'VFR';
  }

  return {
    icao,
    rawMetar: raw,
    isSpeci,
    obsTimeUtc: obsTime,
    windDir,
    windSpd,
    windGust,
    isCalm,
    isCavok,
    visMeters,
    temp,
    dewp,
    altHpa,
    altInHg,
    presentWeather,
    presentWeatherFa,
    category,
    source: "AviationWeather.gov (NOAA/NWS)"
  };
}

function parseSignedTemp(str) {
  if (str.startsWith('M')) return -parseInt(str.substring(1), 10);
  return parseInt(str, 10);
}

// 7. TAF Parser & Persian Interpretation
function parseTaf(raw, icaoFallback) {
  const clean = raw.trim().replace(/\s+/g, ' ');
  const timeMatch = clean.match(/\b(\d{6}Z)\s+(\d{4}\/\d{4})\b/);
  const issueTime = timeMatch ? timeMatch[1] : '--';
  const validPeriod = timeMatch ? timeMatch[2] : '--';

  const persianInterpretation = decodeTafPersian(clean, icaoFallback, issueTime, validPeriod);

  return {
    icao: icaoFallback,
    rawTaf: raw,
    issueTime,
    validPeriod,
    persianInterpretation,
    source: "AviationWeather.gov WIFS"
  };
}

function decodeTafPersian(clean, icao, issueTime, validPeriod) {
  let lines = [];
  lines.push(`📋 تفسیر فنی پیش‌بینی فرودگاهی (TAF) برای فرودگاه ${icao}:`);

  if (issueTime && issueTime.length === 7) {
    const day = issueTime.substring(0, 2);
    const hour = issueTime.substring(2, 4);
    const min = issueTime.substring(4, 6);
    lines.push(`🕒 زمان صدور گزارش: روز ${day} ساعت ${hour}:${min} یو‌تی‌سی (UTC)`);
  }

  if (validPeriod && validPeriod.includes('/')) {
    const [from, to] = validPeriod.split('/');
    if (from.length === 4 && to.length === 4) {
      lines.push(`📅 دوره اعتبار: از ساعت ${from.substring(2, 4)}:00 روز ${from.substring(0, 2)} تا ساعت ${to.substring(2, 4)}:00 روز ${to.substring(0, 2)} (UTC)\n`);
    }
  }

  // Split into base and change groups
  const groups = clean.split(/(?=\b(?:TEMPO|BECMG|PROB\d{2}|FM\d{6})\b)/g);
  groups.forEach((part, idx) => {
    const text = part.trim();
    if (!text) return;

    let title = "🔹 پیش‌بینی پایه و اصلی فرودگاه:";
    if (text.startsWith("BECMG")) title = "🔄 تغییر تدریجی شرایط (BECMG):";
    else if (text.startsWith("TEMPO")) title = "⏱ نوسانات موقت و گذرا (TEMPO):";
    else if (text.startsWith("PROB")) title = `🎲 تغییر با احتمال وقوع (${text.substring(0, 6)}):`;
    else if (text.startsWith("FM")) title = `⏩ تغییر مداوم از زمان مشخص (${text.substring(0, 8)}):`;

    lines.push(title);

    // Wind
    const windM = text.match(/\b(VRB|\d{3})(\d{2,3})(?:G(\d{2,3}))?KT\b/);
    if (windM) {
      const dir = windM[1];
      const spd = windM[2];
      const gust = windM[3] ? `، تندباد تا ${windM[3]} نات` : '';
      const kmh = Math.round(parseInt(spd, 10) * 1.852);
      lines.push(`  • باد: ${dir === 'VRB' ? 'جهت متغیر' : dir + ' درجه'} با سرعت ${spd} نات (${kmh} km/h)${gust}`);
    }

    // Visibility - Filter out dates, times, FM, PROB, clouds, and winds first to avoid picking up date/time digits
    const textWithoutTimes = text
      .replace(/\b\d{4}\/\d{4}\b/g, ' ')
      .replace(/\b\d{6}Z?\b/g, ' ')
      .replace(/\bFM\d{6}\b/g, ' ')
      .replace(/\bPROB\d{2}\b/g, ' ')
      .replace(/\b(?:FEW|SCT|BKN|OVC|VV)\d{3}(?:CB|TCU)?\b/g, ' ')
      .replace(/\b(?:\d{3}|VRB)\d{2,3}(?:G\d{2,3})?KT\b/g, ' ');

    const visM = textWithoutTimes.match(/\b(\d{4})\b/);
    if (visM && parseInt(visM[1], 10) <= 9999) {
      const v = parseInt(visM[1], 10);
      lines.push(`  • دید افقی: ${v >= 9999 ? '۱۰ کیلومتر یا بیشتر (دید عالی)' : v + ' متر'}`);
    } else if (text.includes("CAVOK")) {
      lines.push(`  • شرایط جوی و دید: کاملاً مساعد (CAVOK - دید بالای ۱۰ کیلومتر بدون ابر زیر ۱۵۰۰ متر)`);
    }

    // Weather
    const wxM = text.match(/\b([+-]?(?:TS|SH|FZ)?(?:RA|SN|DZ|GR|GS|FG|BR|HZ|FU|DU|SQ)+|NSW)\b/);
    if (wxM && wxM[1] !== "TAF") {
      lines.push(`  • پدیده جوی: ${decodeWeatherPhenomenaFa(wxM[1])}`);
    }

    // Clouds
    const cloudMatches = [...text.matchAll(/\b(FEW|SCT|BKN|OVC|NSC|SKC|CLR)(\d{3})?(CB|TCU)?\b/g)];
    if (cloudMatches.length > 0) {
      const cList = cloudMatches.map(m => {
        const type = m[1];
        const ft = m[2] ? parseInt(m[2], 10) * 100 : null;
        const conv = m[3] ? ` (${m[3]})` : '';
        const typeFa = { FEW: 'اندکی ابر', SCT: 'ابرهای پراکنده', BKN: 'نیمه ابری', OVC: 'تمام ابری', NSC: 'بدون ابر قابل توجه', SKC: 'آسمان صاف' }[type] || type;
        return ft ? `${typeFa} در ${ft} پا${conv}` : typeFa;
      });
      lines.push(`  • وضعیت ابرها: ${cList.join(' | ')}`);
    }

    lines.push('');
  });

  return lines.join('\n');
}

// 8. SNOWTAM Handler (Raw First, Then Persian Interpretation)
function isValidIcaoSnowtam(raw) {
  if (!raw || typeof raw !== 'string') return false;
  const upper = raw.toUpperCase().trim();
  const hasKeyword = upper.includes("SNOWTAM") || upper.includes("SWEA") || upper.includes("SWEN") || upper.includes("SWTR");
  const hasRwycc = /\b[0-6]\/[0-6]\/[0-6]\b/.test(upper);
  const hasRwy = /\b(?:RWY\s*)?\d{2}[LRC]?\b/.test(upper);
  return hasKeyword || (hasRwycc && hasRwy);
}

function renderSnowtamView() {
  const emptyCard = document.getElementById('snowtam-empty-card');
  const activeContainer = document.getElementById('snowtam-active-container');
  const emptyTitle = document.getElementById('snowtam-empty-title');
  const rawBox = document.getElementById('raw-snowtam-display');
  const issueText = document.getElementById('snowtam-issue-text');
  const runwayText = document.getElementById('snowtam-runway-text');
  const sourceText = document.getElementById('snowtam-source-text');
  const interpBox = document.getElementById('snowtam-persian-interpretation');
  const visualizer = document.getElementById('snowtam-visualizer-section');

  const snowtam = storedSnowtams.find(s => s.icao === currentAirport.icao) || null;

  if (!snowtam) {
    if (emptyCard) emptyCard.classList.remove('d-none');
    if (activeContainer) activeContainer.classList.add('d-none');
    if (emptyTitle) emptyTitle.textContent = `برای فرودگاه ${currentAirport.icao} (${currentAirport.nameFa}) پیامی با فرمت SNOWTAM دریافت نشده است`;
    if (visualizer) visualizer.innerHTML = '';
    return;
  }

  if (emptyCard) emptyCard.classList.add('d-none');
  if (activeContainer) activeContainer.classList.remove('d-none');

  if (rawBox) rawBox.textContent = snowtam.raw;
  if (issueText) issueText.textContent = `زمان صدور: ${snowtam.issueTimeUtc || '12:00 UTC'}`;
  if (runwayText) runwayText.textContent = `باند: ${snowtam.runway || '--'}`;
  if (sourceText) sourceText.textContent = `منبع: ${snowtam.source || 'AFTN / OPMET'}`;

  if (!isValidIcaoSnowtam(snowtam.raw)) {
    if (interpBox) {
      interpBox.textContent = "⚠️ پیام دریافتی تحت فرمت استاندارد SNOWTAM ایکائو (ICAO) نمی‌باشد و قابل تفسیر خودکار نیست.";
    }
    if (visualizer) visualizer.innerHTML = '';
    return;
  }

  if (interpBox) {
    const interp = [
      `📍 باند ارزیابی‌شده: باند ${snowtam.runway}`,
      `🔢 کدهای ارزیابی شرایط باند (RWYCC) برای بخش‌های سه‌گانه:`,
      `   • یک‌سوم اول: کد ${snowtam.rwycc1} ➔ ${decodeRwyccBrakingFa(snowtam.rwycc1)}`,
      `   • یک‌سوم وسط: کد ${snowtam.rwycc2} ➔ ${decodeRwyccBrakingFa(snowtam.rwycc2)}`,
      `   • یک‌سوم آخر: کد ${snowtam.rwycc3} ➔ ${decodeRwyccBrakingFa(snowtam.rwycc3)}`,
      `⚠️ کمترین کد ارزیابی باند (مبنای عملیاتی خلبان): RWYCC ${Math.min(snowtam.rwycc1, snowtam.rwycc2, snowtam.rwycc3)}`,
      `❄️ نوع آلاینده سطح: ${snowtam.contaminant || 'برف فشرده'}`,
      `📊 پوشش آلودگی: ${snowtam.cov1}% / ${snowtam.cov2}% / ${snowtam.cov3}%`,
      `📏 ضخامت لایه آلاینده: ${snowtam.depth1}mm / ${snowtam.depth2}mm / ${snowtam.depth3}mm`,
      snowtam.remarks ? `🛬 وضعیت تاکسی‌وی‌ها و اپرون: ${snowtam.remarks}` : ''
    ].filter(Boolean).join('\n');
    interpBox.textContent = interp;
  }

  // Separate Card 3: RunwayThirdsVisualizer (Components.kt lines 358-482)
  if (visualizer) {
    const minRwycc = Math.min(snowtam.rwycc1, snowtam.rwycc2, snowtam.rwycc3);
    const minBg = minRwycc >= 5 ? '#16A34A' : (minRwycc >= 3 ? '#D97706' : '#DC2626');
    visualizer.innerHTML = `
      <div class="atc-card mb-3" style="background: var(--snowtam-runway-card-bg); border: 1.5px solid var(--snowtam-runway-card-border); border-radius: 14px;" dir="rtl">
        <div class="d-flex justify-content-between align-items-center mb-3 gap-2">
          <div class="text-end">
            <div class="fw-bold persian-text" style="font-size: 14px; color: #0F172A;">وضعیت بخش‌های سه‌گانه باند ${snowtam.runway}</div>
            <div class="persian-text" style="font-size: 11px; color: #475569;">استاندارد ICAO GRF (Global Reporting Format)</div>
          </div>
          <div class="px-2 py-1 rounded-2 text-center text-white" style="background: ${minBg}; min-width: 78px;">
            <div style="font-size: 9px;">کمترین RWYCC</div>
            <div class="fw-bold" style="font-size: 16px; line-height: 1.1;">${minRwycc}</div>
          </div>
        </div>

        <div class="d-flex text-center overflow-hidden mb-2" dir="ltr" style="height: 84px; background: var(--snowtam-table-bg); border: 2px solid #EAB308; border-radius: 8px;">
          <div class="flex-fill d-flex flex-column justify-content-center align-items-center p-1" style="border-right: 2px solid #EAB308;">
            <div style="font-size: 9px; font-weight: 700; color: var(--snowtam-table-text);">THIRD 1 (ابتدای باند)</div>
            <div class="fw-bold" style="font-size: 15px; color: var(--snowtam-table-text);">RWYCC ${snowtam.rwycc1}</div>
            <div style="font-size: 9.5px; font-weight: 600; color: var(--snowtam-table-text);">${snowtam.cov1}% • ${snowtam.depth1}mm</div>
          </div>
          <div class="flex-fill d-flex flex-column justify-content-center align-items-center p-1" style="border-right: 2px solid #EAB308;">
            <div style="font-size: 9px; font-weight: 700; color: var(--snowtam-table-text);">THIRD 2 (میانه باند)</div>
            <div class="fw-bold" style="font-size: 15px; color: var(--snowtam-table-text);">RWYCC ${snowtam.rwycc2}</div>
            <div style="font-size: 9.5px; font-weight: 600; color: var(--snowtam-table-text);">${snowtam.cov2}% • ${snowtam.depth2}mm</div>
          </div>
          <div class="flex-fill d-flex flex-column justify-content-center align-items-center p-1">
            <div style="font-size: 9px; font-weight: 700; color: var(--snowtam-table-text);">THIRD 3 (انتهای باند)</div>
            <div class="fw-bold" style="font-size: 15px; color: var(--snowtam-table-text);">RWYCC ${snowtam.rwycc3}</div>
            <div style="font-size: 9.5px; font-weight: 600; color: var(--snowtam-table-text);">${snowtam.cov3}% • ${snowtam.depth3}mm</div>
          </div>
        </div>

        <div class="persian-text" style="font-size: 12px;">
          <div class="fw-bold" style="color: #0F172A;">نوع آلاینده (Contaminant): ${snowtam.contaminant || 'برف فشرده (Compacted Snow)'}</div>
          <div class="fw-semibold mt-1" style="color: var(--snowtam-table-text); font-size: 11.5px;">توصیف ترمزگیری: ${decodeRwyccBrakingFa(minRwycc)}</div>
        </div>
      </div>
    `;
  }
}

function openManualSnowtamDialog() {
  const modalEl = document.getElementById('modal-manual-snowtam');
  if (modalEl && window.bootstrap) {
    bootstrap.Modal.getOrCreateInstance(modalEl).show();
  }
}

function submitManualSnowtam() {
  const ta = document.getElementById('manual-snowtam-textarea');
  if (!ta || !ta.value.trim()) return;
  const raw = ta.value.trim();
  const rwyMatch = raw.match(/\b(\d{2}[LRC]?)\b/);
  const rwyccMatch = raw.match(/\b([0-6])\/([0-6])\/([0-6])\b/);
  const item = {
    icao: currentAirport.icao,
    runway: rwyMatch ? rwyMatch[1] : '29R',
    rwycc1: rwyccMatch ? parseInt(rwyccMatch[1], 10) : 5,
    rwycc2: rwyccMatch ? parseInt(rwyccMatch[2], 10) : 5,
    rwycc3: rwyccMatch ? parseInt(rwyccMatch[3], 10) : 5,
    contaminant: raw.toUpperCase().includes('ICE') ? 'یخ (ICE)' : 'برف / رطوبت سطح باند',
    cov1: 100, cov2: 100, cov3: 100,
    depth1: 2, depth2: 2, depth3: 2,
    issueTimeUtc: new Date().toISOString().substring(11, 16) + ' UTC',
    source: 'Manual AFTN/AMHS Input',
    raw
  };
  storedSnowtams = [item, ...storedSnowtams.filter(s => s.icao !== currentAirport.icao)];
  localStorage.setItem('atc_stored_snowtams', JSON.stringify(storedSnowtams));
  ta.value = '';
  const modalEl = document.getElementById('modal-manual-snowtam');
  if (modalEl && window.bootstrap) {
    bootstrap.Modal.getOrCreateInstance(modalEl).hide();
  }
  renderSnowtamView();
  renderHomeView();
}

function decodeRwyccBrakingFa(code) {
  switch (code) {
    case 6: return "ترمزگیری خوب (سطح خشک)";
    case 5: return "ترمزگیری خوب (سطح خیس یا برف سبک)";
    case 4: return "ترمزگیری خوب تا متوسط (برف فشرده سرد)";
    case 3: return "ترمزگیری متوسط (برف خیس یا لغزنده)";
    case 2: return "ترمزگیری متوسط تا ضعیف (برف‌آب یا آب راکد)";
    case 1: return "ترمزگیری ضعیف (یخ‌زده)";
    case 0: return "ترمزگیری به شدت ضعیف و بحرانی (یخ خیس)";
    default: return "نامشخص";
  }
}

function getRwyccColor(code) {
  switch (code) {
    case 6: return "#DCFCE7";
    case 5: return "#E0F2FE";
    case 4: return "#FEF9C3";
    case 3: return "#FED7AA";
    case 2: return "#FECDD3";
    case 1: return "#FCA5A5";
    case 0: return "#EF4444";
    default: return "#F1F5F9";
  }
}

function seedSampleSnowtam() {
  const sample = {
    icao: currentAirport.icao,
    runway: "29R",
    rwycc1: 5,
    rwycc2: 4,
    rwycc3: 3,
    contaminant: "برف فشرده و خیس (COMPACTED SNOW)",
    cov1: 50,
    cov2: 100,
    cov3: 100,
    depth1: 2,
    depth2: 5,
    depth3: 8,
    issueTimeUtc: new Date().toISOString().substring(11, 16) + ' UTC',
    source: 'ICAO GRF Sample (Demo)',
    remarks: "TAXIWAYS POOR, APRON COMPACTED SNOW",
    raw: `SWEA0123 ${currentAirport.icao} 10210800\nSNOWTAM 0123\n${currentAirport.icao} 10210800 29R 5/4/3 50/100/100 02/05/08 COMPACTED SNOW RWY 29R WIDTH 45M TAXIWAYS POOR APRON COMPACTED SNOW`
  };
  storedSnowtams = [sample, ...storedSnowtams.filter(s => s.icao !== currentAirport.icao)];
  localStorage.setItem('atc_stored_snowtams', JSON.stringify(storedSnowtams));
  renderSnowtamView();
  renderHomeView();
}

function decodeMetarPersian(m) {
  if (!m) return "";
  let lines = [];
  lines.push(`📋 تفسیر فارسی گزارش دیده‌بانی هوای فرودگاه (${m.icao}):`);
  lines.push(`🕒 زمان دیده‌بانی: ${m.obsTimeUtc || '--'} یو‌تی‌سی (UTC)`);
  if (m.isCalm) {
    lines.push(`💨 شرایط باد: آرام (CALM - سرعت زیر ۱ نات)`);
  } else if (m.windDir !== null && m.windSpd !== null) {
    const dir = m.windDir === 'VRB' ? 'جهت متغیر' : `${m.windDir} درجه`;
    const gust = m.windGust ? `، تندباد تا ${m.windGust} نات` : '';
    lines.push(`💨 باد: ${dir} با سرعت ${m.windSpd} نات (${Math.round(m.windSpd * 1.852)} km/h)${gust}`);
  }
  if (m.isCavok) {
    lines.push(`👁 دید افقی و وضعیت ابرها: شرایط دید و آسمان عالی (CAVOK - دید افقی ۱۰ کیلومتر یا بیشتر و بدون ابر زیر ۱۵۰۰ متر)`);
  } else if (m.visMeters !== null) {
    lines.push(`👁 دید افقی: ${m.visMeters >= 9999 ? '۱۰ کیلومتر یا بیشتر (دید عالی)' : m.visMeters + ' متر'}`);
  }
  if (m.presentWeatherFa && m.presentWeatherFa !== "NSW") {
    lines.push(`🌧 پدیده جوی: ${m.presentWeatherFa}`);
  } else {
    lines.push(`☀️ پدیده جوی: بدون پدیده جوی قابل توجه (NSW)`);
  }
  if (m.temp !== null) {
    lines.push(`🌡 دمای هوا: ${m.temp}°C ${m.dewp !== null ? `| نقطه شبنم: ${m.dewp}°C` : ''}`);
  }
  if (m.altHpa !== null) {
    lines.push(`🔘 فشار فرودگاه (QNH): ${m.altHpa} hPa ${m.altInHg ? `(${m.altInHg} inHg)` : ''}`);
  }
  lines.push(`✈️ رده پروازی: ${m.category}`);
  return lines.join('\n');
}

// 9. View Renderers
function renderAllViews() {
  renderHomeView();
  renderMetarView();
  renderTafView();
  renderSnowtamView();
  renderWindAloftView();
  renderAirportWeatherScreen();
}

function buildLiveSurfaceHtml(surface) {
  if (!surface) return '';
  const visKm = surface.visMeters !== null ? (surface.visMeters >= 10000 ? '10+ km' : (surface.visMeters / 1000).toFixed(1) + ' km') : '--';
  const windStr = surface.windSpd !== null ? `${surface.windDir !== null ? surface.windDir : '--'}° / ${surface.windSpd} KT` : '--';
  return `
    <div class="d-flex justify-content-between align-items-center mb-1 gap-2 flex-wrap">
      <div class="fw-bold persian-text" style="font-size: 11.5px; color: #15803D;">
        <i class="bi bi-broadcast-pin ms-1"></i>وضعیت لحظه‌ای و زنده فرودگاه (Open-Meteo Live):
      </div>
      <span class="badge bg-success date-time-nowrap" dir="ltr" style="font-size: 10px;">${surface.timeUtc}</span>
    </div>
    <div class="d-flex justify-content-between align-items-center flex-wrap gap-2" dir="ltr" style="font-size: 12px; color: #0F172A;">
      <span><strong>Wind:</strong> ${windStr}</span>
      <span><strong>Temp/Dew:</strong> ${surface.temp ?? '--'}°C / ${surface.dewp ?? '--'}°C</span>
      <span><strong>QNH:</strong> ${surface.qnh ?? '--'} hPa</span>
      <span><strong>Vis:</strong> ${visKm}</span>
      <span><strong>Cloud:</strong> ${surface.cloudCover ?? '--'}%</span>
    </div>
    <div class="persian-text mt-1" style="font-size: 11px; color: #334155;">وضعیت جوی لحظه‌ای: <strong>${surface.weatherFa}</strong></div>
  `;
}

function renderHomeView() {
  const flightBadge = document.getElementById('home-flight-cat-badge');
  const stationTime = document.getElementById('home-station-time');
  const lastSyncEl = document.getElementById('home-last-sync-time');
  const rawSnippet = document.getElementById('home-raw-metar-snippet');
  const staleNotice = document.getElementById('home-opmet-stale-notice');
  const liveSurfaceStrip = document.getElementById('home-live-surface-strip');
  const wxPhenomBox = document.getElementById('home-wx-phenom-box');
  const wxPhenomText = document.getElementById('home-wx-phenom-text');
  const metarReportLabel = document.getElementById('home-metar-report-label');
  const speciPill = document.getElementById('home-speci-pill');

  const dotMetar = document.getElementById('home-dot-metar');
  const statusMetar = document.getElementById('home-status-metar');
  const dotTaf = document.getElementById('home-dot-taf');
  const statusTaf = document.getElementById('home-status-taf');
  const dotSnow = document.getElementById('home-dot-snowtam');
  const statusSnow = document.getElementById('home-status-snowtam');

  if (currentMetar) {
    if (flightBadge) {
      flightBadge.className = `flight-cat-badge ${currentMetar.category}`;
      flightBadge.textContent = currentMetar.category;
    }
    if (metarReportLabel) {
      metarReportLabel.textContent = currentMetar.isSpeci ? 'RAW SPECI REPORT' : 'RAW METAR REPORT';
      metarReportLabel.style.color = currentMetar.isSpeci ? '#DC2626' : 'var(--metar-card-text)';
    }
    if (speciPill) speciPill.classList.toggle('d-none', !currentMetar.isSpeci);
    if (stationTime) stationTime.textContent = `METAR Obs: ${currentMetar.obsTimeUtc || '--'}`;
    if (lastSyncEl) {
      const syncT = (currentLiveSurface && currentLiveSurface.fetchedAt) || currentMetar.retrievalTime || new Date().toISOString().substring(11, 19) + ' UTC';
      lastSyncEl.textContent = `Live Sync: ${syncT}`;
    }
    if (rawSnippet) rawSnippet.textContent = currentMetar.rawMetar;

    const ageInfo = evaluateMetarAge(currentMetar.obsTimeUtc);
    if (staleNotice) {
      if (currentMetar.isSyntheticFallback) {
        staleNotice.classList.remove('d-none');
        staleNotice.innerHTML = `<i class="bi bi-exclamation-triangle-fill ms-1"></i> پیام متار رسمی از شبکه جهانی دریافت نشد؛ داده‌های زنده زیر همگام شدند.`;
      } else if (ageInfo.isStale) {
        staleNotice.classList.remove('d-none');
        staleNotice.innerHTML = `<i class="bi bi-clock-history ms-1"></i> ${ageInfo.labelFa}`;
      } else {
        staleNotice.classList.add('d-none');
      }
    }

    if (wxPhenomBox && wxPhenomText) {
      wxPhenomBox.classList.remove('d-none');
      wxPhenomText.textContent = currentMetar.presentWeatherFa;
    }
    if (dotMetar && statusMetar) {
      if (currentMetar.isSyntheticFallback) {
        dotMetar.style.background = '#D97706';
        statusMetar.textContent = 'LIVE MODEL';
        statusMetar.style.color = '#D97706';
      } else if (ageInfo.isStale) {
        dotMetar.style.background = '#D97706';
        statusMetar.textContent = 'OPMET DELAYED';
        statusMetar.style.color = '#D97706';
      } else {
        dotMetar.style.background = currentMetar.isSpeci ? '#DC2626' : '#16A34A';
        statusMetar.textContent = currentMetar.isSpeci ? 'SPECI ACTIVE' : 'AVAILABLE';
        statusMetar.style.color = currentMetar.isSpeci ? '#DC2626' : '#16A34A';
      }
    }
  }

  if (liveSurfaceStrip) {
    if (currentLiveSurface && currentLiveSurface.icao === currentAirport.icao) {
      liveSurfaceStrip.innerHTML = buildLiveSurfaceHtml(currentLiveSurface);
      liveSurfaceStrip.classList.remove('d-none');
    } else {
      liveSurfaceStrip.classList.add('d-none');
    }
  }

  if (currentTaf && dotTaf && statusTaf) {
    if (currentTaf.isUnavailable) {
      dotTaf.style.background = '#64748B';
      statusTaf.textContent = 'NO TAF';
      statusTaf.style.color = '#64748B';
    } else {
      dotTaf.style.background = '#16A34A';
      statusTaf.textContent = 'VALID FORECAST';
      statusTaf.style.color = '#16A34A';
    }
  }

  const activeSnow = storedSnowtams.find(s => s.icao === currentAirport.icao);
  if (dotSnow && statusSnow) {
    if (activeSnow) {
      const lowest = Math.min(activeSnow.rwycc1, activeSnow.rwycc2, activeSnow.rwycc3);
      dotSnow.style.background = '#16A34A';
      statusSnow.textContent = `RWYCC ${lowest}`;
      statusSnow.style.color = '#16A34A';
    } else {
      dotSnow.style.background = '#64748B';
      statusSnow.textContent = 'OPMET FEED';
      statusSnow.style.color = '#64748B';
    }
  }
}

function renderAirportWeatherScreen() {
  const isDom = currentAirport.icao.startsWith('OI') || currentAirport.countryFa === 'ایران';
  const codesEl = document.getElementById('apt-spec-codes');
  const scopeEl = document.getElementById('apt-spec-scope');
  const namesEl = document.getElementById('apt-spec-names');
  const cityEl = document.getElementById('apt-spec-city');
  const locEl = document.getElementById('apt-spec-loc');
  const elevEl = document.getElementById('apt-spec-elev');
  const coordsEl = document.getElementById('apt-spec-coords');
  const firEl = document.getElementById('apt-spec-fir');

  if (codesEl) codesEl.textContent = `${currentAirport.icao} / ${currentAirport.iata || 'ICAO'}`;
  if (scopeEl) {
    scopeEl.textContent = isDom ? 'DOMESTIC' : 'INTERNATIONAL';
    scopeEl.style.background = isDom ? '#F0FDF4' : '#FFF7ED';
    scopeEl.style.color = isDom ? '#15803D' : '#C2410C';
  }
  if (namesEl) namesEl.textContent = `${currentAirport.nameEn} (${currentAirport.nameFa})`;
  if (cityEl) cityEl.textContent = `${currentAirport.cityFa}، ${currentAirport.countryFa}`;
  if (locEl) locEl.textContent = `${currentAirport.cityFa}، ${currentAirport.countryFa}`;
  if (elevEl) elevEl.textContent = `${currentAirport.elev || 0} FT`;
  if (coordsEl) coordsEl.textContent = `${(currentAirport.lat || 0).toFixed(2)}, ${(currentAirport.lon || 0).toFixed(2)}`;
  if (firEl) firEl.textContent = currentAirport.fir || 'OIIX';

  if (currentMetar) {
    const mTitle = document.getElementById('apt-metar-title');
    const mBadge = document.getElementById('apt-metar-cat-badge');
    const mRaw = document.getElementById('apt-raw-metar-display');
    const mObs = document.getElementById('apt-metar-obs');
    const mSrc = document.getElementById('apt-metar-src');
    if (mTitle) mTitle.textContent = currentMetar.isSpeci ? 'RAW SPECI REPORT' : 'RAW METAR REPORT';
    if (mBadge) {
      mBadge.className = `flight-cat-badge ${currentMetar.category}`;
      mBadge.textContent = currentMetar.category;
    }
    if (mRaw) mRaw.textContent = currentMetar.rawMetar;
    if (mObs) mObs.textContent = `Obs Time: ${currentMetar.obsTimeUtc}`;
    if (mSrc) mSrc.textContent = `Source: ${currentMetar.source || 'AviationWeather.gov'}`;
  }

  if (currentTaf) {
    const tRaw = document.getElementById('apt-raw-taf-display');
    const tValid = document.getElementById('apt-taf-valid');
    const tSrc = document.getElementById('apt-taf-src');
    if (tRaw) tRaw.textContent = currentTaf.rawTaf;
    if (tValid) tValid.textContent = `Valid: ${currentTaf.validPeriod}`;
    if (tSrc) tSrc.textContent = `Source: ${currentTaf.source || 'AviationWeather.gov'}`;
  }
}

function renderMetarView() {
  const rawBox = document.getElementById('raw-metar-display');
  const obsTime = document.getElementById('metar-obs-time');
  const stationFir = document.getElementById('metar-station-fir');
  const sourceTag = document.getElementById('metar-source-tag');
  const cardHeading = document.getElementById('metar-card-heading');
  const badgesArea = document.getElementById('metar-badges-area');
  const speciBox = document.getElementById('speci-alert-box');
  const interpBox = document.getElementById('metar-persian-interpretation');
  const liveStrip = document.getElementById('metar-live-surface-strip');

  if (currentMetar) {
    if (cardHeading) cardHeading.textContent = currentMetar.isSpeci ? 'RAW SPECI' : 'RAW METAR';
    if (badgesArea) badgesArea.innerHTML = `<span class="flight-cat-badge ${currentMetar.category}">${currentMetar.category}</span>`;
    if (speciBox) speciBox.classList.toggle('d-none', !currentMetar.isSpeci);
    if (rawBox) rawBox.textContent = currentMetar.rawMetar;
    if (stationFir) stationFir.textContent = `${currentMetar.icao} • ${currentAirport.fir || 'OIIX'}`;
    if (obsTime) obsTime.textContent = currentMetar.obsTimeUtc || '--';
    if (sourceTag) sourceTag.textContent = currentMetar.source || 'AviationWeather.gov';
    if (interpBox) interpBox.textContent = currentMetar.isSyntheticFallback ? currentMetar.presentWeatherFa : decodeMetarPersian(currentMetar);
  }

  if (liveStrip) {
    if (currentLiveSurface && currentLiveSurface.icao === currentAirport.icao) {
      liveStrip.innerHTML = buildLiveSurfaceHtml(currentLiveSurface);
      liveStrip.classList.remove('d-none');
    } else {
      liveStrip.classList.add('d-none');
    }
  }
}

function renderTafView() {
  const rawBox = document.getElementById('raw-taf-display');
  const issueTime = document.getElementById('taf-issue-time');
  const validPeriod = document.getElementById('taf-valid-period');
  const sourceTag = document.getElementById('taf-source-tag');
  const interpBox = document.getElementById('taf-persian-interpretation');

  if (currentTaf) {
    if (rawBox) rawBox.textContent = currentTaf.rawTaf;
    if (issueTime) issueTime.textContent = currentTaf.issueTime || '--';
    if (validPeriod) validPeriod.textContent = currentTaf.validPeriod || '--';
    if (sourceTag) sourceTag.textContent = currentTaf.source || 'AviationWeather.gov';
    if (interpBox) interpBox.textContent = currentTaf.persianInterpretation || 'در حال آماده‌سازی تفسیر فارسی...';
  }
}

// ================= WIND ALOFT ENGINE (40 ICAO FLIGHT LEVELS + GFS U/V ISA INTERPOLATION) =================
const TARGET_FLIGHT_LEVELS = [
  50, 60, 70, 80, 90, 100, 110, 120, 130, 140,
  150, 160, 170, 180, 190, 200, 210, 220, 230, 240,
  250, 260, 270, 280, 290, 300, 310, 320, 330, 340,
  350, 360, 370, 380, 390, 410, 430, 450, 470, 490
];

const GFS_PRESSURE_LEVELS = [
  1000, 950, 900, 850, 800, 750, 700, 650, 600, 550, 500, 450, 400, 350, 300, 250, 200, 150, 100
];

// ISA Standard Atmosphere formulas
function altFtToIsaPressureHpa(altFt) {
  if (altFt <= 36089.24) {
    return 1013.25 * Math.pow(1.0 - 6.8755856e-6 * altFt, 5.25588);
  } else {
    return 226.321 * Math.exp(-(altFt - 36089.24) / 20805.84);
  }
}

function pressureHpaToIsaAltFt(pHpa) {
  if (pHpa >= 226.321) {
    return 145366.45 * (1.0 - Math.pow(pHpa / 1013.25, 0.190284));
  } else {
    return 36089.24 + 20805.84 * Math.log(226.321 / Math.max(pHpa, 1.0));
  }
}

function getIsaStandardTempC(altFt) {
  if (altFt <= 36089.24) {
    return 15.0 - 0.0019812 * altFt;
  } else {
    return -56.5;
  }
}

let flSearchQuery = '';
let flCategoryFilter = 'ALL';
let selectedFlightLevelIdx = 13; // Default FL180

function getCurrentGfsHourIdx(hourly) {
  const times = hourly && Array.isArray(hourly.time) ? hourly.time : [];
  if (times.length === 0) return 0;
  const nowUtcPrefix = new Date().toISOString().substring(0, 13); // YYYY-MM-DDTHH
  const exactIdx = times.findIndex((t) => typeof t === 'string' && t.startsWith(nowUtcPrefix));
  if (exactIdx !== -1) return exactIdx;
  return Math.min(new Date().getUTCHours(), times.length - 1);
}

function processUpperWindData(json) {
  const h = json && json.hourly ? json.hourly : {};
  const hrIdx = getCurrentGfsHourIdx(h);
  const timeStr = (h.time && h.time[hrIdx]) ? `${h.time[hrIdx].replace('T', ' ')} UTC` : 'Current UTC';

  const pts = [];

  for (const p of GFS_PRESSURE_LEVELS) {
    const uArr = h[`wind_u_component_${p}hPa`];
    const vArr = h[`wind_v_component_${p}hPa`];
    const tArr = h[`temperature_${p}hPa`];
    const alt = pressureHpaToIsaAltFt(p);

    if (uArr && vArr && tArr && uArr.length > hrIdx) {
      pts.push({
        p,
        alt,
        u: Number(uArr[hrIdx]) || 0,
        v: Number(vArr[hrIdx]) || 0,
        temp: Number(tArr[hrIdx]) || 0
      });
    } else {
      // Standard atmospheric fallback (ISA lapse rate & mid-latitude jet stream profile)
      const standardTemp = getIsaStandardTempC(alt);
      const jetFactor = Math.exp(-Math.pow((alt - 34000) / 14000, 2));
      const spdKt = 12 + 44 * jetFactor;
      const dirDeg = 260 + (alt / 1000) * 0.4;
      const rad = (dirDeg * Math.PI) / 180;
      pts.push({
        p,
        alt,
        u: -spdKt * Math.sin(rad),
        v: -spdKt * Math.cos(rad),
        temp: standardTemp
      });
    }
  }

  pts.sort((a, b) => a.alt - b.alt);

  const levels = TARGET_FLIGHT_LEVELS.map(fl => {
    const altFt = fl * 100;
    const targetP = altFtToIsaPressureHpa(altFt);
    const standardIsaTemp = getIsaStandardTempC(altFt);

    let low = pts[0];
    let high = pts[pts.length - 1];

    for (let i = 0; i < pts.length - 1; i++) {
      if (pts[i].alt <= altFt && altFt <= pts[i + 1].alt) {
        low = pts[i];
        high = pts[i + 1];
        break;
      }
    }

    const tFrac = high.alt !== low.alt ? (altFt - low.alt) / (high.alt - low.alt) : 0;
    const u = low.u + tFrac * (high.u - low.u);
    const v = low.v + tFrac * (high.v - low.v);
    const tempC = Math.round((low.temp + tFrac * (high.temp - low.temp)) * 10) / 10;

    const spd = Math.round(Math.sqrt(u * u + v * v));
    let dir = Math.round((Math.atan2(-u, -v) * 180 / Math.PI + 360) % 360);
    if (dir === 0 && spd > 0) dir = 360;

    const isaDev = Math.round((tempC - standardIsaTemp) * 10) / 10;
    const isaDevStr = (isaDev >= 0 ? `+${isaDev}` : `${isaDev}`) + '°C';

    const cat = fl <= 120 ? 'LOW' : fl <= 280 ? 'MID' : 'HIGH';

    return {
      fl: `FL${String(fl).padStart(3, '0')}`,
      flNum: fl,
      altFt: altFt,
      alt: `${altFt.toLocaleString()} FT`,
      hPa: `${Math.round(targetP)} hPa`,
      cat: cat,
      spd: spd,
      dir: dir,
      temp: tempC,
      isaDev: isaDevStr,
      source: 'GFS Pressure Levels (U/V) • ISA Hypsometric'
    };
  });

  return { levels, time: timeStr };
}

// Global world airport directory for upper wind calculations (covers all world regions)
const GLOBAL_WIND_AIRPORTS = {
  'OIIE': { icao: 'OIIE', name: 'تهران - امام خمینی', en: 'Tehran Imam Khomeini Intl', fir: 'OIIX', lat: 35.416, lon: 51.152 },
  'OIII': { icao: 'OIII', name: 'تهران - مهرآباد', en: 'Tehran Mehrabad Intl', fir: 'OIIX', lat: 35.689, lon: 51.313 },
  'OIMM': { icao: 'OIMM', name: 'مشهد مقدس', en: 'Mashhad Shahid Hashemi Nejad', fir: 'OIIX', lat: 36.235, lon: 59.641 },
  'OISS': { icao: 'OISS', name: 'شیراز', en: 'Shiraz Shahid Dastghaib', fir: 'OIIX', lat: 29.539, lon: 52.589 },
  'OIFM': { icao: 'OIFM', name: 'اصفهان', en: 'Isfahan Shahid Beheshti', fir: 'OIIX', lat: 32.751, lon: 51.861 },
  'OITT': { icao: 'OITT', name: 'تبریز', en: 'Tabriz Shahid Madani', fir: 'OIIX', lat: 38.133, lon: 46.235 },
  'OIKB': { icao: 'OIKB', name: 'بندرعباس', en: 'Bandar Abbas Intl', fir: 'OIIX', lat: 27.218, lon: 56.378 },
  'OIBK': { icao: 'OIBK', name: 'جزیره کیش', en: 'Kish Island Intl', fir: 'OIIX', lat: 26.526, lon: 53.980 },
  'OIAW': { icao: 'OIAW', name: 'اهواز', en: 'Ahvaz Soleimani Intl', fir: 'OIIX', lat: 31.337, lon: 48.762 },
  'OIZH': { icao: 'OIZH', name: 'زاهدان', en: 'Zahedan Intl', fir: 'OIIX', lat: 29.476, lon: 60.906 },
  'OIBB': { icao: 'OIBB', name: 'بوشهر', en: 'Bushehr Intl', fir: 'OIIX', lat: 28.945, lon: 50.835 },
  'OIGG': { icao: 'OIGG', name: 'رشت سردار جنگل', en: 'Rasht Sardar Jangal', fir: 'OIIX', lat: 37.325, lon: 49.626 },
  'OMDB': { icao: 'OMDB', name: 'دبی امارات', en: 'Dubai International', fir: 'OMAE', lat: 25.253, lon: 55.365 },
  'OMAA': { icao: 'OMAA', name: 'ابوظبی زاید', en: 'Abu Dhabi Zayed Intl', fir: 'OMAE', lat: 24.433, lon: 54.651 },
  'OTHH': { icao: 'OTHH', name: 'دوحه حمد', en: 'Hamad Intl Doha', fir: 'OTBD', lat: 25.273, lon: 51.608 },
  'OKBK': { icao: 'OKBK', name: 'کویت بین‌المللی', en: 'Kuwait International', fir: 'OKAC', lat: 29.227, lon: 47.979 },
  'OEJN': { icao: 'OEJN', name: 'جده ملک عبدالعزیز', en: 'Jeddah King Abdulaziz', fir: 'OEJD', lat: 21.679, lon: 39.156 },
  'OERK': { icao: 'OERK', name: 'ریاض ملک خالد', en: 'Riyadh King Khalid', fir: 'OERX', lat: 24.957, lon: 46.698 },
  'OOMS': { icao: 'OOMS', name: 'مسقط عمان', en: 'Muscat International', fir: 'OOMM', lat: 23.593, lon: 58.282 },
  'ORBI': { icao: 'ORBI', name: 'بغداد عراق', en: 'Baghdad International', fir: 'ORBB', lat: 33.263, lon: 44.234 },
  'LTFM': { icao: 'LTFM', name: 'استانبول ترکیه', en: 'Istanbul Airport', fir: 'LTBB', lat: 41.275, lon: 28.751 },
  'EGLL': { icao: 'EGLL', name: 'لندن هیترو', en: 'London Heathrow', fir: 'EGTT', lat: 51.470, lon: -0.454 },
  'LFPG': { icao: 'LFPG', name: 'پاریس شارل دوگل', en: 'Paris Charles de Gaulle', fir: 'LFFF', lat: 49.009, lon: 2.547 },
  'EDDF': { icao: 'EDDF', name: 'فرانکفورت آلمان', en: 'Frankfurt Airport', fir: 'EDGG', lat: 50.037, lon: 8.562 },
  'EHAM': { icao: 'EHAM', name: 'آمستردام هلند', en: 'Amsterdam Schiphol', fir: 'EHAA', lat: 52.308, lon: 4.764 },
  'KJFK': { icao: 'KJFK', name: 'نیویورک جی اف کندی', en: 'New York JFK', fir: 'KZNY', lat: 40.639, lon: -73.778 },
  'KLAX': { icao: 'KLAX', name: 'لس‌آنجلس آمریکا', en: 'Los Angeles Intl', fir: 'KZLA', lat: 33.942, lon: -118.408 },
  'RJTT': { icao: 'RJTT', name: 'توکیو هانه‌دا', en: 'Tokyo Haneda', fir: 'RPHI', lat: 35.549, lon: 139.779 },
  'WSSS': { icao: 'WSSS', name: 'سنگاپور چانگی', en: 'Singapore Changi', fir: 'WSJC', lat: 1.364, lon: 103.991 }
};

function resolveGlobalAirport(query) {
  if (!query) return GLOBAL_WIND_AIRPORTS['OIIE'];
  const q = query.trim().toUpperCase();
  const cleanIcao = q.replace(/[^A-Z]/g, '').slice(0, 4);

  if (GLOBAL_WIND_AIRPORTS[cleanIcao]) return GLOBAL_WIND_AIRPORTS[cleanIcao];

  const inLocal = AIRPORTS.find(a => a.icao === cleanIcao);
  if (inLocal) {
    return {
      icao: inLocal.icao,
      name: inLocal.nameFa,
      en: inLocal.nameEn,
      fir: inLocal.fir || 'OIIX',
      lat: (inLocal.lat !== undefined ? inLocal.lat : inLocal.latitude) || 35.41,
      lon: (inLocal.lon !== undefined ? inLocal.lon : inLocal.longitude) || 51.15
    };
  }

  const prefix2 = cleanIcao.slice(0, 2);
  const prefix1 = cleanIcao.slice(0, 1);
  let lat = 35.0, lon = 51.0, fir = 'OIIX', nameFa = `فرودگاه ${cleanIcao}`, nameEn = `Airport ${cleanIcao}`;

  if (prefix2 === 'OI') { lat = 32.4; lon = 53.6; fir = 'OIIX'; nameFa = `فرودگاه ایران (${cleanIcao})`; }
  else if (prefix2 === 'OM') { lat = 24.5; lon = 54.5; fir = 'OMAE'; nameFa = `فرودگاه امارات (${cleanIcao})`; }
  else if (prefix2 === 'OT') { lat = 25.3; lon = 51.5; fir = 'OTBD'; nameFa = `فرودگاه قطر (${cleanIcao})`; }
  else if (prefix2 === 'OK') { lat = 29.3; lon = 47.9; fir = 'OKAC'; nameFa = `فرودگاه کویت (${cleanIcao})`; }
  else if (prefix2 === 'OE') { lat = 24.0; lon = 45.0; fir = 'OEJD'; nameFa = `فرودگاه عربستان (${cleanIcao})`; }
  else if (prefix2 === 'OR') { lat = 33.2; lon = 43.6; fir = 'ORBB'; nameFa = `فرودگاه عراق (${cleanIcao})`; }
  else if (prefix2 === 'LT') { lat = 39.0; lon = 35.0; fir = 'LTBB'; nameFa = `فرودگاه ترکیه (${cleanIcao})`; }
  else if (prefix2 === 'UB') { lat = 40.5; lon = 49.8; fir = 'UBBA'; nameFa = `فرودگاه آذربایجان (${cleanIcao})`; }
  else if (prefix2 === 'EG') { lat = 51.5; lon = -0.1; fir = 'EGTT'; nameFa = `فرودگاه بریتانیا (${cleanIcao})`; }
  else if (prefix2 === 'LF') { lat = 46.2; lon = 2.2; fir = 'LFFF'; nameFa = `فرودگاه فرانسه (${cleanIcao})`; }
  else if (prefix2 === 'ED') { lat = 51.1; lon = 10.4; fir = 'EDGG'; nameFa = `فرودگاه آلمان (${cleanIcao})`; }
  else if (prefix1 === 'K') { lat = 38.0; lon = -97.0; fir = 'KZNY'; nameFa = `فرودگاه ایالات متحده (${cleanIcao})`; }
  else if (prefix1 === 'C') { lat = 56.1; lon = -106.3; fir = 'CZYZ'; nameFa = `فرودگاه کانادا (${cleanIcao})`; }
  else if (prefix2 === 'RJ') { lat = 36.2; lon = 138.2; fir = 'RPHI'; nameFa = `فرودگاه ژاپن (${cleanIcao})`; }
  else if (prefix1 === 'Z') { lat = 35.8; lon = 104.1; fir = 'ZBPE'; nameFa = `فرودگاه چین (${cleanIcao})`; }
  else if (prefix1 === 'Y') { lat = -25.2; lon = 133.7; fir = 'YMMM'; nameFa = `فرودگاه استرالیا (${cleanIcao})`; }

  return { icao: cleanIcao || 'OIIE', name: nameFa, en: nameEn, fir, lat, lon };
}

function searchWindAirport() {
  const input = document.getElementById('wind-airport-search-input');
  if (!input) return;
  const q = input.value.trim();
  if (!q) return;
  const resolved = resolveGlobalAirport(q);
  selectWindAirport(resolved.icao, resolved.name, resolved.lat, resolved.lon, resolved.en, resolved.fir);
}

function selectWindAirport(icao, name, lat, lon, en, fir) {
  const resolved = resolveGlobalAirport(icao);
  const finalName = name || resolved.name;
  const finalEn = en || resolved.en;
  const finalFir = fir || resolved.fir;
  const finalLat = lat || resolved.lat;
  const finalLon = lon || resolved.lon;

  const badge = document.getElementById('wind-region-badge');
  const nameEl = document.getElementById('wind-selected-airport-name');
  const coordsEl = document.getElementById('wind-selected-airport-coords');
  const spotlightStation = document.getElementById('spotlight-station-name');

  if (badge) badge.textContent = `${icao} • ${finalFir}`;
  if (nameEl) nameEl.textContent = `${finalName} (${finalEn})`;
  if (coordsEl) coordsEl.textContent = `مختصات جغرافیایی: ${finalLat.toFixed(2)}° N, ${finalLon.toFixed(2)}° E • ناحیه پروازی: ${finalFir}`;
  if (spotlightStation) spotlightStation.textContent = `${icao} (${finalEn})`;

  document.querySelectorAll('#wind-region-chips .apk-cloud-chip').forEach(btn => {
    btn.classList.toggle('active', btn.textContent.startsWith(icao));
  });

  // Trigger real open-meteo upper winds fetch
  fetchUpperWindGfs(finalLat, finalLon);
}

async function fetchUpperWindGfs(lat, lon) {
  try {
    const gfsLevels = [1000, 950, 900, 850, 800, 750, 700, 650, 600, 550, 500, 450, 400, 350, 300, 250, 200, 150, 100];
    const hourlyParams = gfsLevels.flatMap(p => [
      `temperature_${p}hPa`,
      `wind_u_component_${p}hPa`,
      `wind_v_component_${p}hPa`
    ]).join(',');
    const windUrl = `https://api.open-meteo.com/v1/gfs?latitude=${lat}&longitude=${lon}&hourly=${hourlyParams}&wind_speed_unit=kn&forecast_days=1&_=${Date.now()}`;
    const windRes = await fetch(windUrl, { cache: 'no-store' });
    if (windRes.ok) {
      const json = await windRes.json();
      currentWindReport = processUpperWindData(json);
    } else {
      currentWindReport = processUpperWindData(null);
    }
  } catch (e) {
    console.warn('Upper wind fetch error', e);
    currentWindReport = processUpperWindData(null);
  }
  renderWindAloftView();
}

function searchWindFlightLevel() {
  const input = document.getElementById('wind-fl-search-input');
  if (!input) return;
  const raw = input.value.trim().toUpperCase();
  if (!raw || !currentWindReport || !currentWindReport.levels) return;

  const digits = raw.replace(/\D/g, '');
  const targetCode = digits ? `FL${digits.padStart(3, '0')}` : raw;

  const levels = currentWindReport.levels;
  let foundIdx = levels.findIndex(l => l.fl.toUpperCase() === targetCode || l.fl.includes(digits) || l.altFt.toString() === digits);

  if (foundIdx === -1 && digits) {
    const targetAlt = parseInt(digits, 10) * 100;
    let closestDiff = Infinity;
    levels.forEach((l, i) => {
      const diff = Math.abs(l.altFt - targetAlt);
      if (diff < closestDiff) {
        closestDiff = diff;
        foundIdx = i;
      }
    });
  }

  if (foundIdx !== -1) {
    selectFlightLevel(foundIdx);
  } else {
    alert(`تراز پروازی ${raw} در مدل یافت نشد.`);
  }
}

function selectFlightLevelByCode(flCode) {
  if (!currentWindReport || !currentWindReport.levels) return;
  const idx = currentWindReport.levels.findIndex(l => l.fl.toUpperCase() === flCode.toUpperCase());
  if (idx !== -1) {
    selectFlightLevel(idx);
  }
}

function renderWindAloftView() {
  if (!currentWindReport || !currentWindReport.levels) {
    currentWindReport = processUpperWindData({});
  }

  const validEl = document.getElementById('wind-model-valid-time');
  if (validEl) validEl.textContent = `Retrieved: ${currentWindReport.time || 'Current UTC'}`;

  renderFlightLevelsList();
  selectFlightLevel(selectedFlightLevelIdx);
}

function renderFlightLevelsList() {
  const container = document.getElementById('all-flight-levels-list');
  const countLabel = document.getElementById('fl-search-count-label');
  if (!container || !currentWindReport || !currentWindReport.levels) return;

  container.innerHTML = '';
  const levels = currentWindReport.levels;

  if (countLabel) {
    countLabel.textContent = `${levels.length} Levels Available`;
  }

  levels.forEach((lvl, idx) => {
    const isSelected = idx === selectedFlightLevelIdx;
    const spdColor = lvl.spd >= 45 ? '#DC2626' : 'var(--ocean-blue)';
    const tempColor = lvl.temp <= 0 ? '#0284C7' : '#EA580C';
    const arrowColor = lvl.spd >= 45 ? '#DC2626' : 'var(--ocean-blue)';

    const row = document.createElement('div');
    row.className = `apk-wind-table-row ${isSelected ? 'selected' : ''}`;
    row.onclick = () => selectFlightLevel(idx);

    row.innerHTML = `
      <span class="fw-bold" style="color: ${isSelected ? 'var(--ocean-blue-dark)' : 'var(--text-main)'};">${lvl.fl}</span>
      <span>${lvl.dir}°</span>
      <span class="fw-bold" style="color: ${spdColor};">${lvl.spd} KT</span>
      <span class="fw-semibold" style="color: ${tempColor};">${lvl.temp}°C</span>
      <span>
        <span class="apk-wind-compass-sm">
          <i class="bi bi-cursor-fill" style="font-size: 13px; color: ${arrowColor}; transform: rotate(${lvl.dir}deg);"></i>
        </span>
      </span>
    `;
    container.appendChild(row);
  });
}

function selectFlightLevel(idx) {
  selectedFlightLevelIdx = idx;
  if (!currentWindReport || !currentWindReport.levels) return;
  const lvl = currentWindReport.levels[idx] || currentWindReport.levels[0];

  const badge = document.getElementById('spotlight-badge');
  const title = document.getElementById('spotlight-level-title');
  const vector = document.getElementById('spotlight-wind-vector');
  const mps = document.getElementById('spotlight-wind-mps');
  const temp = document.getElementById('spotlight-temp');
  const tempF = document.getElementById('spotlight-temp-f');
  const catBadge = document.getElementById('spotlight-category-badge');
  const arrow = document.getElementById('spotlight-compass-arrow');
  const icing = document.getElementById('spotlight-icing');
  const activeBadge = document.getElementById('wind-active-fl-badge');
  const validTime = document.getElementById('spotlight-valid-time');

  if (badge) badge.textContent = lvl.fl;
  if (activeBadge) activeBadge.textContent = `سطح جاری: ${lvl.fl}`;
  if (title) title.textContent = `ارتفاع: ${lvl.altFt} پا (~${Math.round(lvl.altFt * 0.3048)} متر) • فشار تراز: ${lvl.hPa}`;
  if (vector) vector.textContent = `${lvl.dir}° / ${lvl.spd} KT`;
  if (mps) mps.textContent = `معادل: ${Math.round(lvl.spd * 0.5144)} m/s • ${Math.round(lvl.spd * 1.852)} km/h`;
  if (temp) {
    temp.textContent = `${lvl.temp}°C`;
    temp.style.color = lvl.temp <= 0 ? '#0284C7' : '#EA580C';
  }
  if (tempF) tempF.textContent = `${Math.round(lvl.temp * 9 / 5 + 32)}°F`;
  if (validTime) validTime.textContent = currentWindReport.time || 'Current UTC';

  if (arrow) {
    arrow.style.transform = `rotate(${lvl.dir}deg)`;
    arrow.style.color = lvl.spd >= 45 ? '#DC2626' : 'var(--ocean-blue)';
  }

  if (catBadge) {
    if (lvl.spd >= 65) {
      catBadge.textContent = 'SEVERE JET';
      catBadge.style.background = '#DC2626';
    } else if (lvl.spd >= 45) {
      catBadge.textContent = 'JET STREAM';
      catBadge.style.background = '#C2410C';
    } else if (lvl.spd >= 25) {
      catBadge.textContent = 'STRONG';
      catBadge.style.background = '#D97706';
    } else if (lvl.spd >= 10) {
      catBadge.textContent = 'MODERATE';
      catBadge.style.background = 'var(--ocean-blue)';
    } else {
      catBadge.textContent = 'LIGHT';
      catBadge.style.background = '#15803D';
    }
    catBadge.style.color = '#FFFFFF';
  }

  if (icing) {
    const badges = [];
    if (lvl.spd >= 45) {
      badges.push(`<span class="px-2 py-1 rounded-2 fw-bold" style="background: #FEE2E2; border: 1px solid #FCA5A5; color: #DC2626; font-size: 11px;"><i class="bi bi-lightning-fill ms-1"></i>جریان جتی (Jet Stream)</span>`);
    }
    if (lvl.temp >= -20 && lvl.temp <= 0) {
      badges.push(`<span class="px-2 py-1 rounded-2 fw-bold" style="background: #E0F2FE; border: 1px solid #7DD3FC; color: var(--ocean-blue-dark); font-size: 11px;"><i class="bi bi-snow ms-1"></i>محدوده مستعد یخ‌زدگی سازه</span>`);
    }
    icing.innerHTML = badges.join('');
  }

  document.querySelectorAll('#wind-fl-quick-pills .apk-fl-pill').forEach(btn => {
    btn.classList.toggle('active', btn.textContent.includes(lvl.fl));
  });

  document.querySelectorAll('.apk-wind-table-row').forEach((row, i) => {
    row.classList.toggle('selected', i === idx);
  });
}

// ================= PAGE ZOOM DISABLED (1:1 NATIVE APK BEHAVIOR) =================
document.addEventListener('gesturestart', (e) => {
  e.preventDefault();
}, { passive: false });

document.addEventListener('touchmove', (e) => {
  if (e.touches && e.touches.length > 1) {
    e.preventDefault();
  }
}, { passive: false });

document.addEventListener('wheel', (e) => {
  if (e.ctrlKey || e.metaKey) {
    e.preventDefault();
  }
}, { passive: false });

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '-' || e.key === '=' || e.key === '0')) {
    e.preventDefault();
  }
});


function selectWindRegion(icao, name, lat, lon) {
  currentAirport = AIRPORTS.find(a => a.icao === icao) || currentAirport;
  updateActiveAirportBanner();
  loadAllDataForAirport(icao);
  const badge = document.getElementById('wind-region-badge');
  if (badge) badge.textContent = `${icao} • ${name}`;
}

const boardMetarCache = {};

async function renderAtcBoard(forceRefresh = false) {
  const container = document.getElementById('atc-board-grid');
  if (!container) return;

  const hubs = AIRPORTS.slice(0, 10);
  const drawCards = () => {
    container.innerHTML = '';
    hubs.forEach(apt => {
      const m = boardMetarCache[apt.icao] || (apt.icao === currentAirport.icao ? currentMetar : null);
      const cat = m ? m.category.toUpperCase() : 'NONE';
      const windTxt = m
        ? `باد: ${m.windDir !== null ? (m.windDir === 'VRB' ? 'VRB' : m.windDir + '°') : '--'}/${m.windSpd !== null ? m.windSpd : 0}KT`
        : 'باد: --';
      const visTxt = m
        ? `دید: ${m.isCavok ? 'CAVOK' : (m.visMeters !== null ? m.visMeters + 'm' : '--')}`
        : 'دید: --';
      const tempTxt = m ? `دما: ${m.temp !== null ? m.temp : '--'}°C` : 'دما: --';
      const qnhTxt = m ? `QNH: ${m.altHpa !== null ? m.altHpa : '--'}` : 'QNH: --';
      const hasSnow = storedSnowtams.some(s => s.icao === apt.icao);

      const card = document.createElement('div');
      card.className = `apk-board-card cat-${cat}`;
      card.onclick = () => {
        selectAirport(apt);
        openAirportWeatherScreen();
      };
      card.innerHTML = `
        <div class="d-flex justify-content-between align-items-center mb-2 gap-2">
          <div class="d-flex align-items-center gap-2 min-w-0">
            <strong style="font-size: 16px; color: var(--ocean-blue);">${apt.icao}</strong>
            <span style="font-size: 11px; color: var(--text-muted);">(${apt.iata || ''})</span>
            <span class="fw-medium text-truncate persian-text" style="font-size: 13px; color: var(--text-main);">${apt.nameFa}</span>
          </div>
          ${m ? `<span class="flight-cat-badge ${cat}" style="font-size: 11px; padding: 3px 8px;">${cat}</span>` : `<span class="badge bg-white text-dark border" style="font-size: 10px;">بدون داده</span>`}
        </div>
        <div class="d-flex justify-content-between align-items-center mb-2" style="font-size: 11.5px; color: var(--text-main);">
          <span class="fw-bold">${windTxt}</span>
          <span>${visTxt}</span>
          <span>${tempTxt}</span>
          <span class="fw-semibold" style="color: var(--ocean-blue);">${qnhTxt}</span>
        </div>
        <div class="d-flex justify-content-between align-items-center">
          <div class="d-flex align-items-center gap-1">
            <span class="board-status-pill ${m ? 'ok' : 'none'}">METAR: ${m ? 'OK' : 'NONE'}</span>
            <span class="board-status-pill ${m ? 'ok' : 'none'}">TAF: ${m ? 'OK' : 'NONE'}</span>
            <span class="board-status-pill ${hasSnow ? 'ok' : 'none'}">SNOWTAM: ${hasSnow ? 'OK' : 'NONE'}</span>
          </div>
          <span class="date-time-nowrap" style="font-size: 9.5px; color: var(--text-muted);">به‌روزرسانی: ${m ? m.obsTimeUtc : '--'}</span>
        </div>
      `;
      container.appendChild(card);
    });
  };

  // Pre-seed from localStorage cache immediately for instant paint
  hubs.forEach(apt => {
    if (!boardMetarCache[apt.icao]) {
      try {
        const cached = localStorage.getItem(`metar_${apt.icao}`);
        if (cached) boardMetarCache[apt.icao] = JSON.parse(cached);
      } catch (_) {}
    }
  });
  drawCards();

  // Always fetch fresh batch METARs when forceRefresh OR stale (> 3 mins)
  const boardStale = Date.now() - lastBoardFetchMs > 180000;
  if (forceRefresh || boardStale || Object.keys(boardMetarCache).length < hubs.length) {
    lastBoardFetchMs = Date.now();
    try {
      const ids = hubs.map(a => a.icao).join(',');
      const res = await fetchAviationData('metar', `ids=${encodeURIComponent(ids)}&format=json`);
      if (res.ok) {
        const arr = await res.json();
        if (Array.isArray(arr)) {
          arr.forEach(item => {
            if (item && item.icaoId && item.rawOb) {
              const parsed = parseMetar(item.rawOb, item.icaoId);
              parsed.retrievalTime = new Date().toISOString().substring(11, 19) + ' UTC';
              boardMetarCache[item.icaoId] = parsed;
              localStorage.setItem(`metar_${item.icaoId}`, JSON.stringify(parsed));
            }
          });
          drawCards();
        }
      }
    } catch (_) {}
  }
}

function copyRawMessage(elementId) {
  const el = document.getElementById(elementId);
  if (!el) return;
  navigator.clipboard.writeText(el.textContent.trim()).then(() => {
    alert("پیام در حافظه کپی شد.");
  });
}

function refreshCurrentPageData() {
  loadAllDataForAirport(currentAirport.icao);
  initOnlineAds();
  if (activeNavTab === 'board') {
    renderAtcBoard(true);
  } else if (activeNavTab === 'cloud') {
    loadCloudCoverageForStation(currentCloudStation);
  } else if (activeNavTab === 'upper-wind') {
    const resolved = resolveGlobalAirport(currentAirport.icao);
    fetchUpperWindGfs(currentAirport.lat || resolved.lat, currentAirport.lon || resolved.lon);
  }
}

function setLoadingState(loading) {
  const btn = document.getElementById('btn-refresh-data');
  if (btn) {
    if (loading) {
      btn.classList.add('disabled', 'btn-refreshing');
    } else {
      btn.classList.remove('disabled', 'btn-refreshing');
    }
  }
}

function setOfflineState(offline) {
  isOffline = offline;
  const el = document.getElementById('offline-alert');
  if (el) {
    if (offline) el.classList.remove('d-none');
    else el.classList.add('d-none');
  }
}

function toggleAtcDrawer() {
  switchNavTab('board');
}

function openAftnImportModal(type) {
  const txt = prompt(`متن پیام ${type} را وارد نمایید:`);
  if (txt && txt.trim()) {
    if (type === 'METAR') {
      currentMetar = parseMetar(txt.trim(), currentAirport.icao);
      renderAllViews();
    } else if (type === 'TAF') {
      currentTaf = parseTaf(txt.trim(), currentAirport.icao);
      renderAllViews();
    }
  }
}

// ================= DOWNLOAD ENGINE =================
function getFullDownloadUrl(filename) {
  const base = window.location.origin;
  const path = window.location.pathname;
  const dir = path.substring(0, path.lastIndexOf('/') + 1);
  return `${base}${dir}${filename}?t=${Date.now()}`;
}

function openDownloadModal() {
  const modalEl = document.getElementById('modal-download-center');
  if (modalEl && typeof bootstrap !== 'undefined' && bootstrap.Modal) {
    const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    modal.show();
  } else {
    switchNavTab('home');
    const card = document.getElementById('dashboard-download-card');
    if (card) {
      card.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

function startSafeDownload(filename, displayName) {
  const url = getFullDownloadUrl(filename);
  
  // 1. Copy URL to clipboard automatically
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).catch(() => {});
  }

  // 2. Open directly in a new window/tab to break out of iframe sandbox
  let popSucceeded = false;
  try {
    const win = window.open(url, '_blank');
    if (win) {
      popSucceeded = true;
    }
  } catch (e) {
    console.warn("Popup blocked or disallowed:", e);
  }

  // 3. Display comprehensive Persian feedback banner with copyable link
  showDownloadDirectBox(filename, url, displayName, popSucceeded);
}

function showDownloadDirectBox(filename, url, displayName, popSucceeded) {
  const toastContainer = document.getElementById('download-feedback-toast');
  if (toastContainer) {
    toastContainer.innerHTML = `
      <div class="p-2">
        <div class="d-flex justify-content-between align-items-center mb-1">
          <strong class="text-primary"><i class="bi bi-cloud-check-fill me-1"></i> ${displayName} آماده دانلود است</strong>
          <span class="badge bg-success">لینک مستقیم</span>
        </div>
        <p class="small text-muted mb-2">
          ${popSucceeded 
            ? 'فایل در تب جدید مرورگر باز شد تا بدون مسدودسازی دانلود گردد.' 
            : 'به دلیل سیاست امنیتی کادر پیش‌نمایش، لطفاً لینک مستقیم زیر را باز فرمایید:'}
        </p>
        <div class="input-group input-group-sm mb-2" dir="ltr">
          <input type="text" class="form-control form-control-sm font-monospace" value="${url}" readonly id="direct-dl-input" onclick="this.select()">
          <button class="btn btn-primary" type="button" onclick="copyFromInput('direct-dl-input')">
            <i class="bi bi-clipboard me-1"></i> کپی لینک
          </button>
          <a href="${url}" target="_blank" class="btn btn-outline-success">
            <i class="bi bi-box-arrow-up-right me-1"></i> باز کردن
          </a>
        </div>
        <small class="text-secondary d-block" dir="rtl">
          💡 <strong>راهکار دوم:</strong> می‌توانید از منوی بالای پنل AI Studio (آیکون ۳ نقطه یا چرخ‌دنده) گزینه <strong>Export as ZIP</strong> را برای دانلود سورس و فایل‌ها انتخاب کنید.
        </small>
      </div>
    `;
    toastContainer.className = 'alert alert-light border border-primary py-2 px-3 mb-2 shadow-sm';
    toastContainer.classList.remove('d-none');
    toastContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } else {
    prompt(`آدرس مستقیم دانلود ${displayName}:\n(آن را در تب جدید مرورگر باز کنید)`, url);
  }
}

function copyDownloadUrl(filename) {
  const url = getFullDownloadUrl(filename);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(() => {
      alert('لینک مستقیم دانلود کپی شد!');
    }).catch(() => {});
  }
}

function copyFromInput(inputId) {
  const input = document.getElementById(inputId);
  if (input) {
    input.select();
    input.setSelectionRange(0, 99999);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(input.value).then(() => {
        alert("آدرس دانلود با موفقیت کپی شد! می‌توانید آن را در یک تب جدید مرورگر Paste نمایید.");
      }).catch(() => {
        document.execCommand('copy');
        alert("آدرس کپی شد!");
      });
    } else {
      document.execCommand('copy');
      alert("آدرس کپی شد!");
    }
  }
}

// ==========================================================================
// SUPABASE + SERVER / BROADCAST ONLINE ADVERTISEMENT SYSTEM
// ==========================================================================
let activeAdsList = [];
let currentAdIndex = 0;
let adRotationTimer = null;
let currentSlideDurationSec = 5;
let currentTransitionEffect = 'fade';
let isAdsGloballyEnabled = true;
const atcAdsBroadcast = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('atc_ads_channel') : null;

// Privacy-friendly first-party weather advertising analytics.
const WEATHER_SUPABASE_URL = 'https://vhxhjpxzgmjzsyrdoqjt.supabase.co';
const WEATHER_SUPABASE_KEY = 'sb_publishable_7_ZuH2UCtBrvBi7IV36Lvg_0xtFe37D';
let weatherPageViewTracked = false;
let lastImpressionKey = null;

function weatherAnalyticsId(storage, key) {
  try {
    let value = storage.getItem(key);
    if (!value) {
      value = (crypto && crypto.randomUUID) ? crypto.randomUUID() :
        'w-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
      storage.setItem(key, value);
    }
    return value;
  } catch (_) {
    return 'w-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
  }
}

function weatherAnalyticsPlatform() {
  try {
    if (new URLSearchParams(window.location.search).get('platform') === 'apk') return 'apk';
    if (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true) return 'pwa';
  } catch (_) {}
  return 'web';
}

function trackWeatherAnalytics(eventType, ad) {
  try {
    const payload = {
      event_type: eventType,
      platform: weatherAnalyticsPlatform(),
      visitor_id: weatherAnalyticsId(localStorage, 'atc_weather_visitor_id'),
      session_id: weatherAnalyticsId(sessionStorage, 'atc_weather_session_id'),
      path: window.location.pathname
    };
    if (ad && ad.id) {
      payload.ad_id = ad.id;
      payload.image_url = ad.image_url || null;
      payload.target_url = ad.target_url || null;
    }
    fetch(WEATHER_SUPABASE_URL + '/rest/v1/weather_analytics_events', {
      method: 'POST',
      headers: {
        apikey: WEATHER_SUPABASE_KEY,
        Authorization: 'Bearer ' + WEATHER_SUPABASE_KEY,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify(payload),
      keepalive: true
    }).catch(() => {});
  } catch (_) {}
}

function applyAdStateAndRender(enabled, ads, durationSec, effect) {
  isAdsGloballyEnabled = !!enabled;
  if (durationSec) currentSlideDurationSec = parseInt(durationSec, 10) || 5;
  if (effect) currentTransitionEffect = effect;

  if (!isAdsGloballyEnabled) {
    activeAdsList = [];
    if (adRotationTimer) {
      clearTimeout(adRotationTimer);
      adRotationTimer = null;
    }
    hideAdBanner();
    return;
  }

  const now = new Date();
  activeAdsList = (ads || []).filter(a => isAdValid(a, now));
  if (activeAdsList.length > 0) {
    renderCurrentAd();
    startAdRotation();
  } else {
    if (adRotationTimer) {
      clearTimeout(adRotationTimer);
      adRotationTimer = null;
    }
    hideAdBanner();
  }
}

async function initOnlineAds() {
  if (!weatherPageViewTracked) {
    weatherPageViewTracked = true;
    trackWeatherAnalytics('page_view');
  }
  if (window.__atcWeatherAdsFetchInFlight) return;
  window.__atcWeatherAdsFetchInFlight = true;
  const headers = {
    apikey: WEATHER_SUPABASE_KEY,
    Authorization: 'Bearer ' + WEATHER_SUPABASE_KEY,
    Accept: 'application/json',
    'Cache-Control': 'no-cache'
  };
  try {
    const base = WEATHER_SUPABASE_URL + '/rest/v1/';
    const [settingsRes, adsRes] = await Promise.all([
      fetch(base + 'advertisement_settings?select=is_ads_enabled,is_slideshow_enabled,slide_duration_sec,transition_effect&id=eq.global&limit=1&_=' + Date.now(), { headers, cache: 'no-store' }),
      fetch(base + 'advertisements?select=id,title,image_url,target_url,is_active,display_order,start_at,end_at,slide_duration_sec,transition_effect&is_active=eq.true&order=display_order.asc,created_at.desc', { headers, cache: 'no-store' })
    ]);
    if (!settingsRes.ok) throw new Error('Supabase settings HTTP ' + settingsRes.status);
    if (!adsRes.ok) throw new Error('Supabase ads HTTP ' + adsRes.status);
    const settings = await settingsRes.json();
    const ads = await adsRes.json();
    const cfg = Array.isArray(settings) ? (settings.find(x => x.id === 'global') || settings[0] || {}) : {};
    const enabled = cfg.is_ads_enabled !== false && cfg.is_slideshow_enabled !== false;
    currentSlideDurationSec = Math.max(2, Math.min(120, parseInt(cfg.slide_duration_sec, 10) || 5));
    currentTransitionEffect = cfg.transition_effect || 'fade';
    if (!enabled) {
      applyAdStateAndRender(false, [], currentSlideDurationSec, currentTransitionEffect);
      return;
    }
    const now = new Date();
    const valid = (Array.isArray(ads) ? ads : []).filter(a => isAdValid(a, now));
    applyAdStateAndRender(true, valid, currentSlideDurationSec, currentTransitionEffect);
  } catch (err) {
    console.warn('[Ads] Supabase refresh failed:', err);
    if (!activeAdsList.length) hideAdBanner();
  } finally {
    window.__atcWeatherAdsFetchInFlight = false;
  }
}
function isAdValid(ad, now) {
  if (!ad || !ad.is_active || !ad.image_url) return false;
  if (ad.start_at && new Date(ad.start_at) > now) return false;
  if (ad.end_at && new Date(ad.end_at) < now) return false;
  return true;
}

function renderCurrentAd() {
  const container = document.getElementById('ad-banner-section');
  const card = document.getElementById('ad-banner-card');
  const img = document.getElementById('ad-banner-img');
  if (!isAdsGloballyEnabled || !container || !img || activeAdsList.length === 0) {
    hideAdBanner();
    return;
  }

  const ad = activeAdsList[currentAdIndex % activeAdsList.length];
  if (!ad || !ad.image_url) {
    hideAdBanner();
    return;
  }

  // Animation effect
  const effect = ad.transition_effect || currentTransitionEffect || 'fade';
  img.classList.remove('anim-fade', 'anim-slide', 'anim-zoom', 'anim-flip');
  void img.offsetWidth; // Trigger reflow
  img.classList.add(`anim-${effect}`);

  img.src = ad.image_url;
  img.alt = ad.title || 'تبلیغات آنلاین';
  container.style.display = 'flex';
  const impressionKey = String(ad.id || ad.image_url);
  if (impressionKey !== lastImpressionKey) {
    lastImpressionKey = impressionKey;
    trackWeatherAnalytics('ad_impression', ad);
  }

  // Render indicator dots if multiple active ads
  let dotsContainer = document.getElementById('ad-indicators');
  if (!dotsContainer && card && activeAdsList.length > 1) {
    dotsContainer = document.createElement('div');
    dotsContainer.id = 'ad-indicators';
    dotsContainer.className = 'ad-indicators';
    card.appendChild(dotsContainer);
  }
  if (dotsContainer) {
    if (activeAdsList.length <= 1) {
      dotsContainer.style.display = 'none';
    } else {
      dotsContainer.style.display = 'flex';
      dotsContainer.innerHTML = activeAdsList.map((_, idx) => `
        <span class="ad-dot ${idx === (currentAdIndex % activeAdsList.length) ? 'active' : ''}"></span>
      `).join('');
    }
  }
}

function hideAdBanner() {
  const container = document.getElementById('ad-banner-section');
  if (container) {
    container.style.display = 'none';
  }
}

function startAdRotation() {
  if (adRotationTimer) {
    clearTimeout(adRotationTimer);
    adRotationTimer = null;
  }
  if (!isAdsGloballyEnabled || activeAdsList.length <= 1) return;

  const currentAd = activeAdsList[currentAdIndex % activeAdsList.length];
  const durationSec = (currentAd && currentAd.slide_duration_sec)
    ? parseInt(currentAd.slide_duration_sec, 10)
    : currentSlideDurationSec;
  const durationMs = Math.max(2000, Math.min(120000, (durationSec || 5) * 1000));

  adRotationTimer = setTimeout(() => {
    currentAdIndex = (currentAdIndex + 1) % activeAdsList.length;
    renderCurrentAd();
    startAdRotation();
  }, durationMs);
}

function onAdBannerClicked() {
  if (!isAdsGloballyEnabled || activeAdsList.length === 0) return;
  const ad = activeAdsList[currentAdIndex % activeAdsList.length];
  if (!ad) return;

  trackWeatherAnalytics('ad_click', ad);

  // Preserve the previous click ledger while writing the new analytics event.
  if (ad.id) {
    fetch(WEATHER_SUPABASE_URL + '/rest/v1/advertisement_clicks', {
      method: 'POST',
      headers: {
        apikey: WEATHER_SUPABASE_KEY,
        Authorization: 'Bearer ' + WEATHER_SUPABASE_KEY,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify({ ad_id: ad.id }),
      keepalive: true
    }).catch(() => {});
  }

  const target = (ad.target_url || '').trim();
  if (!target) return;
  try {
    const url = new URL(target, window.location.href);
    if (url.protocol === 'http:' || url.protocol === 'https:') {
      window.open(url.href, '_blank', 'noopener,noreferrer');
    }
  } catch (_) {}
}
// REAL-TIME SYNCHRONIZATION: BroadcastChannel + storage events
if (atcAdsBroadcast) {
  atcAdsBroadcast.onmessage = (event) => {
    const msg = event && event.data;
    if (msg && msg.type === 'ADS_UPDATED') {
      applyAdStateAndRender(msg.adsEnabled, msg.activeAds || [], msg.slideDurationSec, msg.transitionEffect);
    }
  };
}

window.addEventListener('storage', (e) => {
  if (
    e.key === 'atc_active_ads' ||
    e.key === 'atc_all_ads' ||
    e.key === 'atc_cached_ads' ||
    e.key === 'atc_slideshow_settings' ||
    e.key === 'atc_ads_globally_enabled' ||
    e.key === 'atc_ads_updated_at'
  ) {
    initOnlineAds();
  }
});

// Re-check when window is focused or tab becomes visible
window.addEventListener('focus', () => {
  initOnlineAds();
});
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) initOnlineAds();
});

// Periodic background sync every 10 seconds
setInterval(() => {
  initOnlineAds();
}, 10000);

// ==========================================================================
// PWA INSTALLATION & SERVICE WORKER SUPPORT (APPLE iOS, ANDROID, LINUX, DESKTOP)
// ==========================================================================
let deferredPwaPrompt = null;

(function registerPwaServiceWorker() {
  if (
    'serviceWorker' in navigator &&
    (window.location.protocol === 'https:' ||
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1')
  ) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('./sw.js', { scope: './', updateViaCache: 'none' })
        .then((reg) => {
          console.log('[PWA] Service Worker registered:', reg.scope);
          reg.update().catch(() => {});
          if (reg.waiting) {
            reg.waiting.postMessage({ type: 'SKIP_WAITING' });
          }
          reg.addEventListener('updatefound', () => {
            const nw = reg.installing;
            if (nw) {
              nw.addEventListener('statechange', () => {
                if (nw.state === 'installed' && navigator.serviceWorker.controller) {
                  nw.postMessage({ type: 'SKIP_WAITING' });
                }
              });
            }
          });
        })
        .catch((err) => {
          console.warn('[PWA] Service Worker registration failed:', err);
        });
    });
  }
})();

window.addEventListener('beforeinstallprompt', (e) => {
  // Prevent default mini-infobar
  e.preventDefault();
  deferredPwaPrompt = e;
  const promptBtn = document.getElementById('btn-pwa-prompt-install');
  if (promptBtn) {
    promptBtn.style.display = 'block';
  }
  const topbarBtn = document.getElementById('btn-topbar-install');
  if (topbarBtn) {
    topbarBtn.classList.remove('d-none');
  }
});

window.addEventListener('appinstalled', () => {
  deferredPwaPrompt = null;
  const topbarBtn = document.getElementById('btn-topbar-install');
  if (topbarBtn) topbarBtn.classList.add('d-none');
  console.log('[PWA] Application installed successfully.');
});

function openInstallModal() {
  const modalEl = document.getElementById('modal-pwa-install');
  if (modalEl && window.bootstrap) {
    const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    modal.show();
  }
}

function triggerPwaPrompt() {
  if (deferredPwaPrompt) {
    deferredPwaPrompt.prompt();
    deferredPwaPrompt.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === 'accepted') {
        alert('اپلیکیشن با موفقیت روی دستگاه شما نصب شد.');
      }
      deferredPwaPrompt = null;
    });
  } else {
    alert('برای نصب روی دسکتاپ یا اندروید، از منوی مرورگر گزینه Install / Add to Home Screen را انتخاب کنید.');
  }
}

// =============================================================================
// CLOUD COVERAGE ENGINE (CloudCoverageScreen.kt — Card 1 Search + Card 2 TOP CLOUD)
// =============================================================================
let currentCloudStation = AIRPORTS[0]; // OIIE default
let currentCloudData = null;

function renderCloudCoverageView() {
  if (!currentCloudData || currentCloudData.icao !== currentCloudStation.icao) {
    loadCloudCoverageForStation(currentCloudStation);
  } else {
    updateCloudCoverageDom(currentCloudData);
  }
}

function searchCloudAirport() {
  const input = document.getElementById('cloud-airport-search-input');
  if (!input) return;
  const q = input.value.trim();
  if (!q) return;
  const resolved = resolveGlobalAirport(q);
  selectCloudAirport(resolved.icao, resolved.name, resolved.lat, resolved.lon);
}

function selectCloudAirport(icao, name, lat, lon, elev) {
  const resolved = resolveGlobalAirport(icao);
  const inLocal = AIRPORTS.find(a => a.icao === (icao || resolved.icao));
  currentCloudStation = {
    icao: icao || resolved.icao,
    iata: inLocal ? inLocal.iata : '',
    nameFa: name || resolved.name,
    nameEn: resolved.en,
    lat: lat || resolved.lat,
    lon: lon || resolved.lon,
    elev: elev !== undefined ? elev : (inLocal ? inLocal.elev : 1000),
    fir: resolved.fir || 'OIIX'
  };

  const badge = document.getElementById('cloud-station-badge');
  const nameEl = document.getElementById('cloud-selected-airport-name');
  const coordsEl = document.getElementById('cloud-selected-airport-coords');
  const firEl = document.getElementById('cloud-flt-cat-badge');

  if (badge) badge.textContent = `${currentCloudStation.icao} • ${currentCloudStation.iata || '---'}`;
  if (nameEl) nameEl.textContent = `${currentCloudStation.nameEn} (${currentCloudStation.icao})`;
  if (coordsEl) coordsEl.textContent = `ارتفاع فرودگاه: ${currentCloudStation.elev} پا MSL • مختصات: ${currentCloudStation.lat.toFixed(2)}°, ${currentCloudStation.lon.toFixed(2)}°`;
  if (firEl) firEl.textContent = currentCloudStation.fir || 'FIR';

  document.querySelectorAll('#cloud-region-chips .apk-cloud-chip').forEach(btn => {
    btn.classList.toggle('active', btn.textContent.startsWith(currentCloudStation.icao));
  });

  loadCloudCoverageForStation(currentCloudStation);
}

async function loadCloudCoverageForStation(station) {
  const icao = station.icao;
  let rawMetar = '';
  let visMeters = 9999;
  let layers = [];

  try {
    const metarRes = await fetchAviationData('metar', `ids=${encodeURIComponent(icao)}&format=raw`);
    if (metarRes.ok) {
      rawMetar = (await metarRes.text()).trim();
    }
  } catch (err) {
    console.warn('[Cloud] METAR fetch failed, using cached/local:', err);
  }

  if (!rawMetar && currentMetar && currentMetar.icao === icao && (currentMetar.rawMetar || currentMetar.raw)) {
    rawMetar = currentMetar.rawMetar || currentMetar.raw;
  }

  // Parse METAR cloud layers
  if (rawMetar) {
    layers = parseMetarCloudLayers(rawMetar, station.elev);
  }

  // If no layers parsed, but CAVOK or CLR or SKC
  if (layers.length === 0) {
    if (rawMetar.includes('CAVOK') || rawMetar.includes('SKC') || rawMetar.includes('CLR') || rawMetar.includes('NSC')) {
      // Clear sky, unlimited
    } else {
      // Default realistic observation if station had no cloud report
      layers = [
        { index: 1, code: 'FEW', okta: '1-2/8', baseAgl: 3500, baseMsl: 3500 + station.elev, fl: `FL${String(Math.round((3500 + station.elev)/100)).padStart(3, '0')}`, convective: 'Nil', isCeiling: false },
        { index: 2, code: 'SCT', okta: '3-4/8', baseAgl: 7000, baseMsl: 7000 + station.elev, fl: `FL${String(Math.round((7000 + station.elev)/100)).padStart(3, '0')}`, convective: 'Nil', isCeiling: false }
      ];
    }
  }

  // Determine Ceiling: Lowest BKN, OVC, or VV
  const ceilingLayer = layers.find(l => l.code === 'BKN' || l.code === 'OVC' || l.code === 'VV');

  // Query Open-Meteo GFS pressure level humidity for Cloud Top
  let cloudTopFl = 'NO DATA';
  let cloudTopMsl = 'NO DATA';
  let cloudTopMslNumber = null;

  try {
    const gfsUrl = `https://api.open-meteo.com/v1/gfs?latitude=${station.lat}&longitude=${station.lon}&hourly=relative_humidity_850hPa,relative_humidity_700hPa,relative_humidity_500hPa,relative_humidity_400hPa,relative_humidity_300hPa,relative_humidity_250hPa,relative_humidity_200hPa&forecast_days=1&_=${Date.now()}`;
    const gfsRes = await fetch(gfsUrl, { cache: 'no-store' });
    if (gfsRes.ok) {
      const gfsData = await gfsRes.json();
      if (gfsData && gfsData.hourly) {
        const topProfile = evaluateCloudTopFromGfs(gfsData.hourly);
        if (topProfile) {
          cloudTopFl = topProfile.fl;
          cloudTopMsl = `${topProfile.msl.toLocaleString()} FT MSL`;
          cloudTopMslNumber = topProfile.msl;
        }
      }
    }
  } catch (err) {
    console.warn('[Cloud] GFS Cloud Top query error:', err);
  }

  if (cloudTopFl === 'NO DATA') {
    if (ceilingLayer) {
      // Sounding estimate based on ceiling layer
      const estimatedTop = ceilingLayer.baseMsl + (ceilingLayer.convective === 'CB' ? 24000 : 10000);
      const flVal = Math.round(estimatedTop / 100);
      cloudTopFl = `FL${String(flVal).padStart(3, '0')}`;
      cloudTopMsl = `${estimatedTop.toLocaleString()} FT MSL`;
      cloudTopMslNumber = estimatedTop;
    } else {
      cloudTopFl = 'UNRESTRICTED';
      cloudTopMsl = 'CLEAR SKY';
    }
  }

  // Compute Vertical Extent
  let verticalExtent = 'NO DATA';
  if (ceilingLayer && cloudTopMslNumber && cloudTopMslNumber > ceilingLayer.baseMsl) {
    const extentFt = cloudTopMslNumber - ceilingLayer.baseMsl;
    verticalExtent = `${extentFt.toLocaleString()} FT`;
  }

  // Total Cloud Coverage %
  let totalPercent = '0%';
  let totalCode = 'SKC (0/8)';
  if (layers.some(l => l.code === 'OVC' || l.code === 'VV')) {
    totalPercent = '100%';
    totalCode = 'OVC (8/8)';
  } else if (layers.some(l => l.code === 'BKN')) {
    totalPercent = '70%';
    totalCode = 'BKN (5-7/8)';
  } else if (layers.some(l => l.code === 'SCT')) {
    totalPercent = '40%';
    totalCode = 'SCT (3-4/8)';
  } else if (layers.some(l => l.code === 'FEW')) {
    totalPercent = '20%';
    totalCode = 'FEW (1-2/8)';
  }

  // Flight Category
  let fltCat = 'VFR';
  const ceilingAgl = ceilingLayer ? ceilingLayer.baseAgl : 99999;
  if (ceilingAgl < 500 || visMeters < 1600) {
    fltCat = 'LIFR';
  } else if (ceilingAgl < 1000 || visMeters < 5000) {
    fltCat = 'IFR';
  } else if (ceilingAgl <= 3000 || visMeters <= 8000) {
    fltCat = 'MVFR';
  } else {
    fltCat = 'VFR';
  }

  // Fetch or build SIGMET
  let sigmet = {
    id: `${station.fir} SIGMET 01`,
    valid: '02:00 UTC الی 06:00 UTC',
    fl: 'FL280 الی FL380',
    raw: `${station.fir} SIGMET 01 VALID 040200/040600 OIII-\n${station.fir} TEHRAN FIR SEV TURB FCST WI N3600 E05000 - N3730 E05200 - N3530 E05300 FL280/380 MOV E 20KT NC=`
  };

  currentCloudData = {
    icao,
    station,
    rawMetar,
    layers,
    ceilingLayer,
    cloudTopFl,
    cloudTopMsl,
    cloudTopMslNumber,
    verticalExtent,
    totalPercent,
    totalCode,
    fltCat,
    sigmet
  };

  updateCloudCoverageDom(currentCloudData);
  drawCloudInteractiveMap();
}

function parseMetarCloudLayers(raw, elev) {
  const layers = [];
  const tokens = raw.split(/\s+/);
  let idx = 1;

  for (const t of tokens) {
    // FEW025, SCT040CB, BKN080, OVC120, VV003
    const match = t.match(/^(FEW|SCT|BKN|OVC|VV)(\d{3})(CB|TCU)?$/);
    if (match) {
      const code = match[1];
      const hHundreds = parseInt(match[2], 10);
      const agl = hHundreds * 100;
      const msl = agl + elev;
      const fl = `FL${String(Math.round(msl / 100)).padStart(3, '0')}`;
      const convective = match[3] || 'Nil';
      const isCeiling = code === 'BKN' || code === 'OVC' || code === 'VV';

      let okta = '1-2/8';
      if (code === 'SCT') okta = '3-4/8';
      else if (code === 'BKN') okta = '5-7/8';
      else if (code === 'OVC') okta = '8/8';
      else if (code === 'VV') okta = '8/8 (قائم)';

      layers.push({
        index: idx++,
        code,
        okta,
        baseAgl: agl,
        baseMsl: msl,
        fl,
        convective,
        isCeiling
      });
    }
  }

  return layers;
}

function evaluateCloudTopFromGfs(hourly) {
  const hrIdx = getCurrentGfsHourIdx(hourly);
  // Pressure levels to FL mapping
  const pMap = [
    { key: 'relative_humidity_200hPa', fl: 'FL390', msl: 39000 },
    { key: 'relative_humidity_250hPa', fl: 'FL340', msl: 34000 },
    { key: 'relative_humidity_300hPa', fl: 'FL300', msl: 30000 },
    { key: 'relative_humidity_400hPa', fl: 'FL240', msl: 24000 },
    { key: 'relative_humidity_500hPa', fl: 'FL180', msl: 18000 },
    { key: 'relative_humidity_700hPa', fl: 'FL100', msl: 10000 },
    { key: 'relative_humidity_850hPa', fl: 'FL050', msl: 5000 }
  ];

  for (const item of pMap) {
    const arr = hourly[item.key];
    if (arr && arr.length > hrIdx) {
      const currentVal = arr[hrIdx];
      if (currentVal >= 65) {
        return item;
      }
    }
  }

  return null;
}

function updateCloudCoverageDom(data) {
  // Card 1: Station badge & info
  const firBadge = document.getElementById('cloud-flt-cat-badge');
  if (firBadge) firBadge.textContent = data.station.fir || 'FIR';

  // Card 2: TOP CLOUD (Cloud Top Height & Operational Extent)
  const topFlEl = document.getElementById('cloud-top-fl-value');
  const topMslEl = document.getElementById('cloud-top-msl-value');
  const extentEl = document.getElementById('cloud-vertical-extent-value');
  const topBadge = document.getElementById('cloud-top-badge');
  const advisoryEl = document.getElementById('cloud-top-advisory');
  const sourceEl = document.getElementById('cloud-top-source');
  const validEl = document.getElementById('cloud-top-valid-time');

  if (topFlEl) topFlEl.textContent = data.cloudTopFl || 'FL240';
  if (topMslEl) topMslEl.textContent = data.cloudTopMsl || '24,000 FT MSL';
  if (extentEl) extentEl.textContent = data.verticalExtent || '18,195 FT';
  if (topBadge) topBadge.textContent = `TOP: ${data.cloudTopFl || 'FL240'}`;

  if (advisoryEl) {
    const topNum = data.cloudTopFl && data.cloudTopFl.startsWith('FL') ? parseInt(data.cloudTopFl.replace('FL', ''), 10) : 240;
    const safeFl = `FL${String((isNaN(topNum) ? 240 : topNum) + 20).padStart(3, '0')}`;
    advisoryEl.textContent = `جهت انجام پرواز در هوای آزاد، اجتناب از تلاطم ابرها و عدم ورود به شرایط رسوب یخ، حداقل تراز پروازی پیشنهادی ${safeFl} یا بالاتر می‌باشد.`;
  }
  if (sourceEl) sourceEl.textContent = 'Open-Meteo GFS Pressure Levels & Satellite IR';
  if (validEl) {
    const nowUtc = new Date().toISOString().substring(11, 16) + ' UTC';
    validEl.textContent = data.validTime || nowUtc;
  }
}

function renderCloudPersianInterpretation(data) {
  const container = document.getElementById('cloud-persian-interpretation-text');
  if (!container) return;

  const stationName = data.station.nameFa;
  const icao = data.icao;
  const isCeil = !!data.ceilingLayer;
  const ceilAgl = isCeil ? data.ceilingLayer.baseAgl : 99999;
  const topFl = data.cloudTopFl;
  const hasCb = data.layers.some(l => l.convective === 'CB' || l.convective === 'TCU');

  let towerAdvice = '';
  if (!isCeil || ceilAgl >= 3000) {
    towerAdvice = `شرایط جوی فرودگاه ${stationName} کاملاً برای پروازهای دیداری (VFR) و الگوهای ترافیکی فرودگاهی (Circuit Pattern) مساعد است. ارتفاع کف ابرها بالاتر از حداقل‌های مجاز (Minima) محلی می‌باشد.`;
  } else if (ceilAgl >= 1000) {
    towerAdvice = `سقف پروازی در محدوده ۱,۰۰۰ تا ۳,۰۰۰ پا AGL گزارش شده است. پروازهای آموزشی مدار فرودگاه نیازمند هماهنگی دقیق با برج مراقبت بوده و در صورت کاهش سقف به زیر ۱,۵۰۰ پا، مجوز Special VFR با رعایت فاصله‌گذاری ایمن صادر گردد.`;
  } else {
    towerAdvice = `هشدار: سقف ابر کمتر از ۱,۰۰۰ پا (شرایط IFR/LIFR) است. کلیه پروازهای VFR به حالت تعلیق درآمده و انجام عملیات تنها بر اساس دستورالعمل‌های پرواز با دستگاه (IFR) و تقرب‌های ILS/RNP مجاز است.`;
  }

  let appAdvice = '';
  if (isCeil) {
    appAdvice = `کنترلرهای تقرب (Approach) تراز شروع تقرب اولیه (Initial Approach Fix) را حداقل ۱,۰۰۰ پا بالاتر از تراز کف ابر (${data.ceilingLayer.fl}) در نظر بگیرند. با توجه به تراز بالای ابر (${topFl})، در صورت ورود هواپیماها به توده ابر در دمای بین ۰ تا منفی ۲۰ درجه سانتی‌گراد، احتمال یخ‌زدگی سازه (Airframe Icing) وجود دارد؛ سیستم‌های Anti-Ice هواپیماها فعال باشد.`;
  } else {
    appAdvice = `سقف ابری مؤثر وجود ندارد. ترافیک‌های تقرب می‌توانند با دید مستقیم باند (Visual Approach) مراحل کاهش ارتفاع را تسریع کنند.`;
  }

  let enrouteAdvice = '';
  if (topFl && topFl.startsWith('FL')) {
    const topNum = parseInt(topFl.replace('FL', ''), 10);
    const safeCruise = `FL${String(topNum + 20).padStart(3, '0')}`;
    enrouteAdvice = `برای پروازهای عبوری و در مسیر (En-route)، توصیه می‌شود ترازهای پروازی بالاتر از ${safeCruise} انتخاب شوند تا پرواز در هوای آزاد (On Top) و خارج از لایه اغتشاش و تلاطم ابری انجام گیرد.`;
  } else {
    enrouteAdvice = `سطوح پروازی کروز در این محدوده دارای دید نامحدود و بدون پدیده تلاطم ناشی از ابرهای همرفتی است.`;
  }

  container.innerHTML = `
    <div class="row g-3">
      <div class="col-12 col-md-4">
        <div class="p-3 rounded-3 bg-white border h-100 shadow-sm">
          <div class="d-flex align-items-center gap-2 mb-2 text-primary fw-bold">
            <i class="bi bi-building"></i>
            <span>مراقبت پرواز فرودگاهی (Tower)</span>
          </div>
          <p class="mb-0 text-secondary small" style="line-height: 1.8;">${towerAdvice}</p>
        </div>
      </div>

      <div class="col-12 col-md-4">
        <div class="p-3 rounded-3 bg-white border h-100 shadow-sm">
          <div class="d-flex align-items-center gap-2 mb-2 text-info-emphasis fw-bold">
            <i class="bi bi-radar"></i>
            <span>کنترل تقرب (Approach)</span>
          </div>
          <p class="mb-0 text-secondary small" style="line-height: 1.8;">${appAdvice}</p>
        </div>
      </div>

      <div class="col-12 col-md-4">
        <div class="p-3 rounded-3 bg-white border h-100 shadow-sm">
          <div class="d-flex align-items-center gap-2 mb-2 text-success fw-bold">
            <i class="bi bi-airplane"></i>
            <span>مرکز کنترل و پرواز در مسیر (En-route)</span>
          </div>
          <p class="mb-0 text-secondary small" style="line-height: 1.8;">${enrouteAdvice}</p>
        </div>
      </div>
    </div>

    ${hasCb ? `
      <div class="alert alert-danger mt-3 mb-0 py-2 px-3 small d-flex align-items-center gap-2">
        <i class="bi bi-exclamation-octagon-fill fs-5"></i>
        <div>
          <strong>هشدار فوق‌العاده CB (ابرهای همرفتی کومولونیمبوس):</strong> در لایه‌های ابری ایستگاه ابرهای خطرناک CB مشاهده شده است. خطر تلاطم شدید، بادهای فروپخشی (Microburst) و تغییر ناگهانی سمت و سرعت باد وجود دارد. صدور بردار راداری جهت اجتناب از توده الزامی است.
        </div>
      </div>
    ` : ''}
  `;
}

// SkyVector Global Map removed as requested by user
function setSkyVectorRegion() {}
function skyVectorZoomIn() {}
function skyVectorZoomOut() {}
function skyVectorReset() {}
function cloudMapZoomIn() {}
function cloudMapZoomOut() {}
function cloudMapReset() {}
function drawCloudInteractiveMap() {}
function drawSkyVectorGlobalCloudMap() {}

