/* RYS Esports Club — official website script
   - EN / BN localisation with persistence
   - Light / Dark theme with persistence (follows system by default)
   - Public API integration with graceful fallbacks (no invented endpoints)
   - Client-side page router (hash based) so the site works on GitHub Pages
*/
(() => {
  'use strict';

  const API = 'https://rys-esports-api.onrender.com';

  /* ------------------------------------------------------------------ i18n */
  const T = {
    en: {
      brand: 'RYS ESPORTS CLUB', org: 'Royal Youth Society',
      nav_home: 'Home', nav_about: 'About', nav_tournaments: 'Tournaments', nav_efootball: 'eFootball', nav_golden: 'Golden Rule', nav_results: 'Results',
      nav_leaderboard: 'Leaderboard', nav_download: 'Download', nav_contact: 'Contact',
      hero_eyebrow: 'Official RYS Esports Club', hero_title: 'Compete. Conquer.', hero_title_em: 'Champion.',
      hero_h1: 'RYS Esports Club', hero_h1_em: '— Free Fire & eFootball Tournaments',
      hero_lead: 'Free Fire and eFootball tournaments with real cash prizes, admin-verified results and a fair-play community run by Royal Youth Society.',
      btn_download: 'Download App', btn_explore: 'Explore Tournaments', btn_view_all: 'View all',
      stat_tournaments: 'Tournaments run', stat_players: 'Registered players', stat_prize: 'Prize pool', stat_categories: 'Game categories',
      sec_featured: 'Featured tournaments', sec_featured_sub: 'Registration open and upcoming matches',
      sec_categories: 'Game categories', sec_categories_sub: 'Every RYS tournament type',
      sec_about: 'About RYS', about_p1: 'RYS Esports Club is the competitive gaming wing of Royal Youth Society (RYS), organising Free Fire and eFootball tournaments for players across Bangladesh.',
      about_p2: 'We run every match with clear rules, verified results and secure wallet payments so players can focus on the game.',
      about_mission: 'Mission', about_mission_body: 'Give every player a fair, well-run stage to compete and win — from free community matches to paid championships.',
      about_vision: 'Vision', about_vision_body: 'Build the most trusted esports club community in Bangladesh, with transparent results and rewards for skill.',
      about_community: 'Community', about_community_body: 'A growing community of Free Fire and eFootball players, organised by Royal Youth Society.',
      sec_tournaments: 'Tournaments', sec_tournaments_sub: 'Browse by status and category — Free Fire, eFootball and Golden Rule',
      filter_all: 'All', filter_open: 'Open', filter_upcoming: 'Upcoming', filter_ongoing: 'Ongoing', filter_completed: 'Completed',
      filter_efootball: 'eFootball', filter_golden: 'Golden Rule', filter_freefire: 'Free Fire',
      sec_results: 'Results', sec_results_sub: 'Published match results and winners',
      sec_leaderboard: 'Leaderboard', sec_leaderboard_sub: 'Top players by winnings and kills',
      period_alltime: 'All time', period_monthly: 'Monthly', period_weekly: 'Weekly', period_daily: 'Daily',
      col_rank: '#', col_player: 'Player', col_matches: 'Matches', col_wins: 'Wins', col_kills: 'Kills', col_earnings: 'Winnings',
      col_place: 'Place', col_tournament: 'Tournament', col_prize: 'Prize',
      sec_download: 'Download the app', download_sub: 'Android APK — official build signed by RYS Esports Club',
      download_btn: 'Download APK', version: 'Version', size: 'Size', sha: 'SHA-256',
      download_note: 'The app is distributed as an Android APK. Android will ask you to allow installation from this source the first time.',
      steps_title: 'How to install', step1: 'Download the APK file.', step2: 'Open the downloaded file.', step3: 'Allow "Install unknown apps" for your browser when asked.', step4: 'Install and sign in with your RYS account.',
      download_soon: 'The next stable version is being prepared. The previous release is available on GitHub Releases.',
      sec_contact: 'Contact', contact_sub: 'Reach the RYS Esports Club team',
      contact_email: 'Support email', contact_hours: 'Support hours', contact_web: 'Website',
      footer_about: 'RYS Esports Club — the competitive gaming community of Royal Youth Society.',
      footer_explore: 'Explore', footer_info: 'Information', footer_follow: 'Community',
      footer_privacy: 'Privacy', footer_terms: 'Terms', footer_rights: 'All rights reserved.',
      loading: 'Loading…', empty_tournaments: 'No tournaments to show right now. Check back soon.',
      empty_results: 'No published results yet.', empty_leaderboard: 'No leaderboard data yet.',
      api_offline: 'Live data is temporarily unavailable — showing the last known view. Please try again in a moment.',
      entry_free: 'FREE', entry: 'Entry', prize: 'Prize', slots: 'Slots', starts: 'Starts', category: 'Category',
      status_open: 'Registration open', status_upcoming: 'Upcoming', status_ongoing: 'Ongoing', status_completed: 'Completed',
      status_full: 'Full', status_closed: 'Registration closed', status_cancelled: 'Cancelled',
      btn_details: 'Details', back: '← Back',
      no_description: 'No description provided.',
      rules: 'Rules', format: 'Format', platform: 'Platform', match_type: 'Match type', schedule: 'Schedule',
      efootball_title: 'eFootball Tournaments', efootball_sub: '1v1 and knockout eFootball competitions — no Free Fire UID needed.',
      golden_title: 'Golden Rule Tournaments', golden_sub: 'Organizer-defined Golden Rule events with custom rules.',
      about_title: 'About RYS Esports Club',
      page_results_title: 'Results', page_leaderboard_title: 'Leaderboard', page_tournaments_title: 'Tournaments',
      page_download_title: 'Download RYS Esports Club', page_contact_title: 'Contact RYS Esports Club',
      loading_error: 'Could not load this section. Please retry.',
      theme_toggle: 'Toggle dark mode', lang_toggle: 'Switch language', menu: 'Menu',
    },
    bn: {
      brand: 'RYS ইস্পোর্টস ক্লাব', org: 'রয়েল ইয়ুথ সোসাইটি',
      nav_home: 'হোম', nav_about: 'পরিচিতি', nav_tournaments: 'টুর্নামেন্ট', nav_efootball: 'ইফুটবল', nav_golden: 'গোল্ডেন রুল', nav_results: 'ফলাফল',
      nav_leaderboard: 'লিডারবোর্ড', nav_download: 'ডাউনলোড', nav_contact: 'যোগাযোগ',
      hero_eyebrow: 'অফিসিয়াল RYS ইস্পোর্টস ক্লাব', hero_title: 'খেলো. জয় করো.', hero_title_em: 'চ্যাম্পিয়ন হও.',
      hero_h1: 'RYS Esports Club', hero_h1_em: '— ফ্রি ফায়ার ও ইফুটবল টুর্নামেন্ট',
      hero_lead: 'রয়েল ইয়ুথ সোসাইটির আয়োজনে ফ্রি ফায়ার ও ইফুটবল টুর্নামেন্ট — আসল পুরস্কার, অ্যাডমিন-যাচাই করা ফলাফল এবং ফেয়ার-প্লে কমিউনিটি।',
      btn_download: 'অ্যাপ ডাউনলোড', btn_explore: 'টুর্নামেন্ট দেখুন', btn_view_all: 'সব দেখুন',
      stat_tournaments: 'টুর্নামেন্ট', stat_players: 'নিবন্ধিত প্লেয়ার', stat_prize: 'প্রাইজ পুল', stat_categories: 'গেম ক্যাটাগরি',
      sec_featured: 'ফিচার্ড টুর্নামেন্ট', sec_featured_sub: 'রেজিস্ট্রেশন চলছে ও আসন্ন ম্যাচ',
      sec_categories: 'গেম ক্যাটাগরি', sec_categories_sub: 'সব ধরনের RYS টুর্নামেন্ট',
      sec_about: 'RYS সম্পর্কে', about_p1: 'RYS ইস্পোর্টস ক্লাব হলো রয়েল ইয়ুথ সোসাইটির (RYS) কম্পিটিটিভ গেমিং শাখা, যা বাংলাদেশের খেলোয়াড়দের জন্য ফ্রি ফায়ার ও ইফুটবল টুর্নামেন্ট আয়োজন করে।',
      about_p2: 'প্রতিটি ম্যাচ পরিষ্কার নিয়ম, যাচাই করা ফলাফল ও নিরাপদ ওয়ালেট পেমেন্টে পরিচালিত হয়, যাতে খেলোয়াড়রা শুধু খেলায় মনোযোগ দিতে পারে।',
      about_mission: 'লক্ষ্য', about_mission_body: 'প্রতিটি খেলোয়াড়কে ন্যায্য ও সুপরিচালিত মঞ্চ দেওয়া — ফ্রি কমিউনিটি ম্যাচ থেকে পেইড চ্যাম্পিয়নশিপ পর্যন্ত।',
      about_vision: 'ভিশন', about_vision_body: 'স্বচ্ছ ফলাফল ও দক্ষতার পুরস্কারে বাংলাদেশের সবচেয়ে বিশ্বস্ত ইস্পোর্টস ক্লাব কমিউনিটি গড়া।',
      about_community: 'কমিউনিটি', about_community_body: 'রয়েল ইয়ুথ সোসাইটির আয়োজনে ফ্রি ফায়ার ও ইফুটবল খেলোয়াড়দের বর্ধনশীল কমিউনিটি।',
      sec_tournaments: 'টুর্নামেন্ট', sec_tournaments_sub: 'স্ট্যাটাস ও ক্যাটাগরি অনুযায়ী দেখুন — ফ্রি ফায়ার, ইফুটবল ও গোল্ডেন রুল',
      filter_all: 'সব', filter_open: 'ওপেন', filter_upcoming: 'আসন্ন', filter_ongoing: 'চলমান', filter_completed: 'সম্পন্ন',
      filter_efootball: 'ইফুটবল', filter_golden: 'গোল্ডেন রুল', filter_freefire: 'ফ্রি ফায়ার',
      sec_results: 'ফলাফল', sec_results_sub: 'প্রকাশিত ম্যাচের ফলাফল ও বিজয়ীরা',
      sec_leaderboard: 'লিডারবোর্ড', sec_leaderboard_sub: 'আয় ও কিল অনুযায়ী শীর্ষ খেলোয়াড়',
      period_alltime: 'সর্বকালীন', period_monthly: 'মাসিক', period_weekly: 'সাপ্তাহিক', period_daily: 'দৈনিক',
      col_rank: '#', col_player: 'খেলোয়াড়', col_matches: 'ম্যাচ', col_wins: 'জয়', col_kills: 'কিল', col_earnings: 'আয়',
      col_place: 'স্থান', col_tournament: 'টুর্নামেন্ট', col_prize: 'পুরস্কার',
      sec_download: 'অ্যাপ ডাউনলোড', download_sub: 'অ্যান্ড্রয়েড APK — RYS ইস্পোর্টস ক্লাব কর্তৃক স্বাক্ষরিত অফিসিয়াল বিল্ড',
      download_btn: 'APK ডাউনলোড', version: 'ভার্সন', size: 'সাইজ', sha: 'SHA-256',
      download_note: 'অ্যাপটি অ্যান্ড্রয়েড APK হিসেবে দেওয়া হয়। প্রথমবার অ্যান্ড্রয়েড এই সোর্স থেকে ইনস্টল করার অনুমতি চাইবে।',
      steps_title: 'কীভাবে ইনস্টল করবেন', step1: 'APK ফাইলটি ডাউনলোড করুন।', step2: 'ডাউনলোড করা ফাইলটি খুলুন।', step3: 'চাইলে "Install unknown apps" অনুমতি দিন।', step4: 'ইনস্টল করে আপনার RYS অ্যাকাউন্ট দিয়ে সাইন ইন করুন।',
      download_soon: 'পরবর্তী স্থিতিশীল ভ্যার্সন প্রস্তুত হচ্ছে। আগের রিলিজটি GitHub Releases-এ আছে।',
      sec_contact: 'যোগাযোগ', contact_sub: 'RYS ইস্পোর্টস ক্লাব টিমের সাথে যোগাযোগ করুন',
      contact_email: 'সাপোর্ট ইমেইল', contact_hours: 'সাপোর্ট সময়', contact_web: 'ওয়েবসাইট',
      footer_about: 'RYS ইস্পোর্টস ক্লাব — রয়েল ইয়ুথ সোসাইটির কম্পিটিটিভ গেমিং কমিউনিটি।',
      footer_explore: 'ঘুরে দেখুন', footer_info: 'তথ্য', footer_follow: 'কমিউনিটি',
      footer_privacy: 'প্রাইভেসি', footer_terms: 'শর্তাবলী', footer_rights: 'সর্বস্বত্ব সংরক্ষিত।',
      loading: 'লোড হচ্ছে…', empty_tournaments: 'এখন দেখানোর মতো কোনো টুর্নামেন্ট নেই। শীঘ্রই আবার দেখুন।',
      empty_results: 'এখনো কোনো ফলাফল প্রকাশিত হয়নি।', empty_leaderboard: 'এখনো লিডারবোর্ড ডেটা নেই।',
      api_offline: 'লাইভ ডেটা সাময়িকভাবে unavailable — সর্বশেষ জানা তথ্য দেখানো হচ্ছে। কিছুক্ষণ পর আবার চেষ্টা করুন।',
      entry_free: 'ফ্রি', entry: 'এন্ট্রি', prize: 'পুরস্কার', slots: 'স্লট', starts: 'শুরু', category: 'ক্যাটাগরি',
      status_open: 'রেজিস্ট্রেশন চলছে', status_upcoming: 'আসন্ন', status_ongoing: 'চলমান', status_completed: 'সম্পন্ন',
      status_full: 'পূর্ণ', status_closed: 'রেজিস্ট্রেশন বন্ধ', status_cancelled: 'বাতিল',
      btn_details: 'বিস্তারিত', back: '← ফিরে যান',
      no_description: 'কোনো বর্ণনা দেওয়া হয়নি।',
      rules: 'নিয়ম', format: 'ফরম্যাট', platform: 'প্ল্যাটফর্ম', match_type: 'ম্যাচের ধরন', schedule: 'সময়সূচি',
      efootball_title: 'ইফুটবল টুর্নামেন্ট', efootball_sub: '১v১ ও নকআউট ইফুটবল প্রতিযোগিতা — ফ্রি ফায়ার UID লাগে না।',
      golden_title: 'গোল্ডেন রুল টুর্নামেন্ট', golden_sub: 'আয়োজক-নির্ধারিত নিয়মে গোল্ডেন রুল ইভেন্ট।',
      about_title: 'RYS ইস্পোর্টস ক্লাব সম্পর্কে',
      page_results_title: 'ফলাফল', page_leaderboard_title: 'লিডারবোর্ড', page_tournaments_title: 'টুর্নামেন্ট',
      page_download_title: 'RYS ইস্পোর্টস ক্লাব ডাউনলোড', page_contact_title: 'যোগাযোগ',
      loading_error: 'এই অংশটি লোড করা যায়নি। আবার চেষ্টা করুন।',
      theme_toggle: 'ডার্ক মোড বদলান', lang_toggle: 'ভাষা বদলান', menu: 'মেনু',
    },
  };

  const state = {
    // Device language on first visit (bn → Bangla), then respect the saved choice.
    lang: localStorage.getItem('rys_lang') || ((navigator.language || '').toLowerCase().startsWith('bn') ? 'bn' : 'en'),
    theme: localStorage.getItem('rys_theme') || 'system',
    tournaments: [], settings: {}, leaderboard: [], categories: [], announcement: null, loaded: false, apiOk: true, offlineNotice: false,
  };

  const t = (k) => (T[state.lang] && T[state.lang][k]) || T.en[k] || k;

  /* ---------------------------------------------------------------- theme */
  function applyTheme() {
    const dark = state.theme === 'dark' || (state.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (state.theme === 'system') applyTheme(); });

  function cycleTheme() {
    state.theme = state.theme === 'system' ? 'dark' : state.theme === 'dark' ? 'light' : 'system';
    localStorage.setItem('rys_theme', state.theme);
    applyTheme();
    document.getElementById('themeBtn').textContent = state.theme === 'dark' ? '☀' : state.theme === 'light' ? '◐' : '◑';
  }

  /* ----------------------------------------------------------------- i18n */
  function applyLang() {
    document.documentElement.setAttribute('lang', state.lang === 'bn' ? 'bn' : 'en');
    document.body.classList.toggle('bn', state.lang === 'bn');
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    // Keep the language button label in sync after a toggle (not only at first load).
    const langBtn = document.getElementById('langBtn');
    if (langBtn) langBtn.textContent = state.lang === 'en' ? 'EN' : 'বাং';
  }

  function setLang(lang) {
    state.lang = lang;
    localStorage.setItem('rys_lang', lang);
    applyLang();
    render();
  }

  /* -------------------------------------------------------------- helpers */
  const money = (v) => '৳' + Number(v || 0).toLocaleString('en-US', { maximumFractionDigits: 0 });
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtDate = (iso) => { if (!iso) return '—'; const d = new Date(iso); return isNaN(d) ? '—' : d.toLocaleString(state.lang === 'bn' ? 'bn-BD' : 'en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }); };

  function statusLabel(s) {
    return ({ registration_open: t('status_open'), upcoming: t('status_upcoming'), ongoing: t('status_ongoing'), completed: t('status_completed'), full: t('status_full'), registration_closed: t('status_closed'), cancelled: t('status_cancelled') }[s]) || s;
  }
  function statusClass(s) {
    return ({ registration_open: 'green', upcoming: 'cyan', ongoing: 'cyan', completed: 'gold', full: 'amber', registration_closed: 'amber', cancelled: '' }[s]) || '';
  }

  /* ------------------------------------------------------------------ API */
  async function apiGet(path) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 25000);
    try {
      const res = await fetch(API + path, { signal: ctrl.signal, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();
      if (!json || json.success !== true) throw new Error('bad payload');
      return json.data;
    } finally { clearTimeout(timer); }
  }

  async function loadAll() {
    try {
      const [cats, page1, lb, settings] = await Promise.all([
        apiGet('/api/tournaments/categories').catch(() => []),
        apiGet('/api/tournaments?limit=50&sort=soon').catch(() => ({ items: [] })),
        apiGet('/api/leaderboard?period=alltime&limit=10').catch(() => ({ items: [] })),
        apiGet('/api/settings').catch(() => ({})),
      ]);
      state.categories = Array.isArray(cats) ? cats : [];
      state.tournaments = (page1 && page1.items) || [];
      state.leaderboard = (lb && lb.items) || [];
      state.settings = settings || {};
      state.apiOk = true;
    } catch (e) {
      state.apiOk = false;
      state.offlineNotice = true;
    }
    state.loaded = true;
    render();
  }

  /* --------------------------------------------------------------- render */
  const routes = ['home', 'about', 'tournaments', 'efootball', 'golden-rule', 'results', 'leaderboard', 'download', 'contact'];

  function currentRoute() {
    const h = (location.hash || '#home').replace(/^#\/?/, '');
    return routes.includes(h) ? h : 'home';
  }

  const tournamentCard = (x) => `
    <article class="card tournament-card">
      <div class="top-line"></div>
      <div class="row"><h3>${esc(x.title)}</h3><span class="badge ${statusClass(x.status)}">${esc(statusLabel(x.status))}</span></div>
      <div class="meta">
        <span class="badge gold">${esc(x.categoryName || x.modeLabel || '')}</span>
        <span>${esc(x.modeLabel || '')}</span>
        <span>• ${esc(x.map || '')}</span>
      </div>
      <div class="row">
        <div><div class="prize">${money(x.prizePool)}</div><div class="muted" style="font-size:12px">${esc(t('prize'))}</div></div>
        <div class="entry ${x.isFree ? 'free' : ''}">${x.isFree ? t('entry_free') : money(x.entryFee)}</div>
      </div>
      <div class="meta"><span>${esc(t('slots'))}: ${esc(x.registeredCount)}/${esc(x.maxPlayers)}</span><span>${esc(t('starts'))}: ${esc(fmtDate(x.startsAt))}</span></div>
      <a class="btn sm ghost" href="#tournaments" data-tournament="${esc(x.id)}">${esc(t('btn_details'))}</a>
    </article>`;

  function renderHome() {
    const featured = state.tournaments.filter((x) => ['registration_open', 'upcoming', 'ongoing'].includes(x.status)).slice(0, 6);
    const totalPrize = state.tournaments.reduce((s, x) => s + Number(x.prizePool || 0), 0);
    const players = state.tournaments.reduce((s, x) => s + Number(x.registeredCount || 0), 0);
    const catChips = (state.categories || []).map((c) => `<span class="badge">${esc(c.name)}</span>`).join('');
    return `
      ${state.offlineNotice ? `<div class="notice-bar">${esc(t('api_offline'))}</div>` : ''}
      <section class="hero">
        <div class="wrap hero-grid">
          <div>
            <span class="eyebrow">${esc(t('hero_eyebrow'))}</span>
            <h1>${esc(t('hero_h1'))} <em>${esc(t('hero_h1_em'))}</em></h1>
            <p class="hero-slogan">${esc(t('hero_title'))} ${esc(t('hero_title_em'))}</p>
            <p class="lead">${esc(t('hero_lead'))}</p>
            <div class="cta-row">
              <a class="btn gold" href="#download">⬇ ${esc(t('btn_download'))}</a>
              <a class="btn ghost" href="#tournaments">${esc(t('btn_explore'))}</a>
            </div>
          </div>
          <div class="hero-art"><div class="glow"></div><img src="assets/img/rys_emblem.png" alt="RYS Esports Club emblem" width="360" height="360"></div>
        </div>
        <div class="wrap stats">
          <div class="stat"><div class="k">${esc(state.tournaments.length)}</div><div class="l">${esc(t('stat_tournaments'))}</div></div>
          <div class="stat"><div class="k">${esc(players)}</div><div class="l">${esc(t('stat_players'))}</div></div>
          <div class="stat"><div class="k">${money(totalPrize)}</div><div class="l">${esc(t('stat_prize'))}</div></div>
          <div class="stat"><div class="k">${esc((state.categories || []).length || 0)}</div><div class="l">${esc(t('stat_categories'))}</div></div>
        </div>
      </section>
      <section>
        <div class="wrap">
          <div class="section-head"><div><h2>${esc(t('sec_featured'))}</h2><p>${esc(t('sec_featured_sub'))}</p></div><a class="btn sm ghost" href="#tournaments">${esc(t('btn_view_all'))}</a></div>
          ${featured.length ? `<div class="cards">${featured.map(tournamentCard).join('')}</div>` : `<div class="note">${esc(t('empty_tournaments'))}</div>`}
        </div>
      </section>
      <section>
        <div class="wrap">
          <div class="section-head"><div><h2>${esc(t('sec_categories'))}</h2><p>${esc(t('sec_categories_sub'))}</p></div></div>
          <div class="filters">${catChips || `<span class="note">${esc(t('loading'))}</span>`}</div>
        </div>
      </section>
      <section>
        <div class="wrap">
          <div class="section-head"><div><h2>${esc(t('sec_about'))}</h2></div></div>
          <div class="cards">
            <div class="card"><div class="top-line"></div><h3>${esc(t('about_mission'))}</h3><p>${esc(t('about_mission_body'))}</p></div>
            <div class="card"><div class="top-line"></div><h3>${esc(t('about_vision'))}</h3><p>${esc(t('about_vision_body'))}</p></div>
            <div class="card"><div class="top-line"></div><h3>${esc(t('about_community'))}</h3><p>${esc(t('about_community_body'))}</p></div>
          </div>
        </div>
      </section>`;
  }

  function renderAbout() {
    return `<section class="hero" style="padding-bottom:20px"><div class="wrap">
      <span class="eyebrow">${esc(t('org'))}</span>
      <h1 style="font-size:clamp(28px,4vw,44px)">${esc(t('about_title'))}</h1>
      <p class="lead">${esc(t('about_p1'))}</p>
      <p class="lead">${esc(t('about_p2'))}</p>
    </div></section>
    <section style="padding-top:0"><div class="wrap"><div class="cards">
      <div class="card"><div class="top-line"></div><h3>${esc(t('about_mission'))}</h3><p>${esc(t('about_mission_body'))}</p></div>
      <div class="card"><div class="top-line"></div><h3>${esc(t('about_vision'))}</h3><p>${esc(t('about_vision_body'))}</p></div>
      <div class="card"><div class="top-line"></div><h3>${esc(t('about_community'))}</h3><p>${esc(t('about_community_body'))}</p></div>
    </div></div></section>`;
  }

  function renderTournaments(filterFn, title, sub) {
    const list = state.tournaments.filter(filterFn || (() => true));
    const groups = [['registration_open', t('filter_open')], ['upcoming', t('filter_upcoming')], ['ongoing', t('filter_ongoing')], ['completed', t('filter_completed')]];
    return `<section><div class="wrap">
      <div class="section-head"><div><h2>${esc(title || t('sec_tournaments'))}</h2><p>${esc(sub || t('sec_tournaments_sub'))}</p></div></div>
      <div class="filters">
        ${groups.map(([k, l]) => `<span class="badge"></span><button class="chip" data-filter="${k}">${esc(l)}</button>`).join('')}
        <button class="chip" data-filter="all">${esc(t('filter_all'))}</button>
      </div>
      <div id="tournamentList">${list.length ? `<div class="cards">${list.map(tournamentCard).join('')}</div>` : `<div class="note">${esc(t('empty_tournaments'))}</div>`}</div>
    </div></section>`;
  }

  function renderResults() {
    const done = state.tournaments.filter((x) => x.status === 'completed');
    return `<section><div class="wrap">
      <div class="section-head"><div><h2>${esc(t('sec_results'))}</h2><p>${esc(t('sec_results_sub'))}</p></div></div>
      ${done.length ? `<div class="table-wrap"><table><thead><tr><th>${esc(t('col_tournament'))}</th><th>${esc(t('category'))}</th><th>${esc(t('prize'))}</th><th>${esc(t('starts'))}</th></tr></thead><tbody>
        ${done.map((x) => `<tr><td><b>${esc(x.title)}</b><div class="muted" style="font-size:12px">${esc(x.matchCode || '')}</div></td><td>${esc(x.categoryName || x.modeLabel || '')}</td><td>${money(x.prizePool)}</td><td>${esc(fmtDate(x.startsAt))}</td></tr>`).join('')}
      </tbody></table></div>` : `<div class="note">${esc(t('empty_results'))}</div>`}
    </div></section>`;
  }

  function renderLeaderboard() {
    const rows = state.leaderboard || [];
    return `<section><div class="wrap">
      <div class="section-head"><div><h2>${esc(t('sec_leaderboard'))}</h2><p>${esc(t('sec_leaderboard_sub'))}</p></div></div>
      ${rows.length ? `<div class="table-wrap"><table><thead><tr><th>${esc(t('col_rank'))}</th><th>${esc(t('col_player'))}</th><th>${esc(t('col_matches'))}</th><th>${esc(t('col_wins'))}</th><th>${esc(t('col_kills'))}</th><th>${esc(t('col_earnings'))}</th></tr></thead><tbody>
        ${rows.map((r) => `<tr><td class="rank">${esc(r.rank)}</td><td><b>${esc(r.name)}</b></td><td>${esc(r.matches)}</td><td>${esc(r.wins)}</td><td>${esc(r.kills)}</td><td>${money(r.earnings)}</td></tr>`).join('')}
      </tbody></table></div>` : `<div class="note">${esc(t('empty_leaderboard'))}</div>`}
    </div></section>`;
  }

  function renderDownload() {
    const rel = window.RYS_RELEASE || {};
    const apk = rel.apkUrl || '';
    return `<section><div class="wrap">
      <div class="section-head"><div><h2>${esc(t('sec_download'))}</h2><p>${esc(t('download_sub'))}</p></div></div>
      <div class="download-box">
        <div>
          <div class="version-pill">● ${esc(t('version'))} ${esc(rel.versionName || '1.4.2')} · build ${esc(rel.versionCode || 8)}</div>
          <h3 style="margin:14px 0 6px">RYS Esports Club — Android</h3>
          <p class="muted" style="margin:0 0 14px">${esc(t('download_note'))}</p>
          ${apk ? `<a class="btn gold" href="${esc(apk)}" rel="noopener">⬇ ${esc(t('download_btn'))} · ${esc(rel.size || '')}</a>` : `<div class="note">${esc(t('download_soon'))}</div>`}
          ${rel.sha256 ? `<p class="muted" style="font-size:12px;margin:14px 0 4px">${esc(t('sha'))}</p><div class="sha">${esc(rel.sha256)}</div>` : ''}
        </div>
        <div>
          <h4 style="margin:0 0 8px">${esc(t('steps_title'))}</h4>
          <ol class="steps">${[1,2,3,4].map((n) => `<li>${esc(t('step' + n))}</li>`).join('')}</ol>
        </div>
      </div>
    </div></section>`;
  }

  function renderContact() {
    const s = state.settings || {};
    return `<section><div class="wrap">
      <div class="section-head"><div><h2>${esc(t('sec_contact'))}</h2><p>${esc(t('contact_sub'))}</p></div></div>
      <div class="cards">
        <div class="card"><div class="top-line"></div><h3>${esc(t('contact_email'))}</h3><p>${s.supportEmail ? `<a href="mailto:${esc(s.supportEmail)}">${esc(s.supportEmail)}</a>` : '—'}</p></div>
        <div class="card"><div class="top-line"></div><h3>${esc(t('contact_hours'))}</h3><p>${esc(s.supportHours || '10:00 – 22:00 (BST), every day')}</p></div>
        <div class="card"><div class="top-line"></div><h3>${esc(t('contact_web'))}</h3><p>${s.website ? `<a href="${esc(s.website)}" rel="noopener">${esc(s.website)}</a>` : '—'}</p></div>
      </div>
    </div></section>`;
  }

  function render() {
    const r = currentRoute();
    const main = document.getElementById('main');
    let html;
    switch (r) {
      case 'about': html = renderAbout(); break;
      case 'tournaments': html = renderTournaments(null, t('page_tournaments_title'), t('sec_tournaments_sub')); break;
      case 'efootball': html = renderTournaments((x) => x.categorySlug === 'efootball', t('efootball_title'), t('efootball_sub')); break;
      case 'golden-rule': html = renderTournaments((x) => x.categorySlug === 'golden_rule', t('golden_title'), t('golden_sub')); break;
      case 'results': html = renderResults(); break;
      case 'leaderboard': html = renderLeaderboard(); break;
      case 'download': html = renderDownload(); break;
      case 'contact': html = renderContact(); break;
      default: html = renderHome();
    }
    main.innerHTML = html;
    document.querySelectorAll('.nav a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + r));
    document.querySelectorAll('.nav a').forEach((a) => { a.textContent = t(a.getAttribute('data-nav')); });
    applyLang();
  }

  /* ------------------------------------------------------------- controls */
  document.addEventListener('click', (e) => {
    const themeBtn = e.target.closest('#themeBtn');
    if (themeBtn) { cycleTheme(); return; }
    const langBtn = e.target.closest('#langBtn');
    if (langBtn) { setLang(state.lang === 'en' ? 'bn' : 'en'); return; }
    const menuBtn = e.target.closest('#menuBtn');
    if (menuBtn) { document.getElementById('nav').classList.toggle('open'); return; }
    const filterBtn = e.target.closest('[data-filter]');
    if (filterBtn) {
      const f = filterBtn.getAttribute('data-filter');
      document.querySelectorAll('[data-filter]').forEach((b) => b.classList.toggle('on', b === filterBtn));
      const list = document.getElementById('tournamentList');
      const items = state.tournaments.filter((x) => f === 'all' || x.status === f);
      list.innerHTML = items.length ? `<div class="cards">${items.map(tournamentCard).join('')}</div>` : `<div class="note">${esc(t('empty_tournaments'))}</div>`;
      applyLang();
    }
    if (e.target.closest('.nav a')) document.getElementById('nav').classList.remove('open');
  });

  window.addEventListener('hashchange', () => { render(); window.scrollTo({ top: 0 }); });

  /* --------------------------------------------------------------- start-up */
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme();
    applyLang();
    document.getElementById('themeBtn').textContent = state.theme === 'dark' ? '☀' : state.theme === 'light' ? '◐' : '◑';
    document.getElementById('langBtn').textContent = state.lang === 'en' ? 'EN' : 'বাং';
    render(); // immediate first paint with loading state
    loadAll();
  });
})();
