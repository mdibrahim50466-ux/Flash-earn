(function mountNionUserShell() {
  const rootMount = document.getElementById('app-root');
  if (!rootMount) return;
  rootMount.outerHTML = `
  <div id="telegram-only-screen" class="force-overlay" style="z-index:10000;">
    <div class="force-container" style="text-align:center;">
      <div class="force-icon-box"><i class="fas fa-wallet"></i></div>
      <div class="force-title">Earn Wallet</div>
      <div class="force-sub" style="margin-bottom:22px;">Please open this Mini App inside Telegram to automatically connect your account and save rewards.</div>
      <button class="btn-verify-all" style="background:var(--blue-grad); box-shadow:0 10px 24px rgba(37,99,235,0.32);" onclick="openBotInTelegram()">
        <i class="fab fa-telegram-plane"></i> Open in Telegram
      </button>
    </div>
  </div>

  <div id="loader" class="loader-overlay">
    <div class="loader-card">
      <div class="loader-logo-wrap">
        <div class="loader-ring-outer"></div>
        <img id="loader-bot-img" class="loader-bot-img" src="" alt="Bot Logo">
        <div id="loader-bot-fallback" class="loader-bot-fallback"><i class="fas fa-wallet"></i></div>
      </div>
      <div class="loader-title">Earn Wallet লোড হচ্ছে...</div>
      <div class="loader-sub" id="loader-sub-txt">দয়া করে কিছুক্ষণ অপেক্ষা করুন</div>
    </div>
  </div>

  <div id="system-block-screen" class="force-overlay" style="z-index:9800;">
    <div class="force-container" style="text-align:center;">
      <div class="force-icon-box" id="sys-block-icon"><i class="fas fa-screwdriver-wrench"></i></div>
      <div class="force-title" id="sys-block-title">অ্যাপ আপডেট চলছে</div>
      <div class="force-sub" id="sys-block-msg" style="margin-bottom:22px;">সিস্টেম আপডেটের জন্য অ্যাপটি সাময়িকভাবে বন্ধ রাখা হয়েছে।</div>
      <button class="btn-verify-all" style="background:var(--blue-grad); box-shadow:0 10px 24px rgba(37,99,235,0.28);" onclick="openSupport()">
        <i class="fas fa-headset"></i> সাপোর্টে যোগাযোগ করুন
      </button>
    </div>
  </div>

  <div id="force-join-screen" class="force-overlay">
    <div class="force-container">
      <div class="force-icon-box"><i class="fab fa-telegram-plane"></i></div>
      <div class="force-title">চ্যানেলগুলোতে জয়েন করুন</div>
      <div class="force-sub">মিনি অ্যাপটি আনলক করতে এবং কাজ শুরু করতে নিচের সবগুলো চ্যানেলে জয়েন করে <b>Verify</b> বাটনে ক্লিক করুন।</div>
      <div class="force-progress-pill">
        <span><i class="fas fa-shield-check"></i> ভেরিফিকেশন স্ট্যাটাস</span>
        <span id="force-progress-txt">0 / 0 Joined</span>
      </div>
      <div id="force-channel-list" class="force-channel-list"></div>
      <button id="btn-verify-channels" class="btn-verify-all" onclick="verifyForceChannels()">
        <i class="fas fa-check-double"></i> Verify & Open App
      </button>
    </div>
  </div>

  <div id="toast" class="toast">Alert</div>

  <div id="app">
    <div class="header-wrap" id="main-header-wrap">
      <div class="top-pill-bar">
        <div class="user-pill">
          <img id="u-img" src="https://via.placeholder.com/45" onerror="this.src='https://via.placeholder.com/45'">
          <div class="user-info">
            <h3 id="u-name">...</h3>
            <p id="u-id">ID: ...</p>
          </div>
        </div>
        <button class="support-pill-btn" onclick="openSupport()" title="Support"><i class="fas fa-headset"></i></button>
      </div>
    </div>

    <div id="page-home" class="page-section active">
      <div class="home-center-wrap">
        <div class="blue-hero-base hero-compact balance-card">
          <div class="bal-left-wallet"><i class="fas fa-wallet"></i></div>
          <div class="bal-right-col">
            <div class="bal-right-lbl">Total Balance</div>
            <div class="bal-amt"><span id="u-bal">0.00</span><span class="currency">TK</span></div>
            <div class="bal-today-ads-pill">
              <i class="fas fa-circle-play"></i>
              <span>Today Ads: <b id="u-ads-today">0</b></span>
            </div>
          </div>
        </div>

        <div class="hub-section-title"><i class="fas fa-bolt"></i> কাজ শুরু করুন ও আয় করুন</div>

        <div class="hub-big-stack">
          <div class="hub-hero-card hub-card-ads" onclick="goToTab('ads')">
            <div class="hub-left">
              <div class="ico-box p-blue"><i class="fas fa-circle-play"></i></div>
              <div class="hub-text">
                <h3>Watch Ads & Earn</h3>
                <p>প্রতিদিন ছোট অ্যাড দেখে ইনকাম করুন</p>
                <span class="hub-pill pill-blue" id="home-ads-pill">0 / 0 Watched • +0.50 TK</span>
              </div>
            </div>
            <div class="hub-arrow"><i class="fas fa-chevron-right"></i></div>
          </div>

          <div class="hub-hero-card hub-card-tasks" onclick="goToTab('tasks')">
            <div class="hub-left">
              <div class="ico-box p-green"><i class="fas fa-list-check"></i></div>
              <div class="hub-text">
                <h3>ডেইলি টাস্ক সমূহ</h3>
                <p>সহজ টাস্ক সম্পন্ন করে বড় রিওয়ার্ড পান</p>
                <span class="hub-pill pill-green" id="home-tasks-pill">0টি টাস্ক বাকি</span>
              </div>
            </div>
            <div class="hub-arrow"><i class="fas fa-chevron-right"></i></div>
          </div>
        </div>

        <div class="hub-mini-grid">
          <div class="hub-mini-card hub-mini-top" onclick="goToTab('leaderboard')">
            <div class="ico-box p-gold"><i class="fas fa-trophy"></i></div>
            <h4>Leaderboard</h4>
            <span>টপ ১০ আর্নার দেখুন</span>
          </div>
          <div class="hub-mini-card hub-mini-ref" onclick="goToTab('referral')">
            <div class="ico-box p-indigo"><i class="fas fa-users"></i></div>
            <h4>Invite & Earn</h4>
            <span id="home-ref-sub">রেফার বোনাস পান</span>
          </div>
        </div>
      </div>
    </div>

    <div id="page-ads" class="page-section">
      <div class="sub-page-header">
        <button class="circle-back-btn" onclick="goToTab('home')" title="Back"><i class="fas fa-arrow-left"></i></button>
        <div class="sub-hdr-text"><small>Daily Rewards</small><h2>Watch & Earn</h2></div>
      </div>

      <div class="blue-hero-base hero-compact compact-hero-row">
        <div class="compact-hero-left">
          <small>Today's Ads Progress</small>
          <h2 id="ads-hero-watched">0 / 0</h2>
          <p>অ্যাড সম্পূর্ণ দেখে রিওয়ার্ড সংগ্রহ করুন</p>
        </div>
        <div class="compact-hero-icon-box"><i class="fas fa-circle-play"></i></div>
      </div>

      <div class="ads-body-wrap">
        <div class="ads-progress-card">
          <div class="ads-pct-heading" id="ads-pct-text">0% Completed</div>
          <div class="character-track-wrap">
            <div class="track-bar-bg"><div class="track-bar-fill" id="ads-progress-fill"></div></div>
            <div class="boy-walker" id="ads-boy-walker">
              <svg viewBox="0 0 80 105" width="68" height="92" xmlns="http://www.w3.org/2000/svg">
                <defs><radialGradient id="bluePad" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#38BDF8" stop-opacity="0.95"/><stop offset="100%" stop-color="#2563EB" stop-opacity="0.25"/></radialGradient></defs>
                <ellipse cx="40" cy="94" rx="22" ry="6.5" fill="url(#bluePad)" stroke="#60A5FA" stroke-width="1.5"/>
                <ellipse cx="33" cy="89" rx="6" ry="3.5" fill="#1E293B"/><ellipse cx="48" cy="89" rx="6" ry="3.5" fill="#1E293B"/>
                <rect x="30" y="72" width="8" height="16" rx="4" fill="#1E3A8A"/><rect x="42" y="72" width="8" height="16" rx="4" fill="#1D4ED8"/>
                <rect x="27" y="49" width="26" height="25" rx="10" fill="#2563EB"/><path d="M35 49 L40 56 L45 49" fill="#1D4ED8"/>
                <rect x="21" y="52" width="7" height="16" rx="3.5" fill="#3B82F6" transform="rotate(14 24 52)"/><rect x="51" y="52" width="7" height="16" rx="3.5" fill="#3B82F6" transform="rotate(-14 54 52)"/>
                <circle cx="22" cy="68" r="3.5" fill="#FDE2C8"/><circle cx="57" cy="68" r="3.5" fill="#FDE2C8"/>
                <circle cx="40" cy="31" r="19" fill="#FDE2C8"/>
                <path d="M20 29 C19 13, 33 7, 45 9 C56 10, 61 19, 59 30 C55 22, 48 19, 41 21 C34 18, 25 22, 20 29 Z" fill="#4B2C20"/><path d="M33 9 L38 4 L43 10 L49 5 L52 12" fill="#4B2C20"/>
                <circle cx="33" cy="33" r="3.2" fill="#1E293B"/><circle cx="47" cy="33" r="3.2" fill="#1E293B"/>
                <circle cx="32" cy="31.8" r="1.1" fill="#FFFFFF"/><circle cx="46" cy="31.8" r="1.1" fill="#FFFFFF"/>
                <ellipse cx="28" cy="38" rx="3" ry="1.6" fill="#FDA4AF" opacity="0.7"/><ellipse cx="52" cy="38" rx="3" ry="1.6" fill="#FDA4AF" opacity="0.7"/>
                <path d="M36 40 Q40 43.5 44 40" fill="none" stroke="#9A3412" stroke-width="1.8" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="girl-target">
              <svg viewBox="0 0 85 105" width="72" height="94" xmlns="http://www.w3.org/2000/svg">
                <defs><radialGradient id="pinkPad" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#F472B6" stop-opacity="0.95"/><stop offset="100%" stop-color="#DB2777" stop-opacity="0.25"/></radialGradient></defs>
                <path class="heart-float" d="M13 38 C13 35, 9 35, 9 38 C9 41, 13 44, 13 44 C13 44, 17 41, 17 38 C17 35, 13 35, 13 38 Z" fill="#F43F5E"/>
                <path class="heart-float" style="animation-delay:0.6s" d="M72 44 C72 41, 68 41, 68 44 C68 47, 72 50, 72 50 C72 50, 76 47, 76 44 C76 41, 72 41, 72 44 Z" fill="#EC4899"/>
                <ellipse cx="43" cy="94" rx="22" ry="6.5" fill="url(#pinkPad)" stroke="#F472B6" stroke-width="1.5"/>
                <rect x="35" y="74" width="5" height="14" rx="2.5" fill="#FDE2C8"/><rect x="46" y="74" width="5" height="14" rx="2.5" fill="#FDE2C8"/>
                <ellipse cx="37" cy="89" rx="5.5" ry="3.2" fill="#DB2777"/><ellipse cx="49" cy="89" rx="5.5" ry="3.2" fill="#DB2777"/>
                <path d="M32 50 L54 50 L60 76 L26 76 Z" fill="#F472B6"/><path d="M32 50 L54 50 L50 58 L36 58 Z" fill="#EC4899"/>
                <rect x="24" y="52" width="6" height="15" rx="3" fill="#FDE2C8" transform="rotate(15 26 52)"/><rect x="55" y="52" width="6" height="15" rx="3" fill="#FDE2C8" transform="rotate(-15 58 52)"/>
                <path d="M22 28 C19 42, 22 58, 28 62 L58 62 C64 58, 67 42, 64 28 Z" fill="#5C3317"/><circle cx="43" cy="31" r="18.5" fill="#FDE2C8"/>
                <path d="M24 28 C25 13, 40 9, 43 9 C46 9, 61 13, 62 28 C56 20, 48 18, 43 22 C38 18, 30 20, 24 28 Z" fill="#5C3317"/>
                <circle cx="57" cy="18" r="4.5" fill="#F43F5E"/><circle cx="53" cy="15" r="3" fill="#FB7185"/>
                <circle cx="36" cy="33" r="3.2" fill="#1E293B"/><circle cx="50" cy="33" r="3.2" fill="#1E293B"/>
                <circle cx="35" cy="31.8" r="1.1" fill="#FFFFFF"/><circle cx="49" cy="31.8" r="1.1" fill="#FFFFFF"/>
                <ellipse cx="31" cy="38" rx="3" ry="1.6" fill="#FDA4AF" opacity="0.75"/><ellipse cx="55" cy="38" rx="3" ry="1.6" fill="#FDA4AF" opacity="0.75"/>
                <path d="M39 40 Q43 43.5 47 40" fill="none" stroke="#9A3412" stroke-width="1.8" stroke-linecap="round"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="ads-stats-row">
          <div class="ads-stat-card">
            <div class="ads-mini-badge badge-amber-soft"><i class="fas fa-gift"></i></div>
            <div class="ads-stat-lbl">Ad Reward</div>
            <div class="ads-stat-val green" id="ads-reward-val">0.50 TK</div>
          </div>
          <div class="ads-stat-card">
            <div class="ads-mini-badge badge-blue-soft"><i class="fas fa-play"></i></div>
            <div class="ads-stat-lbl">Daily Limit</div>
            <div class="ads-stat-val" id="ads-limit-val">0 / 0</div>
          </div>
        </div>

        <button id="btn-watch-ad-now" class="btn-watch-main" onclick="watchNextAd()"><i class="fas fa-circle-play"></i> Watch Ad Now</button>
        <div class="ads-slot-status-txt" id="ads-slot-status-txt">অ্যাড সম্পূর্ণ দেখলে সাথে সাথে ব্যালেন্স যোগ হবে</div>
      </div>
    </div>

    <div id="page-tasks" class="page-section">
      <div class="sub-page-header">
        <button class="circle-back-btn" onclick="goToTab('home')" title="Back"><i class="fas fa-arrow-left"></i></button>
        <div class="sub-hdr-text"><small>Earn Rewards</small><h2>ডেইলি টাস্ক সমূহ</h2></div>
      </div>
      <div class="blue-hero-base hero-compact compact-hero-row">
        <div class="compact-hero-left">
          <small>Available Tasks</small>
          <h2 id="task-remaining-badge">0টি বাকি</h2>
          <p>ওয়ান-টাইম একবার এবং ডেইলি টাস্ক প্রতিদিন করুন</p>
        </div>
        <div class="compact-hero-icon-box"><i class="fas fa-list-check"></i></div>
      </div>
      <div id="task-area" class="task-list"></div>
    </div>

    <div id="page-referral" class="page-section">
      <div class="sub-page-header centered-title">
        <button class="circle-back-btn" onclick="goToTab('home')" title="Back"><i class="fas fa-arrow-left"></i></button>
        <span class="sub-hdr-center-title">Referral Program</span>
        <div style="width:38px;"></div>
      </div>
      <div class="blue-hero-base hero-tall ref-blue-hero">
        <div class="orb-tl"></div><div class="orb-br"></div>
        <i class="fas fa-user-plus ref-hero-icon-top"></i>
        <div class="ref-hero-headline" id="ref-hero-headline">Invite & Earn ৳5.00</div>
        <div class="ref-hero-subtxt">Share your referral link with friends and get rewarded instantly when they join!</div>
      </div>
      <div class="ref-stats-white-card">
        <div class="ref-mini-stat-box"><i class="fas fa-users"></i><small>Total Referrals</small><b id="ref-stat-count">0</b></div>
        <div class="ref-mini-stat-box"><i class="fas fa-wallet"></i><small>Refer Bonus</small><b id="ref-stat-earned">৳0.00</b></div>
      </div>
      <div class="ref-link-white-card">
        <h3>Your Referral Link</h3>
        <p>Copy your unique link below and share it across Telegram channels or with your friends.</p>
        <div class="ref-copy-row">
          <span class="ref-copy-url" id="ref-link-text">Loading...</span>
          <button class="btn-inline-copy" onclick="copyLink()"><i class="fas fa-copy"></i> Copy</button>
        </div>
        <button class="btn-tg-share" onclick="shareLink()"><i class="fab fa-telegram-plane"></i> Share on Telegram</button>
        <button class="btn-tutorial-red" onclick="openTutorial()"><i class="fab fa-youtube"></i> Watch Tutorial Video</button>
      </div>
    </div>

    <div id="page-withdraw" class="page-section">
      <div class="sub-page-header">
        <button class="circle-back-btn" onclick="goToTab('home')" title="Back"><i class="fas fa-arrow-left"></i></button>
        <div class="sub-hdr-text"><small>Manage Funds</small><h2>Withdraw Money</h2></div>
      </div>
      <div class="blue-hero-base hero-compact compact-hero-row">
        <div class="compact-hero-left"><small>Available Balance</small><h2 id="wd-bal-txt">৳0.00</h2></div>
        <div class="compact-hero-icon-box"><i class="fas fa-wallet"></i></div>
      </div>
      <div class="wd-form-card">
        <div class="wd-card-head"><i class="fas fa-money-bill-transfer"></i> Request Withdrawal</div>
        <label class="wd-lbl">Payment Method</label>
        <div class="pm-grid" id="pm-grid-container"><p style="font-size:0.85rem; color:var(--muted);">Loading methods...</p></div>
        <input type="hidden" id="wd-method" value="">
        <label class="wd-lbl">Account Number</label>
        <input type="text" class="wd-inp" id="wd-account" placeholder="e.g. 01700000000">
        <label class="wd-lbl" id="wd-amount-lbl">Amount</label>
        <input type="number" step="0.01" class="wd-inp" id="wd-amount" placeholder="Min 10">
        <button id="btn-wd-submit" class="btn-wd-submit" onclick="requestWithdraw()"><i class="fas fa-paper-plane"></i> Request Withdraw</button>
        <div style="font-size: 0.76rem; color: var(--blue); text-align: center; margin-top: 12px; font-weight: 700;" id="wd-notice">...</div>
      </div>
      <div class="wd-form-card">
        <div class="wd-card-head"><i class="fas fa-clock-rotate-left"></i> Withdrawal History</div>
        <div class="history-list" id="wd-history-list"><p style="text-align:center; font-size:0.85rem; color:var(--muted); padding:10px;">Loading history...</p></div>
      </div>
    </div>

    <div id="page-leaderboard" class="page-section">
      <div class="sub-page-header centered-title">
        <button class="circle-back-btn" onclick="goToTab('home')" title="Back"><i class="fas fa-arrow-left"></i></button>
        <span class="sub-hdr-center-title">🏆 Top 10 Earners</span>
        <div style="width:38px;"></div>
      </div>
      <div class="blue-hero-base hero-compact compact-hero-row">
        <div class="compact-hero-left"><small>Your Current Balance</small><h2 id="lb-my-bal">৳0.00</h2><p>সেরা ১০ জন ইনকামকারীর তালিকা</p></div>
        <div class="compact-hero-icon-box"><i class="fas fa-trophy"></i></div>
      </div>
      <div class="podium-container" id="podium-area"></div>
      <div class="leader-list" id="leader-list-area"></div>
    </div>
  </div>

  <div class="nav" id="bottom-nav" style="display:none;">
    <div class="nav-btn" data-tab="ads" onclick="goToTab('ads')"><i class="fas fa-circle-play"></i><span>Ads</span></div>
    <div class="nav-btn" data-tab="tasks" onclick="goToTab('tasks')"><i class="fas fa-list-check"></i><span>Tasks</span></div>
    <div class="nav-btn nav-center active" data-tab="home" onclick="goToTab('home')"><i class="fas fa-house"></i><span>Home</span></div>
    <div class="nav-btn" data-tab="referral" onclick="goToTab('referral')"><i class="fas fa-users"></i><span>Refer</span></div>
    <div class="nav-btn" data-tab="withdraw" onclick="goToTab('withdraw')"><i class="fas fa-wallet"></i><span>Wallet</span></div>
  </div>`;
})();

function applyLoaderBotLogo(cfg) {
  const imgEl = document.getElementById('loader-bot-img');
  const fbEl = document.getElementById('loader-bot-fallback');
  if (!imgEl || !fbEl) return;

  const customLogo = cfg && cfg.botLogo ? String(cfg.botLogo).trim() : '';
  const botUser = cfg && cfg.botUsername ? String(cfg.botUsername).trim().replace(/^@+/, '') : '';
  let cachedUrl = '';
  try { cachedUrl = localStorage.getItem('ew_bot_logo') || ''; } catch (e) {}

  const targetUrl = customLogo || (botUser ? `https://t.me/i/userpic/320/${encodeURIComponent(botUser)}.jpg` : cachedUrl);
  if (!targetUrl || imgEl.dataset.loadedUrl === targetUrl) return;

  const probe = new Image();
  probe.onload = () => {
    if (probe.naturalWidth > 10) {
      imgEl.src = targetUrl;
      imgEl.dataset.loadedUrl = targetUrl;
      imgEl.style.display = 'block';
      fbEl.style.display = 'none';
      try { localStorage.setItem('ew_bot_logo', targetUrl); } catch (e) {}
    }
  };
  probe.onerror = () => {
    imgEl.style.display = 'none';
    fbEl.style.display = 'flex';
  };
  probe.src = targetUrl;
}
applyLoaderBotLogo({});

document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('dragstart', e => e.preventDefault());
document.addEventListener('selectstart', e => {
  if (!e.target || !['INPUT', 'TEXTAREA'].includes(e.target.tagName)) e.preventDefault();
});
document.addEventListener('keydown', e => {
  if (e.key === 'F12' || (e.ctrlKey && ['u', 'U', 's', 'S', 'c', 'C'].includes(e.key) && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) || (e.ctrlKey && e.shiftKey && ['I', 'i', 'J', 'j', 'C', 'c'].includes(e.key))) {
    e.preventDefault();
  }
});

// ✅ Firebase Configuration (test-1c505)
const firebaseConfig = {
  apiKey: "AIzaSyAfC6-dxDp-5rYaztO-6bFwKk6vM6Rsnl4",
  authDomain: "test-1c505.firebaseapp.com",
  databaseURL: "https://test-1c505-default-rtdb.firebaseio.com",
  projectId: "test-1c505",
  storageBucket: "test-1c505.firebasestorage.app",
  messagingSenderId: "2046727226",
  appId: "1:2046727226:web:eb128e3b99751d6886d103",
  measurementId: "G-C4ZJ1KYHH1"
};
firebase.initializeApp(firebaseConfig);
const fs = firebase.firestore();
const SETTINGS_DOC = fs.collection('settings').doc('main');

const tg = (window.Telegram && window.Telegram.WebApp) ? window.Telegram.WebApp : null;
if (tg) { try { tg.ready(); tg.expand(); } catch (e) {} }

let tgUser = null;

function resolveTelegramUser() {
  if (location.protocol === 'file:') return null;
  const host = String(location.hostname || '').toLowerCase();
  if (host === 'localhost' || host === '127.0.0.1' || host === '0.0.0.0' || host === '') return null;
  if (!window.Telegram || !window.Telegram.WebApp) return null;

  const webapp = window.Telegram.WebApp;
  const hasInitData = typeof webapp.initData === 'string' && webapp.initData.trim().length > 10;
  const hasUser = Boolean(webapp.initDataUnsafe && webapp.initDataUnsafe.user && webapp.initDataUnsafe.user.id);

  if (hasInitData && hasUser) {
    try { sessionStorage.setItem('tg_verified_user', JSON.stringify(webapp.initDataUnsafe.user)); } catch (e) {}
    return webapp.initDataUnsafe.user;
  }

  const platform = String(webapp.platform || 'unknown').toLowerCase();
  if (platform !== 'unknown' && platform !== '') {
    try {
      const cached = sessionStorage.getItem('tg_verified_user');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && parsed.id) return parsed;
      }
    } catch (e) {}
  }
  return null;
}

let appState = {
  user: { id: '', balance: 0, totalEarned: 0, referrals: 0, banned: false, dailyAds: {}, taskHistory: {}, dailyTaskHistory: {} },
  config: { adSlots: [], webTasks: {}, forceChannels: {} },
  taskCounts: {}
};

let isBooted = false;
let isConfigLoaded = false;
let isForceVerified = false;
let maxLoaderTimer = null;
let selectedMinWd = 10;
let selectedMaxWd = 0;
let visitedChannels = {};
let channelErrors = {};
let firstClickTime = 0;
let historyUnsubscribe = null;
let cachedWithdrawHistory = [];
let taskClaimLocks = {};

const roundAmt = (n) => Math.round(Number(n || 0) * 10000) / 10000;
const escHtml = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function openBotInTelegram() {
  const bot = String(appState.config.botUsername || '').trim().replace(/^@+/, '');
  const url = bot ? `https://t.me/${bot}` : 'https://t.me/';
  window.location.href = url;
}

function toast(msg) {
  const t = document.getElementById('toast');
  t.innerText = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3200);
}

function copyTextSafe(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => toast(successMsg)).catch(() => fallbackCopy(text, successMsg));
  } else {
    fallbackCopy(text, successMsg);
  }
}
function fallbackCopy(text, successMsg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); toast(successMsg); } catch (e) { toast('কপি করা যায়নি'); }
  document.body.removeChild(ta);
}

function todayStr() { return new Date().toISOString().slice(0, 10); }

function formatCurr(val, sym) {
  const n = Number(val || 0).toFixed(2);
  return (sym === '৳' || sym === 'TK') ? `৳${n}` : `${n} ${sym}`;
}

function openExternalLink(url) {
  if (!url) return;
  let u = String(url).trim();
  if (!/^https?:\/\//i.test(u)) u = 'https://' + u.replace(/^\/+/, '');
  if (tg && tg.openTelegramLink && u.includes('t.me/')) tg.openTelegramLink(u);
  else if (tg && tg.openLink) tg.openLink(u);
  else window.open(u, '_blank');
}

function goToTab(tabId) {
  if (!isSystemAllowed()) return;
  document.querySelectorAll('.page-section').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(n => n.classList.remove('active'));
  const pageEl = document.getElementById('page-' + tabId);
  if (pageEl) pageEl.classList.add('active');
  const navEl = document.querySelector(`.nav-btn[data-tab="${tabId}"]`);
  if (navEl) navEl.classList.add('active');
  if (tabId === 'leaderboard') loadLeaderboard();
  if (tabId === 'withdraw') loadWithdrawHistory();
  if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred('light');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function isSystemAllowed() {
  if (appState.config && appState.config.maintenanceMode === true) return false;
  if (appState.user && appState.user.banned === true) return false;
  return true;
}

function evaluateSystemBlockState() {
  const blockEl = document.getElementById('system-block-screen');
  const iconEl = document.getElementById('sys-block-icon');
  const titleEl = document.getElementById('sys-block-title');
  const msgEl = document.getElementById('sys-block-msg');
  if (!blockEl) return true;

  if (appState.config && appState.config.maintenanceMode === true) {
    if (maxLoaderTimer) { clearTimeout(maxLoaderTimer); maxLoaderTimer = null; }
    document.getElementById('loader').style.display = 'none';
    document.getElementById('app').style.display = 'none';
    document.getElementById('bottom-nav').style.display = 'none';
    document.getElementById('force-join-screen').classList.remove('show');
    iconEl.innerHTML = '<i class="fas fa-screwdriver-wrench"></i>';
    iconEl.style.background = 'linear-gradient(135deg,#F59E0B,#D97706)';
    titleEl.innerText = 'অ্যাপ আপডেট চলছে';
    msgEl.innerText = appState.config.maintenanceMsg || 'সিস্টেম আপডেটের জন্য অ্যাপটি সাময়িকভাবে বন্ধ রাখা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।';
    blockEl.classList.add('show');
    return false;
  }

  if (appState.user && appState.user.banned === true) {
    if (maxLoaderTimer) { clearTimeout(maxLoaderTimer); maxLoaderTimer = null; }
    document.getElementById('loader').style.display = 'none';
    document.getElementById('app').style.display = 'none';
    document.getElementById('bottom-nav').style.display = 'none';
    document.getElementById('force-join-screen').classList.remove('show');
    iconEl.innerHTML = '<i class="fas fa-ban"></i>';
    iconEl.style.background = 'linear-gradient(135deg,#EF4444,#DC2626)';
    titleEl.innerText = 'অ্যাকাউন্ট ব্যান করা হয়েছে';
    msgEl.innerText = 'নিয়ম ভঙ্গের কারণে আপনার অ্যাকাউন্টটি ব্যান করা হয়েছে। আনব্যান করতে চাইলে সাপোর্টে যোগাযোগ করুন।';
    blockEl.classList.add('show');
    return false;
  }

  blockEl.classList.remove('show');
  if (isBooted && isForceVerified) {
    document.getElementById('app').style.display = 'block';
    document.getElementById('bottom-nav').style.display = 'flex';
  }
  return true;
}

async function notifyAdminViaBot(details) {
  const botToken = String(appState.config.botToken || '').trim();
  const adminChatId = String(appState.config.adminChatId || '').trim();
  if (!botToken || !adminChatId) return;

  const msg =
    `🔔 <b>New Withdrawal Request!</b>\n\n` +
    `👤 <b>User Name:</b> ${escHtml(details.userName)}\n` +
    `🆔 <b>User ID:</b> <code>${escHtml(details.userId)}</code>\n` +
    `💳 <b>Method:</b> ${escHtml(details.method)}\n` +
    `📱 <b>Account Number:</b> <code>${escHtml(details.account)}</code>\n` +
    `💸 <b>Withdraw Amount:</b> ${details.amount} ${escHtml(details.sym)}\n` +
    `💰 <b>Remaining Balance:</b> ${Number(details.remainingBal).toFixed(2)} ${escHtml(details.sym)}\n` +
    `📊 <b>Previous Balance:</b> ${Number(details.prevBal).toFixed(2)} ${escHtml(details.sym)}\n` +
    `🧾 <b>Request ID:</b> <code>${escHtml(details.wdId)}</code>`;

  try {
    await fetch(`https://api.telegram.org/bot${encodeURIComponent(botToken)}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: adminChatId, text: msg, parse_mode: 'HTML' })
    });
  } catch (e) {}
}

function getForceChannelsList() {
  const raw = appState.config.forceChannels;
  if (!raw) return [];
  const arr = [];
  if (Array.isArray(raw)) raw.forEach((ch, idx) => { if (ch && ch.name && ch.link) arr.push({ key: 'ch_' + idx, ...ch }); });
  else Object.keys(raw).forEach(k => { const ch = raw[k]; if (ch && ch.name && ch.link) arr.push({ key: k, ...ch }); });
  return arr;
}

function extractChatId(ch) {
  if (ch.chatId && String(ch.chatId).trim() !== '') {
    let id = String(ch.chatId).trim();
    if (!id.startsWith('@') && !id.startsWith('-')) id = '@' + id;
    return id;
  }
  const match = String(ch.link || '').match(/t\.me\/([a-zA-Z0-9_]{4,})/);
  if (match && match[1] && !match[1].startsWith('joinchat')) return '@' + match[1];
  return null;
}

async function checkTelegramChannelMemberDetailed(botToken, chatId, userId) {
  try {
    const url = `https://api.telegram.org/bot${encodeURIComponent(botToken)}/getChatMember?chat_id=${encodeURIComponent(chatId)}&user_id=${encodeURIComponent(userId)}`;
    const res = await fetch(url);
    const data = await res.json();
    if (data && data.ok && data.result) {
      const st = data.result.status;
      const isMember = ['member', 'administrator', 'creator'].includes(st) || (st === 'restricted' && data.result.is_member === true);
      return { ok: true, isMember: isMember };
    }
    return { ok: false, isMember: false, error: (data && data.description) ? data.description : 'Verification failed' };
  } catch (e) {
    return { ok: false, isMember: false, error: 'Network error' };
  }
}

async function checkTelegramChannelMember(botToken, chatId, userId) {
  const res = await checkTelegramChannelMemberDetailed(botToken, chatId, userId);
  return res.ok && res.isMember;
}

function renderForceChannels() {
  const channels = getForceChannelsList();
  const listEl = document.getElementById('force-channel-list');
  listEl.innerHTML = '';

  let doneCount = 0;
  channels.forEach(ch => {
    const isVisited = !!visitedChannels[ch.key];
    const hasErr = !!channelErrors[ch.key];
    const isVerifiedCh = visitedChannels[ch.key] === 'verified';
    if (isVisited) doneCount++;

    let cardCls = isVerifiedCh ? 'verified' : (hasErr ? 'error' : (isVisited ? 'visited' : ''));
    let statusTxt = isVerifiedCh ? 'জয়েন ভেরিফাই সম্পন্ন ✓' : (hasErr ? escHtml(channelErrors[ch.key]) : (isVisited ? 'ওপেন হয়েছে • Verify করুন' : 'জয়েন করা বাধ্যতামূলক'));
    let btnCls = isVerifiedCh ? 'done-btn' : (isVisited ? 'joined-btn' : '');
    let btnTxt = isVerifiedCh ? '<i class="fas fa-check"></i> Joined' : (isVisited ? '<i class="fas fa-up-right-from-square"></i> Re-open' : '<i class="fab fa-telegram"></i> Join');

    const card = document.createElement('div');
    card.className = `force-ch-card ${cardCls}`;
    card.innerHTML = `
      <div class="force-ch-left">
        <div class="force-ch-avatar"><i class="fab fa-telegram-plane"></i></div>
        <div class="force-ch-info"><h4>${escHtml(ch.name)}</h4><span class="force-ch-status">${statusTxt}</span></div>
      </div>
      <button class="btn-join-ch ${btnCls}">${btnTxt}</button>
    `;
    card.querySelector('.btn-join-ch').onclick = () => {
      if (!firstClickTime) firstClickTime = Date.now();
      visitedChannels[ch.key] = true;
      delete channelErrors[ch.key];
      renderForceChannels();
      openExternalLink(ch.link);
    };
    listEl.appendChild(card);
  });

  document.getElementById('force-progress-txt').innerText = `${doneCount} / ${channels.length} Joined`;
}

function showForceJoinGate() {
  if (maxLoaderTimer) { clearTimeout(maxLoaderTimer); maxLoaderTimer = null; }
  if (!evaluateSystemBlockState()) return;
  isForceVerified = false;
  document.getElementById('loader').style.display = 'none';
  document.getElementById('app').style.display = 'none';
  document.getElementById('bottom-nav').style.display = 'none';
  document.getElementById('force-join-screen').classList.add('show');
  renderForceChannels();
}

async function checkForceJoinGateOnBoot() {
  if (!evaluateSystemBlockState()) return;
  const channels = getForceChannelsList();
  if (channels.length === 0) { unlockMainApp(); return; }

  const botToken = String(appState.config.botToken || '').trim();
  const isRealTgUser = tgUser && tgUser.id;

  if (botToken && isRealTgUser) {
    const checksPromise = Promise.all(channels.map(async ch => {
      const chatId = extractChatId(ch);
      if (!chatId) return false;
      const ok = await checkTelegramChannelMember(botToken, chatId, tgUser.id);
      if (ok) visitedChannels[ch.key] = 'verified';
      return ok;
    }));
    const timeoutPromise = new Promise(resolve => setTimeout(() => resolve(null), 900));
    const results = await Promise.race([checksPromise, timeoutPromise]);

    if (Array.isArray(results) && results.every(Boolean)) { unlockMainApp(); return; }
    const savedKeys = appState.user.verifiedChannels || {};
    if (!Array.isArray(results) && channels.every(ch => savedKeys[ch.key] === true)) { unlockMainApp(); return; }
  } else {
    const savedKeys = appState.user.verifiedChannels || {};
    if (channels.every(ch => savedKeys[ch.key] === true)) { unlockMainApp(); return; }
  }

  showForceJoinGate();
}

async function verifyForceChannels() {
  if (!evaluateSystemBlockState()) return;
  const channels = getForceChannelsList();
  if (channels.length === 0) { unlockMainApp(); return; }

  const btn = document.getElementById('btn-verify-channels');
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ভেরিফাই হচ্ছে...';
  channelErrors = {};

  const botToken = String(appState.config.botToken || '').trim();
  const isRealTgUser = tgUser && tgUser.id;

  try {
    let allPassed = true;
    if (botToken && isRealTgUser) {
      const checks = await Promise.all(channels.map(async ch => {
        const chatId = extractChatId(ch);
        if (chatId) {
          const ok = await checkTelegramChannelMember(botToken, chatId, tgUser.id);
          if (ok) { visitedChannels[ch.key] = 'verified'; return true; }
          channelErrors[ch.key] = 'আপনি এই চ্যানেলে জয়েন করেননি!';
          return false;
        }
        if (!visitedChannels[ch.key]) { channelErrors[ch.key] = 'দয়া করে আগে Join বাটনে ক্লিক করুন!'; return false; }
        visitedChannels[ch.key] = 'verified';
        return true;
      }));
      allPassed = checks.every(Boolean);
    } else {
      for (const ch of channels) {
        if (!visitedChannels[ch.key]) { allPassed = false; channelErrors[ch.key] = 'দয়া করে আগে Join বাটনে ক্লিক করুন!'; }
      }
      if (allPassed && (Date.now() - firstClickTime) < 3000) {
        allPassed = false;
        toast('অনুগ্রহ করে চ্যানেলে জয়েন করে ২-৩ সেকেন্ড পর Verify করুন!');
      }
    }

    renderForceChannels();

    if (!allPassed) {
      toast('সবগুলো চ্যানেলে জয়েন না করলে অ্যাপ ওপেন হবে না!');
      if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred('error');
      return;
    }

    const verifiedMap = {};
    channels.forEach(ch => { verifiedMap[ch.key] = true; });
    await fs.collection('users').doc(String(appState.user.id)).update({ verifiedChannels: verifiedMap });

    toast('ভেরিফিকেশন সফল হয়েছে! স্বাগতম!');
    if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
    unlockMainApp();
  } catch (e) {
    toast('ভেরিফাই করতে সমস্যা হয়েছে, আবার চেষ্টা করুন!');
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-check-double"></i> Verify & Open App';
  }
}

function unlockMainApp() {
  if (maxLoaderTimer) { clearTimeout(maxLoaderTimer); maxLoaderTimer = null; }
  isForceVerified = true;
  document.getElementById('loader').style.display = 'none';
  document.getElementById('force-join-screen').classList.remove('show');
  if (!evaluateSystemBlockState()) return;
  document.getElementById('app').style.display = 'block';
  document.getElementById('bottom-nav').style.display = 'flex';
}

function getActiveAdSlots() {
  if (appState.config.adsEnabled === false) return [];
  const raw = appState.config.adSlots;
  if (!raw) return [];
  const list = [];
  if (Array.isArray(raw)) raw.forEach((slot, idx) => { if (slot && slot.network && slot.network !== 'none' && String(slot.id || '').trim() !== '') list.push({ key: String(idx), ...slot }); });
  else Object.keys(raw).forEach(k => { const slot = raw[k]; if (slot && slot.network && slot.network !== 'none' && String(slot.id || '').trim() !== '') list.push({ key: String(k), ...slot }); });
  return list;
}

function loadMonetagScript(zoneId) {
  return new Promise((resolve) => {
    const id = String(zoneId || '').trim();
    if (!id) return resolve(false);
    if (typeof window['show_' + id] === 'function') return resolve(true);
    let existing = document.querySelector(`script[data-zone="${id}"]`);
    if (!existing) {
      existing = document.createElement('script');
      existing.src = 'https://libtl.com/sdk.js';
      existing.setAttribute('data-zone', id);
      existing.setAttribute('data-sdk', 'show_' + id);
      existing.async = true;
      document.head.appendChild(existing);
    }
    let attempts = 0;
    const iv = setInterval(() => {
      attempts++;
      if (typeof window['show_' + id] === 'function') { clearInterval(iv); resolve(true); }
      else if (attempts > 25) { clearInterval(iv); resolve(false); }
    }, 200);
  });
}

function preloadAds() {
  const slots = getActiveAdSlots();
  slots.forEach(slot => {
    if (slot.network === 'monetag' && slot.id) loadMonetagScript(slot.id);
    else if (slot.network === 'adsgram' && !document.getElementById('adsg-script')) {
      const sc = document.createElement('script'); sc.id = 'adsg-script'; sc.src = 'https://sad.adsgram.ai/js/sad.min.js'; document.body.appendChild(sc);
    } else if (slot.network === 'gigapub' && !document.getElementById('giga-script')) {
      const sc = document.createElement('script'); sc.id = 'giga-script'; sc.src = 'https://ad.gigapub.tech/script?id=' + (slot.id || '1'); document.body.appendChild(sc);
    }
  });
}

let isAntiAdSkipActive = false;

async function watchNextAd() {
  if (!isSystemAllowed()) return toast('এই মুহূর্তে কাজ করা সম্ভব নয়!');
  if (isAntiAdSkipActive) return;

  const activeSlots = getActiveAdSlots();
  if (activeSlots.length === 0) return toast('বিজ্ঞাপন সিস্টেম বর্তমানে বন্ধ রয়েছে!');

  const defaultLimit = Number(appState.config.dailyAdLimit || 10);
  const nextSlot = activeSlots.find(s => {
    const lim = Number(s.limit || defaultLimit);
    const done = Number((appState.user.dailyAds && appState.user.dailyAds[s.key]) || 0);
    return done < lim;
  });

  if (!nextSlot) return toast('আজকের সবগুলো অ্যাডের লিমিট সম্পন্ন হয়েছে!');

  const btn = document.getElementById('btn-watch-ad-now');
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading Ad...';
  isAntiAdSkipActive = true;

  const requiredTime = parseInt(appState.config.adDuration || 15);
  const startTime = Date.now();
  let isBackgrounded = false;

  const visibilityHandler = () => { if (document.visibilityState === 'hidden') isBackgrounded = true; };
  document.addEventListener('visibilitychange', visibilityHandler);

  try {
    toast(`অ্যাড লোড হচ্ছে... (কমপক্ষে ${requiredTime} সেঃ দেখুন)`);
    let success = false;

    if (nextSlot.network === 'monetag') {
      const ready = await loadMonetagScript(nextSlot.id);
      if (ready && typeof window['show_' + nextSlot.id] === 'function') {
        await window['show_' + nextSlot.id]({ ymid: String(appState.user.id) });
        success = true;
      } else throw new Error("Ad SDK লোড হয়নি, একটু পর চেষ্টা করুন!");
    } else if (nextSlot.network === 'gigapub') {
      if (typeof window.showGiga === 'function') { await window.showGiga(); success = true; }
      else throw new Error("Please wait, Ad loading...");
    } else if (nextSlot.network === 'adsgram') {
      if (typeof window.Adsgram === 'undefined') throw new Error("Adsgram SDK Not Ready");
      const adCtrl = window.Adsgram.init({ blockId: String(nextSlot.id || '23393') });
      const res = await adCtrl.show();
      if (!res || res.done !== true) throw new Error("Ad Closed");
      success = true;
    }

    const elapsedTime = (Date.now() - startTime) / 1000;
    if (isBackgrounded) throw new Error("Ad Skipped! App backgrounded.");
    if (elapsedTime < requiredTime - 2) throw new Error(`Ad Skipped! কমপক্ষে ${requiredTime} সেঃ দেখুন।`);

    if (success) {
      const r = Number(nextSlot.reward || appState.config.adReward || 0.5);
      const userRef = fs.collection('users').doc(String(appState.user.id));

      await fs.runTransaction(async tx => {
        const doc = await tx.get(userRef);
        if (!doc.exists) return;
        const u = doc.data();
        tx.update(userRef, {
          balance: roundAmt(Number(u.balance || 0) + r),
          totalEarned: roundAmt(Number(u.totalEarned || 0) + r),
          [`dailyAds.${nextSlot.key}`]: Number((u.dailyAds && u.dailyAds[nextSlot.key]) || 0) + 1
        });
      });

      toast('সফল! +' + r + ' ' + (appState.config.currencySymbol || 'TK'));
      if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
    }
  } catch (e) {
    toast(e.message || 'বিজ্ঞাপন দেখা সম্পূর্ণ হয়নি!');
  } finally {
    document.removeEventListener('visibilitychange', visibilityHandler);
    isAntiAdSkipActive = false;
    renderAds();
  }
}

function updateTextElements() {
  const sym = appState.config.currencySymbol || "TK";
  const refBonus = Number(appState.config.refBonus || 5);
  const totalRefs = Number(appState.user.referrals || 0);

  document.getElementById('u-bal').innerText = Number(appState.user.balance || 0).toFixed(2);
  document.getElementById('wd-bal-txt').innerText = formatCurr(appState.user.balance || 0, sym);
  document.getElementById('lb-my-bal').innerText = formatCurr(appState.user.balance || 0, sym);

  document.getElementById('ref-hero-headline').innerText = `Invite & Earn ${formatCurr(refBonus, sym)}`;
  document.getElementById('ref-stat-count').innerText = totalRefs;
  document.getElementById('ref-stat-earned').innerText = formatCurr(totalRefs * refBonus, sym);
  document.getElementById('home-ref-sub').innerText = `+${refBonus} ${sym} / রেফার`;

  document.querySelectorAll('.currency').forEach(el => el.innerText = sym);
  document.getElementById('ref-link-text').innerText = getRefLink();
  document.getElementById('wd-notice').innerText = appState.config.withdrawNotice || `Minimum withdraw: ${appState.config.minWithdraw || 10} ${sym}`;

  loadPaymentMethods();
  if (cachedWithdrawHistory.length > 0) renderWithdrawHistoryList(cachedWithdrawHistory);
}

function renderAds() {
  const activeSlots = getActiveAdSlots();
  const defaultLimit = Number(appState.config.dailyAdLimit || 10);
  const defaultReward = Number(appState.config.adReward || 0.5);
  const sym = appState.config.currencySymbol || "TK";

  const btn = document.getElementById('btn-watch-ad-now');
  const statusTxt = document.getElementById('ads-slot-status-txt');

  if (activeSlots.length === 0) {
    document.getElementById('u-ads-today').innerText = '0';
    document.getElementById('ads-hero-watched').innerText = '0 / 0';
    document.getElementById('home-ads-pill').innerText = 'বর্তমানে অ্যাড বন্ধ রয়েছে';
    document.getElementById('ads-pct-text').innerText = '0% Completed';
    document.getElementById('ads-progress-fill').style.width = '0%';
    document.getElementById('ads-boy-walker').style.left = '9%';
    document.getElementById('ads-reward-val').innerText = formatCurr(defaultReward, sym);
    document.getElementById('ads-limit-val').innerText = '0 / 0';
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-circle-pause"></i> Ads Currently Paused';
    statusTxt.innerText = 'অ্যাডমিন নতুন অ্যাড স্লট চালু করলে এখানে দেখতে পাবেন।';
    return;
  }

  let totalWatched = 0;
  let totalCapacity = 0;
  let nextReward = defaultReward;
  let foundNext = false;

  activeSlots.forEach(slot => {
    const lim = Number(slot.limit || defaultLimit);
    const done = Math.min(lim, Number((appState.user.dailyAds && appState.user.dailyAds[slot.key]) || 0));
    totalWatched += done;
    totalCapacity += lim;
    if (!foundNext && done < lim) { nextReward = Number(slot.reward || defaultReward); foundNext = true; }
  });

  const pct = totalCapacity > 0 ? Math.min(100, Math.round((totalWatched / totalCapacity) * 100)) : 0;
  const boyLeft = 9 + (pct / 100) * 65;

  document.getElementById('u-ads-today').innerText = `${totalWatched} / ${totalCapacity}`;
  document.getElementById('ads-hero-watched').innerText = `${totalWatched} / ${totalCapacity}`;
  document.getElementById('home-ads-pill').innerText = `${totalWatched} / ${totalCapacity} Watched • +${nextReward} ${sym}`;
  document.getElementById('ads-pct-text').innerText = `${pct}% Completed`;
  document.getElementById('ads-progress-fill').style.width = `${pct}%`;
  document.getElementById('ads-boy-walker').style.left = `${boyLeft}%`;
  document.getElementById('ads-reward-val').innerText = formatCurr(nextReward, sym);
  document.getElementById('ads-limit-val').innerText = `${totalWatched} / ${totalCapacity}`;

  if (!foundNext) {
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-circle-check"></i> Daily Limit Completed';
    statusTxt.innerText = 'আজকের সবগুলো অ্যাড দেখা সম্পন্ন হয়েছে! আগামীকাল আবার চেষ্টা করুন।';
  } else if (!isAntiAdSkipActive) {
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-circle-play"></i> Watch Ad Now';
    statusTxt.innerText = `সক্রিয় অ্যাড স্লট: ${activeSlots.length}টি • সম্পূর্ণ দেখলেই রিওয়ার্ড পাবেন`;
  }
}

let activeTaskTimers = {};

function getTaskCompletedCount(taskId, taskObj) {
  const fromCfg = Number((taskObj && taskObj.completedCount) || 0);
  const fromCol = Number((appState.taskCounts && appState.taskCounts[taskId]) || 0);
  return Math.max(fromCfg, fromCol);
}

function isTaskCompletedByUser(taskId, taskObj) {
  const type = (taskObj && taskObj.type === 'daily') ? 'daily' : 'onetime';
  if (type === 'daily') return !!(appState.user.dailyTaskHistory && appState.user.dailyTaskHistory[taskId] === todayStr());
  return !!(appState.user.taskHistory && appState.user.taskHistory[taskId] === true);
}

function extractTaskChatId(t) {
  if (t && t.chatId && String(t.chatId).trim() !== '') {
    let id = String(t.chatId).trim();
    if (!id.startsWith('@') && !id.startsWith('-')) id = '@' + id;
    return id;
  }
  const url = String((t && t.url) || '').trim();
  const match = url.match(/^https?:\/\/(?:t\.me|telegram\.me)\/([a-zA-Z0-9_]{4,})\/?$/i);
  if (match && match[1] && !match[1].startsWith('joinchat') && !match[1].toLowerCase().endsWith('bot')) return '@' + match[1];
  return null;
}

function isTelegramVerifyTask(t) {
  if (!t) return false;
  if (t.verifyType === 'web') return false;
  if (t.verifyType === 'tg_join') return true;
  if (t.chatId && String(t.chatId).trim() !== '') return true;
  return Boolean(extractTaskChatId(t));
}

function renderTasks() {
  const el = document.getElementById('task-area');
  const tasks = appState.config.webTasks || {};
  const sym = appState.config.currencySymbol || "TK";
  const allKeys = Object.keys(tasks).filter(k => tasks[k] && tasks[k].name);

  let availableCount = 0;
  allKeys.forEach(k => {
    const t = tasks[k];
    const isDone = isTaskCompletedByUser(k, t);
    const maxLimit = Number(t.maxLimit || t.limit || t.maxUsers || 0);
    const completedCount = getTaskCompletedCount(k, t);
    const isFull = maxLimit > 0 && completedCount >= maxLimit;
    if (!isDone && !isFull) availableCount++;
  });

  document.getElementById('task-remaining-badge').innerText = `${availableCount}টি বাকি`;
  document.getElementById('home-tasks-pill').innerText = `${availableCount}টি টাস্ক বাকি`;

  allKeys.sort((a, b) => Number(isTaskCompletedByUser(a, tasks[a])) - Number(isTaskCompletedByUser(b, tasks[b])));

  if (allKeys.length === 0) {
    el.innerHTML = '<div style="text-align:center; padding:28px; color:var(--muted); background:var(--surface); border-radius:20px; border:2px solid #fff; box-shadow:var(--clay-card); font-weight:700;">বর্তমানে কোনো টাস্ক নেই।</div>';
    return;
  }

  el.innerHTML = '';

  allKeys.forEach(k => {
    const t = tasks[k];
    const taskType = (t.type === 'daily') ? 'daily' : 'onetime';
    const isTgTask = isTelegramVerifyTask(t);
    const isDone = isTaskCompletedByUser(k, t);
    const maxLimit = Number(t.maxLimit || t.limit || t.maxUsers || 0);
    const completedCount = getTaskCompletedCount(k, t);
    const isFull = maxLimit > 0 && completedCount >= maxLimit;
    const pct = maxLimit > 0 ? Math.min(100, Math.round((completedCount / maxLimit) * 100)) : 100;
    const remaining = maxLimit > 0 ? Math.max(0, maxLimit - completedCount) : 0;

    let btnHtml = '';
    if (isDone) btnHtml = `<button class="btn-act btn-completed" disabled>সম্পন্ন ✓</button>`;
    else if (isFull) btnHtml = `<button class="btn-act btn-full" disabled>পূর্ণ হয়েছে</button>`;
    else if (activeTaskTimers[k] === 'verifying') btnHtml = `<button id="btn-${k}" class="btn-act btn-wait" disabled><i class="fas fa-spinner fa-spin"></i> যাচাই...</button>`;
    else if (activeTaskTimers[k] === 'ready') {
      if (isTgTask) btnHtml = `<button id="btn-${k}" class="btn-act btn-claim" onclick="verifyAndClaimTask('${k}')">Verify ✓</button>`;
      else btnHtml = `<button id="btn-${k}" class="btn-act btn-claim" onclick="claimTask('${k}')">ক্লেইম 🎁</button>`;
    } else if (typeof activeTaskTimers[k] === 'number') btnHtml = `<button id="btn-${k}" class="btn-act btn-wait" disabled>${activeTaskTimers[k]}s</button>`;
    else btnHtml = `<button id="btn-${k}" class="btn-act btn-start" onclick="runTask('${k}')">শুরু করুন</button>`;

    const leftStatusHtml = isFull
      ? `<span class="meta-left-dot full-dot"><span class="dot-circle"></span> লিমিট পূর্ণ হয়েছে</span>`
      : (maxLimit > 0 ? `<span class="meta-left-dot"><span class="dot-circle"></span> খালি আছে (${remaining} জন বাকি)</span>` : `<span class="meta-left-dot"><span class="dot-circle"></span> খালি আছে (আনলিমিটেড)</span>`);

    const rightCountHtml = maxLimit > 0 ? `<span class="meta-right-count">সম্পন্ন: ${completedCount}/${maxLimit} জন (${pct}%)</span>` : `<span class="meta-right-count">সম্পন্ন: ${completedCount} জন</span>`;
    const typePill = taskType === 'daily' ? `<span class="task-type-pill type-daily">Daily</span>` : `<span class="task-type-pill type-onetime">One-Time</span>`;
    const tgPill = isTgTask ? `<span class="task-type-pill" style="background:var(--blue-tint); color:var(--blue);"><i class="fab fa-telegram-plane"></i> Join Verify</span>` : '';

    el.innerHTML += `
      <div class="task-card">
        <div class="task-top">
          <div class="task-left">
            <img src="${escHtml(t.icon || 'https://cdn-icons-png.flaticon.com/512/2111/2111646.png')}" class="task-icon" onerror="this.src='https://cdn-icons-png.flaticon.com/512/2111/2111646.png'">
            <div class="task-info">
              <h4>${escHtml(t.name)}</h4>
              <div class="task-sub-badges">
                <span class="task-reward-txt">+ ${Number(t.reward || 0).toFixed(2)} ${escHtml(sym)}</span>
                ${typePill}${tgPill}
              </div>
            </div>
          </div>
          ${btnHtml}
        </div>
        <div class="task-meta">
          <div class="task-meta-top">${leftStatusHtml}${rightCountHtml}</div>
          <div class="task-bar-bg"><div class="task-bar-fill" style="width:${pct}%"></div></div>
        </div>
      </div>`;
  });
}

function runTask(id) {
  if (!isSystemAllowed()) return toast('এই মুহূর্তে কাজ করা সম্ভব নয়!');
  if (typeof activeTaskTimers[id] === 'number' || activeTaskTimers[id] === 'verifying') return;
  const t = appState.config.webTasks[id];
  if (!t) return;
  if (isTaskCompletedByUser(id, t)) return toast(t.type === 'daily' ? 'আজকের এই ডেইলি টাস্কটি ইতিমধ্যে সম্পন্ন করেছেন!' : 'আপনি এই ওয়ান-টাইম টাস্কটি একবার সম্পন্ন করেছেন!');

  const maxLimit = Number(t.maxLimit || t.limit || t.maxUsers || 0);
  if (maxLimit > 0 && getTaskCompletedCount(id, t) >= maxLimit) return toast('দুঃখিত, এই টাস্কটির মেম্বার লিমিট পূর্ণ হয়ে গেছে!');

  const isTgTask = isTelegramVerifyTask(t);
  openExternalLink(t.url);

  let s = Math.max(1, parseInt(t.duration || appState.config.taskDuration || 15));
  activeTaskTimers[id] = s;
  const btn = document.getElementById('btn-' + id);
  if (btn) { btn.className = 'btn-act btn-wait'; btn.disabled = true; btn.innerText = s + 's'; }

  const iv = setInterval(() => {
    s--;
    const liveBtn = document.getElementById('btn-' + id);
    if (s < 0) {
      clearInterval(iv);
      activeTaskTimers[id] = 'ready';
      if (liveBtn) {
        liveBtn.className = 'btn-act btn-claim';
        liveBtn.disabled = false;
        if (isTgTask) { liveBtn.innerText = 'Verify ✓'; liveBtn.onclick = () => verifyAndClaimTask(id); }
        else { liveBtn.innerText = 'ক্লেইম 🎁'; liveBtn.onclick = () => claimTask(id); }
      }
    } else {
      activeTaskTimers[id] = s;
      if (liveBtn) liveBtn.innerText = s + 's';
    }
  }, 1000);
}

async function verifyAndClaimTask(id) {
  if (!isSystemAllowed()) return toast('এই মুহূর্তে কাজ করা সম্ভব নয়!');
  if (taskClaimLocks[id] || activeTaskTimers[id] === 'verifying') return;

  const t = appState.config.webTasks[id];
  if (!t) return toast('টাস্কটি আর উপলব্ধ নেই!');
  if (isTaskCompletedByUser(id, t)) return toast('এই টাস্কটি আগেই সম্পন্ন হয়েছে!');

  const botToken = String(appState.config.botToken || '').trim();
  const chatId = extractTaskChatId(t);
  const uid = (tgUser && tgUser.id) ? String(tgUser.id) : String(appState.user.id || '');

  if (!botToken) return toast('ভেরিফিকেশনের জন্য অ্যাডমিন প্যানেলে Bot Token সেট করুন!');
  if (!chatId || !uid) return toast('চ্যানেল/গ্রুপের Chat ID পাওয়া যায়নি!');

  activeTaskTimers[id] = 'verifying';
  const btn = document.getElementById('btn-' + id);
  if (btn) { btn.className = 'btn-act btn-wait'; btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> যাচাই...'; }

  try {
    const check = await checkTelegramChannelMemberDetailed(botToken, chatId, uid);
    if (!check.ok) {
      activeTaskTimers[id] = 'ready';
      if (String(check.error || '').toLowerCase().includes('inaccessible') || String(check.error || '').toLowerCase().includes('chat not found')) {
        toast('ভেরিফাই ব্যর্থ! বটটি চ্যানেল/গ্রুপের Admin নয় বা Chat ID ভুল।');
      } else {
        toast('ভেরিফাই করা যায়নি! আগে চ্যানেল/গ্রুপে জয়েন করে আবার Verify করুন।');
      }
      if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred('error');
      renderTasks();
      return;
    }

    if (!check.isMember) {
      activeTaskTimers[id] = 'ready';
      toast('আপনি এখনো এই চ্যানেল/গ্রুপে জয়েন করেননি! আগে জয়েন করে Verify করুন।');
      if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred('error');
      renderTasks();
      return;
    }

    await claimTask(id, true);
  } catch (e) {
    activeTaskTimers[id] = 'ready';
    toast('ভেরিফাই করতে সমস্যা হয়েছে! আবার চেষ্টা করুন।');
    renderTasks();
  }
}

async function claimTask(id, fromVerify) {
  if (!isSystemAllowed()) return toast('এই মুহূর্তে কাজ করা সম্ভব নয়!');
  if (taskClaimLocks[id]) return;
  taskClaimLocks[id] = true;

  const btn = document.getElementById('btn-' + id);
  if (btn && !fromVerify) { btn.disabled = true; btn.innerText = '...'; }

  try {
    const userRef = fs.collection('users').doc(String(appState.user.id));
    const taskCountRef = fs.collection('taskCounts').doc(String(id));
    const today = todayStr();
    const sym = appState.config.currencySymbol || 'TK';
    let claimedReward = 0;

    await fs.runTransaction(async tx => {
      const cfgSnap = await tx.get(SETTINGS_DOC);
      const userSnap = await tx.get(userRef);
      const countSnap = await tx.get(taskCountRef);

      if (!cfgSnap.exists) throw new Error('টাস্কটি আর উপলব্ধ নেই!');
      const cfg = cfgSnap.data();
      const t = (cfg.webTasks && cfg.webTasks[id]) ? cfg.webTasks[id] : null;
      if (!t) throw new Error('টাস্কটি আর উপলব্ধ নেই!');
      if (!userSnap.exists) throw new Error('ইউজার ডেটা পাওয়া যায়নি!');

      const u = userSnap.data();
      const isDaily = (t.type === 'daily');

      if (isDaily) {
        if (u.dailyTaskHistory && u.dailyTaskHistory[id] === today) throw new Error('আজকের এই ডেইলি টাস্কটি আগেই ক্লেইম করা হয়েছে!');
      } else {
        if (u.taskHistory && u.taskHistory[id] === true) throw new Error('আপনি ইতিমধ্যে এই ওয়ান-টাইম টাস্কটি সম্পন্ন করেছেন!');
      }

      const baseCount = Number(t.completedCount || 0);
      const colCount = countSnap.exists ? Number((countSnap.data() && countSnap.data().count) || 0) : 0;
      const curCount = Math.max(baseCount, colCount);
      const curMax = Number(t.maxLimit || t.limit || t.maxUsers || 0);
      if (curMax > 0 && curCount >= curMax) throw new Error('দুঃখিত! এই টাস্কটির লিমিট পূর্ণ হয়ে গেছে।');

      const reward = Number(t.reward || 0);
      claimedReward = reward;

      if (countSnap.exists) tx.update(taskCountRef, { count: curCount + 1 });
      else tx.set(taskCountRef, { count: curCount + 1 });

      const userUpd = { balance: roundAmt(Number(u.balance || 0) + reward), totalEarned: roundAmt(Number(u.totalEarned || 0) + reward) };
      if (isDaily) userUpd[`dailyTaskHistory.${id}`] = today;
      else userUpd[`taskHistory.${id}`] = true;

      tx.update(userRef, userUpd);
    });

    delete activeTaskTimers[id];
    toast(fromVerify ? `ভেরিফাই সফল! +${claimedReward} ${sym}` : `টাস্ক সফল! +${claimedReward} ${sym}`);
    if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
  } catch (e) {
    delete activeTaskTimers[id];
    toast(e.message || 'ক্লেইম করতে সমস্যা হয়েছে!');
    renderTasks();
  } finally {
    taskClaimLocks[id] = false;
  }
}

function getConfiguredPaymentMethods() {
  const methods = [];
  if (appState.config.paymentMethodsList && Object.keys(appState.config.paymentMethodsList).length > 0) {
    Object.keys(appState.config.paymentMethodsList).forEach(k => {
      const pm = appState.config.paymentMethodsList[k];
      if (pm && pm.name) methods.push({ name: pm.name, image: pm.image || 'https://cdn-icons-png.flaticon.com/512/888/888870.png', minWithdraw: Number(pm.minWithdraw || appState.config.minWithdraw || 10), maxWithdraw: Number(pm.maxWithdraw || 0) });
    });
  } else if (appState.config.paymentMethods && appState.config.paymentMethods.length > 0) {
    appState.config.paymentMethods.forEach(m => methods.push({ name: m, image: 'https://cdn-icons-png.flaticon.com/512/888/888870.png', minWithdraw: Number(appState.config.minWithdraw || 10), maxWithdraw: 0 }));
  }
  return methods;
}

function loadPaymentMethods() {
  const container = document.getElementById('pm-grid-container');
  const sym = appState.config.currencySymbol || "TK";
  const currentSelected = document.getElementById('wd-method').value;
  container.innerHTML = '';

  const methods = getConfiguredPaymentMethods();
  if (methods.length === 0) { container.innerHTML = '<p style="font-size:0.85rem; color:var(--muted); grid-column:span 2;">No payment methods available.</p>'; return; }

  let matchedIndex = methods.findIndex(m => m.name === currentSelected);
  if (matchedIndex === -1) matchedIndex = 0;

  methods.forEach((pm, idx) => {
    const isActive = idx === matchedIndex;
    const maxTxt = pm.maxWithdraw > 0 ? `${pm.maxWithdraw}` : '∞';
    const card = document.createElement('div');
    card.className = `pm-card ${isActive ? 'active' : ''}`;
    card.innerHTML = `<img src="${escHtml(pm.image)}" onerror="this.src='https://cdn-icons-png.flaticon.com/512/888/888870.png'"><span>${escHtml(pm.name)}</span><small>Min ${pm.minWithdraw} • Max ${maxTxt} ${escHtml(sym)}</small>`;
    card.onclick = () => selectPaymentMethod(card, pm, sym);
    container.appendChild(card);
    if (isActive) applyMethodLimits(pm, sym);
  });
}

function selectPaymentMethod(cardEl, pm, sym) {
  document.querySelectorAll('.pm-card').forEach(c => c.classList.remove('active'));
  cardEl.classList.add('active');
  applyMethodLimits(pm, sym);
}

function applyMethodLimits(pm, sym) {
  document.getElementById('wd-method').value = pm.name;
  selectedMinWd = Number(pm.minWithdraw || appState.config.minWithdraw || 10);
  selectedMaxWd = Number(pm.maxWithdraw || 0);
  document.getElementById('wd-amount-lbl').innerText = `Amount (${sym})`;
  document.getElementById('wd-amount').placeholder = `Min ${selectedMinWd}${selectedMaxWd > 0 ? ' - Max ' + selectedMaxWd : ''}`;
}

async function requestWithdraw() {
  if (!isSystemAllowed()) return toast('এই মুহূর্তে উইথড্র করা সম্ভব নয়!');
  const method = document.getElementById('wd-method').value;
  const account = document.getElementById('wd-account').value.trim();
  const amount = roundAmt(Number(document.getElementById('wd-amount').value));
  const sym = appState.config.currencySymbol || 'TK';
  const minWd = selectedMinWd || Number(appState.config.minWithdraw || 10);
  const maxWd = selectedMaxWd || 0;

  if (!method || !account || !isFinite(amount) || amount <= 0) return toast('সবগুলো ঘর সঠিকভাবে পূরণ করুন');
  if (amount < minWd) return toast(`${method}-এর সর্বনিম্ন উইথড্র ${minWd} ${sym}`);
  if (maxWd > 0 && amount > maxWd) return toast(`${method}-এর সর্বোচ্চ উইথড্র ${maxWd} ${sym}`);
  if (amount > Number(appState.user.balance || 0)) return toast('আপনার পর্যাপ্ত ব্যালেন্স নেই!');

  const btn = document.getElementById('btn-wd-submit');
  btn.disabled = true;

  try {
    const userRef = fs.collection('users').doc(String(appState.user.id));
    const uname = appState.user.name || (tgUser && tgUser.first_name) || 'User';
    const wdId = 'WD' + Date.now();
    let prevBal = 0;
    let remainingBal = 0;

    await fs.runTransaction(async tx => {
      const uSnap = await tx.get(userRef);
      if (!uSnap.exists) throw new Error('ইউজার পাওয়া যায়নি!');
      const u = uSnap.data();
      if (u.banned === true) throw new Error('আপনার অ্যাকাউন্টটি ব্যান করা হয়েছে!');
      prevBal = Number(u.balance || 0);
      if (prevBal < amount) throw new Error('আপনার পর্যাপ্ত ব্যালেন্স নেই!');
      remainingBal = roundAmt(prevBal - amount);

      tx.update(userRef, { balance: remainingBal });
      tx.set(fs.collection('withdrawals').doc(wdId), { userId: String(appState.user.id), userName: uname, method, account, amount, status: 'pending', timestamp: Date.now() });
    });

    notifyAdminViaBot({ userName: uname, userId: appState.user.id, method, account, amount, sym, remainingBal, prevBal, wdId });

    document.getElementById('wd-account').value = '';
    document.getElementById('wd-amount').value = '';
    toast('উইথড্র রিকুয়েস্ট সফলভাবে পাঠানো হয়েছে!');
    if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
    loadWithdrawHistory();
  } catch (e) {
    toast(e.message || 'রিকুয়েস্ট পাঠাতে সমস্যা হয়েছে!');
  } finally {
    btn.disabled = false;
  }
}

function renderWithdrawHistoryList(items) {
  const el = document.getElementById('wd-history-list');
  if (!el) return;
  const sym = appState.config.currencySymbol || 'TK';
  const configuredMethods = getConfiguredPaymentMethods();

  if (items.length === 0) {
    el.innerHTML = '<p style="text-align:center; font-size:0.84rem; color:var(--muted); padding:14px;">এখনো কোনো উত্তোলন হিস্ট্রি নেই।</p>';
    return;
  }

  const sorted = [...items].sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
  el.innerHTML = '';
  sorted.forEach(w => {
    const date = new Date(w.timestamp || Date.now()).toLocaleDateString();
    const badgeClass = w.status === 'approved' ? 'badge-approved' : (w.status === 'rejected' ? 'badge-rejected' : 'badge-pending');
    const statusText = w.status === 'approved' ? 'Approved' : (w.status === 'rejected' ? 'Rejected' : 'Pending');
    const pmMatch = configuredMethods.find(m => m.name.toLowerCase() === String(w.method || '').toLowerCase());
    const methodImg = pmMatch ? pmMatch.image : 'https://cdn-icons-png.flaticon.com/512/888/888870.png';

    el.innerHTML += `
      <div class="history-item">
        <div class="history-left-wrap">
          <img src="${escHtml(methodImg)}" class="history-method-icon" onerror="this.src='https://cdn-icons-png.flaticon.com/512/888/888870.png'">
          <div class="history-left"><b>${escHtml(w.method || 'Method')}</b><small>${escHtml(w.account)} • ${date}</small></div>
        </div>
        <div class="history-right"><span class="history-amt">-${w.amount} ${escHtml(sym)}</span><span class="status-badge ${badgeClass}">${statusText}</span></div>
      </div>`;
  });
}

function loadWithdrawHistory() {
  if (!appState.user || !appState.user.id || historyUnsubscribe) return;
  historyUnsubscribe = fs.collection('withdrawals').where('userId', '==', String(appState.user.id)).limit(50).onSnapshot(snap => {
    const arr = [];
    snap.forEach(doc => arr.push({ key: doc.id, ...doc.data() }));
    cachedWithdrawHistory = arr;
    renderWithdrawHistoryList(arr);
  }, () => {});
}

function getRefLink() { return `https://t.me/${String(appState.config.botUsername || "bot").replace(/^@+/, '')}/app?startapp=${appState.user.id}`; }
function copyLink() { copyTextSafe(getRefLink(), 'রেফার লিংক কপি হয়েছে!'); }
function shareLink() { openExternalLink(`https://t.me/share/url?url=${encodeURIComponent(getRefLink())}&text=${encodeURIComponent('Join now and start earning!')}`); }
function openTutorial() { if (appState.config.tutorialLink) openExternalLink(appState.config.tutorialLink); else toast('টিউটোরিয়াল লিংক যুক্ত করা হয়নি'); }
function openSupport() { if (appState.config.supportLink) openExternalLink(appState.config.supportLink); else toast('সাপোর্ট লিংক যুক্ত করা হয়নি'); }

async function loadLeaderboard() {
  const sym = appState.config.currencySymbol || "TK";
  try {
    const snap = await fs.collection('users').where('balance', '>', 0).orderBy('balance', 'desc').limit(10).get();
    const users = [];
    snap.forEach(doc => users.push(doc.data()));

    let p1 = '', p2 = '', p3 = '', listHtml = '';
    users.forEach((u, i) => {
      const pic = escHtml(u.photo || 'https://via.placeholder.com/100');
      const name = escHtml(u.name ? u.name.substring(0, 10) : 'User');
      const bal = Number(u.balance || 0).toFixed(2);
      const refs = u.referrals || 0;
      const safeImg = `onerror="this.src='https://via.placeholder.com/100'"`;
      const statsHtml = `<div class="rank-stats-col"><div class="rank-badge badge-bal">${bal} ${escHtml(sym)}</div><div class="rank-badge badge-ref"><i class="fas fa-users"></i> ${refs} Refs</div></div>`;

      if (i === 0) p1 = `<div class="podium-item rank-1"><i class="fas fa-crown crown"></i><img src="${pic}" class="podium-img" ${safeImg}><div class="rank-name">${name}</div>${statsHtml}</div>`;
      else if (i === 1) p2 = `<div class="podium-item rank-2"><i class="fas fa-crown crown"></i><img src="${pic}" class="podium-img" ${safeImg}><div class="rank-name">${name}</div>${statsHtml}</div>`;
      else if (i === 2) p3 = `<div class="podium-item rank-3"><i class="fas fa-crown crown"></i><img src="${pic}" class="podium-img" ${safeImg}><div class="rank-name">${name}</div>${statsHtml}</div>`;
      else listHtml += `<div class="leader-row"><div class="leader-left"><div class="rank-num">#${i + 1}</div><img src="${pic}" ${safeImg}><span>${name}</span></div><div class="leader-right-stats"><span class="leader-right-bal">${bal} ${escHtml(sym)}</span><span class="leader-right-ref"><i class="fas fa-users"></i> ${refs} Refs</span></div></div>`;
    });

    document.getElementById('podium-area').innerHTML = p2 + p1 + p3;
    document.getElementById('leader-list-area').innerHTML = listHtml || '<p style="text-align:center; color:var(--muted); font-size:0.85rem;">আরও ইউজার নেই</p>';
  } catch (e) {
    toast('লিডারবোর্ড লোড করতে সমস্যা হয়েছে');
  }
}

window.onload = async () => {
  tgUser = resolveTelegramUser();
  if (!tgUser) {
    document.getElementById('loader').style.display = 'none';
    document.getElementById('app').style.display = 'none';
    document.getElementById('bottom-nav').style.display = 'none';
    document.getElementById('telegram-only-screen').classList.add('show');
    SETTINGS_DOC.get().then(s => { if (s.exists) appState.config = s.data(); }).catch(() => {});
    return;
  }

  const uid = String(tgUser.id);
  document.getElementById('u-name').innerText = tgUser.first_name || 'User';
  document.getElementById('u-id').innerText = 'ID: ' + uid;
  if (tgUser.photo_url) document.getElementById('u-img').src = tgUser.photo_url;

  maxLoaderTimer = setTimeout(() => {
    if (!isBooted) {
      isBooted = true;
      if (!evaluateSystemBlockState()) return;
      if (!isConfigLoaded) {
        document.getElementById('loader').style.display = 'none';
        document.getElementById('app').style.display = 'block';
        document.getElementById('bottom-nav').style.display = 'flex';
        return;
      }
      const channels = getForceChannelsList();
      const savedKeys = (appState.user && appState.user.verifiedChannels) || {};
      const allSaved = channels.length === 0 || channels.every(ch => savedKeys[ch.key] === true);
      if (allSaved) unlockMainApp();
      else showForceJoinGate();
    }
  }, 1850);

  try {
    fs.collection('taskCounts').onSnapshot(snap => {
      const counts = {};
      snap.forEach(doc => { counts[doc.id] = Number((doc.data() && doc.data().count) || 0); });
      appState.taskCounts = counts;
      if (isBooted) renderTasks();
    }, () => {});

    SETTINGS_DOC.onSnapshot(snap => {
      if (snap.exists) {
        isConfigLoaded = true;
        appState.config = snap.data();
        applyLoaderBotLogo(appState.config);
        preloadAds();
        if (isBooted) {
          if (!evaluateSystemBlockState()) return;
          updateTextElements(); renderAds(); renderTasks();
          if (!isForceVerified && getForceChannelsList().length > 0) {
            checkForceJoinGateOnBoot();
          }
        }
      }
    }, () => {});

    const userRef = fs.collection('users').doc(uid);
    const [cfgSnap, userSnap] = await Promise.all([SETTINGS_DOC.get().catch(() => null), userRef.get().catch(() => null)]);

    if (cfgSnap && cfgSnap.exists) {
      isConfigLoaded = true;
      appState.config = cfgSnap.data();
      applyLoaderBotLogo(appState.config);
      preloadAds();
    }
    const today = todayStr();

    if (userSnap && !userSnap.exists) {
      appState.user = { id: uid, name: tgUser.first_name || 'User', photo: tgUser.photo_url || '', balance: 0, totalEarned: 0, referrals: 0, banned: false, dailyAds: {}, taskHistory: {}, dailyTaskHistory: {}, verifiedChannels: {}, lastActive: today, createdAt: Date.now() };
      await userRef.set(appState.user);

      let refBy = (tg && tg.initDataUnsafe && tg.initDataUnsafe.start_param) ? tg.initDataUnsafe.start_param : null;
      if (!refBy) { const urlParams = new URLSearchParams(window.location.search); refBy = urlParams.get('tgWebAppStartParam') || urlParams.get('startapp'); }
      if (refBy && String(refBy) !== uid) {
        const rBonus = Number(appState.config.refBonus || 5);
        const refUserDoc = fs.collection('users').doc(String(refBy));
        fs.runTransaction(async tx => {
          const rSnap = await tx.get(refUserDoc);
          if (!rSnap.exists) return;
          const r = rSnap.data();
          tx.update(refUserDoc, { referrals: Number(r.referrals || 0) + 1, balance: roundAmt(Number(r.balance || 0) + rBonus), totalEarned: roundAmt(Number(r.totalEarned || 0) + rBonus) });
        }).catch(() => {});
      }
    }

    userRef.onSnapshot(async liveSnap => {
      if (liveSnap.exists) {
        appState.user = liveSnap.data();
        if (!appState.user.dailyAds) appState.user.dailyAds = {};
        if (!appState.user.taskHistory) appState.user.taskHistory = {};
        if (!appState.user.dailyTaskHistory) appState.user.dailyTaskHistory = {};

        if (appState.user.lastActive !== today && appState.user.banned !== true && !(appState.config && appState.config.maintenanceMode === true)) {
          userRef.update({ dailyAds: {}, dailyTaskHistory: {}, lastActive: today }).catch(() => {});
          appState.user.dailyAds = {};
          appState.user.dailyTaskHistory = {};
        }

        updateTextElements(); renderAds(); renderTasks();

        if (!isBooted) {
          isBooted = true;
          await checkForceJoinGateOnBoot();
        } else {
          evaluateSystemBlockState();
        }
      }
    }, () => {
      if (!isBooted) { document.getElementById('loader-sub-txt').innerText = 'সার্ভার সংযোগে সমস্যা হয়েছে! একটু পর চেষ্টা করুন।'; toast('ডাটাবেজ পারমিশন বা নেটওয়ার্ক সমস্যা!'); }
    });
  } catch (err) {
    if (!isBooted) { document.getElementById('loader-sub-txt').innerText = 'সার্ভার সংযোগে সমস্যা হয়েছে! Firestore Rules চেক করুন।'; toast('অ্যাপ লোড হতে সমস্যা হয়েছে!'); }
  }
};