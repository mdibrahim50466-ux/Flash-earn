(function mountNionAdminShell() {
  const adminMount = document.getElementById('admin-root');
  if (!adminMount) return;
  adminMount.outerHTML = `
  <div id="toast" class="toast">Saved!</div>

  <div id="login-screen">
    <div class="login-card">
      <div class="login-icon-wrap"><span class="ico-box p-blue"><i class="fas fa-user-shield"></i></span></div>
      <div class="login-title">Admin Worker Login</div>
      <div class="login-sub">এডমিন ইমেইল এবং পাসওয়ার্ড দিয়ে লগইন করুন</div>
      <div id="login-error" class="login-err"></div>
      <div class="form-group">
        <label><i class="fas fa-envelope" style="color:var(--blue); margin-right:5px;"></i> Admin Email</label>
        <input type="email" id="login-email" placeholder="admin@example.com">
      </div>
      <div class="form-group" style="margin-bottom:18px;">
        <label><i class="fas fa-lock" style="color:var(--blue); margin-right:5px;"></i> Password</label>
        <input type="password" id="login-password" placeholder="••••••••" onkeydown="if(event.key==='Enter')loginAdmin()">
      </div>
      <button id="login-btn" class="btn" onclick="loginAdmin()"><i class="fas fa-right-to-bracket"></i> Sign In</button>
    </div>
  </div>

  <div id="admin-app-root">
    <div id="drawer-backdrop" class="drawer-backdrop" onclick="toggleDrawer(false)"></div>

    <aside id="sidebar-drawer" class="sidebar-drawer">
      <div>
        <div class="drawer-hero-card">
          <div class="drawer-hero-icon"><i class="fas fa-user-shield"></i></div>
          <h3>Admin Worker</h3>
          <p id="admin-logged-email">Control & Management Center</p>
        </div>

        <div class="drawer-menu-list">
          <div class="drawer-item active" data-view="dashboard" onclick="openView('dashboard', 'Dashboard')">
            <div class="drawer-item-left"><span class="ico-box sm p-blue"><i class="fas fa-chart-pie"></i></span><span>Dashboard</span></div>
          </div>
          <div class="drawer-item" data-view="users" onclick="openView('users', 'Users')">
            <div class="drawer-item-left"><span class="ico-box sm p-indigo"><i class="fas fa-users"></i></span><span>Users</span></div>
            <span class="drawer-badge" id="nav-badge-users">0</span>
          </div>
          <div class="drawer-item" data-view="withdrawals" onclick="openView('withdrawals', 'Withdrawals')">
            <div class="drawer-item-left"><span class="ico-box sm p-green"><i class="fas fa-wallet"></i></span><span>Withdrawals</span></div>
            <span class="drawer-badge" id="nav-badge-wd">0</span>
          </div>
          <div class="drawer-item" data-view="methods" onclick="openView('methods', 'Withdraw Methods')">
            <div class="drawer-item-left"><span class="ico-box sm p-gold"><i class="fas fa-credit-card"></i></span><span>Withdraw Methods</span></div>
          </div>
          <div class="drawer-item" data-view="channels" onclick="openView('channels', 'Force Channels')">
            <div class="drawer-item-left"><span class="ico-box sm p-sky"><i class="fab fa-telegram-plane"></i></span><span>Force Channels</span></div>
          </div>
          <div class="drawer-item" data-view="tasks" onclick="openView('tasks', 'Tasks Manager')">
            <div class="drawer-item-left"><span class="ico-box sm p-purple"><i class="fas fa-list-check"></i></span><span>Tasks Manager</span></div>
          </div>
          <div class="drawer-item" data-view="ads" onclick="openView('ads', 'Ads & Anti-Skip')">
            <div class="drawer-item-left"><span class="ico-box sm p-red"><i class="fas fa-bullhorn"></i></span><span>Ads & Anti-Skip</span></div>
          </div>
          <div class="drawer-item" data-view="settings" onclick="openView('settings', 'Settings')">
            <div class="drawer-item-left"><span class="ico-box sm p-gray"><i class="fas fa-gears"></i></span><span>Settings</span></div>
          </div>
        </div>
      </div>

      <div style="border-top:1px dashed #CBD5E1; padding-top:12px;">
        <button class="btn btn-red" onclick="logoutAdmin()"><i class="fas fa-power-off"></i> Logout</button>
      </div>
    </aside>

    <div class="app-shell">
      <div class="header-wrap">
        <header class="topbar-pill">
          <div class="topbar-left-badge" onclick="openView('dashboard', 'Dashboard')" title="Dashboard">
            <i class="fas fa-shield-halved"></i>
          </div>
          <div class="topbar-title" id="page-title">Dashboard</div>
          <button class="menu-trigger" onclick="toggleDrawer(true)" title="Menu">
            <i class="fas fa-ellipsis-vertical"></i>
          </button>
        </header>
      </div>

      <div class="container">

        <div id="view-dashboard" class="view-section active">
          <div class="dash-list">
            <div class="dash-stat-card c-orb-blue" onclick="openView('users', 'Users')">
              <div class="ico-box p-blue"><i class="fas fa-users"></i></div>
              <div class="dash-card-content"><div class="dash-card-lbl">Total Users</div><div class="dash-card-val" id="kpi-total-users">0</div></div>
            </div>
            <div class="dash-stat-card c-orb-green" onclick="openView('withdrawals', 'Withdrawals')">
              <div class="ico-box p-green"><i class="fas fa-money-bill-wave"></i></div>
              <div class="dash-card-content"><div class="dash-card-lbl">Total Withdrawals</div><div class="dash-card-val" id="kpi-total-wd">0</div><div class="dash-card-sub">Pending: <b id="kpi-pending-wd">0</b> | Paid: <b id="kpi-complete-wd">0</b></div></div>
            </div>
            <div class="dash-stat-card c-orb-amber" onclick="openView('methods', 'Withdraw Methods')">
              <div class="ico-box p-gold"><i class="fas fa-credit-card"></i></div>
              <div class="dash-card-content"><div class="dash-card-lbl">Withdraw Methods</div><div class="dash-card-val" id="kpi-methods-count">0</div></div>
            </div>
            <div class="dash-stat-card c-orb-green" onclick="openView('ads', 'Ads & Anti-Skip')">
              <div class="ico-box p-green"><i class="fas fa-bullhorn"></i></div>
              <div class="dash-card-content"><div class="dash-card-lbl">Ads Stats</div><div class="dash-card-sub" style="margin-top:0;">Status: <b id="dash-ads-status">OFF</b> | Active Slots: <b id="dash-slots-count">0</b></div></div>
            </div>
            <div class="dash-stat-card c-orb-purple" onclick="openView('tasks', 'Tasks Manager')">
              <div class="ico-box p-purple"><i class="fas fa-list-check"></i></div>
              <div class="dash-card-content"><div class="dash-card-lbl">Tasks &amp; Channels</div><div class="dash-card-sub" style="margin-top:0;">Completed Tasks: <b id="kpi-complete-tasks">0</b> | Channels: <b id="dash-fc-count">0</b></div></div>
            </div>
            <div class="dash-stat-card c-orb-slate" onclick="openView('settings', 'Settings')">
              <div class="ico-box p-gray"><i class="fas fa-gears"></i></div>
              <div class="dash-card-content"><div class="dash-card-title">Settings</div><div class="dash-card-sub">Manage your dashboard settings and preferences.</div></div>
            </div>
          </div>
        </div>

        <div id="view-users" class="view-section">
          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fas fa-magnifying-glass"></i> ইউজার খুঁজুন, ব্যালেন্স ও ব্যান/আনব্যান করুন</div></div>
            <div class="form-group"><input type="text" id="user-search-input" placeholder="ইউজার আইডি বা নাম দিয়ে সার্চ করুন..." oninput="renderUsersList()"></div>
            <div id="users-list-container">লোড হচ্ছে...</div>
          </div>
        </div>

        <div id="view-withdrawals" class="view-section">
          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fas fa-wallet"></i> উত্তোলন ম্যানেজমেন্ট</div></div>
            <div class="filter-row">
              <div class="filter-chip active" onclick="setWdFilter('pending', this)">Pending</div>
              <div class="filter-chip" onclick="setWdFilter('approved', this)">Completed</div>
              <div class="filter-chip" onclick="setWdFilter('rejected', this)">Rejected</div>
            </div>
            <div id="wd-list-container">লোড হচ্ছে...</div>
          </div>
        </div>

        <div id="view-methods" class="view-section">
          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fas fa-plus-circle"></i> নতুন পেমেন্ট মেথড যোগ করুন</div></div>
            <div class="form-group"><label>মেথড নাম (Bkash, Nagad, Binance)</label><input type="text" id="pm-name" placeholder="যেমন: Bkash"></div>
            <div class="form-group"><label>লোগো / ইমেজ URL</label><input type="text" id="pm-image" placeholder="https://.../logo.png"></div>
            <div class="row-2">
              <div class="form-group"><label>Minimum Withdraw</label><input type="number" id="pm-min" placeholder="50"></div>
              <div class="form-group"><label>Maximum Withdraw (0 = Unlimited)</label><input type="number" id="pm-max" placeholder="5000"></div>
            </div>
            <button class="btn btn-green" onclick="addPaymentMethod()"><i class="fas fa-plus"></i> Add Payment Method</button>
          </div>
          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fas fa-credit-card"></i> যুক্ত করা মেথডসমূহ</div></div>
            <div id="pm-list-container">লোড হচ্ছে...</div>
          </div>
        </div>

        <div id="view-channels" class="view-section">
          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fas fa-robot"></i> টেলিগ্রাম লাইভ ভেরিফিকেশন (Bot Token)</div></div>
            <div class="form-group"><label>Bot Token (লাইভ জয়েন চেকের জন্য - বট চ্যানেলে এডমিন থাকতে হবে)</label><input type="text" id="cfg-bot-token" placeholder="123456789:AAH..."></div>
            <button class="btn" onclick="saveBotToken()"><i class="fas fa-floppy-disk"></i> Save Bot Token</button>
          </div>
          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fas fa-bullhorn"></i> নতুন ফোর্স জয়েন চ্যানেল যোগ করুন</div></div>
            <div class="form-group"><label>চ্যানেল / গ্রুপের নাম</label><input type="text" id="fc-name" placeholder="যেমন: Official Channel"></div>
            <div class="form-group"><label>চ্যানেল লিংক</label><input type="text" id="fc-link" placeholder="https://t.me/your_channel"></div>
            <div class="form-group"><label>Chat ID বা @Username (প্রাইভেট চ্যানেলের জন্য -100... দিন)</label><input type="text" id="fc-chatid" placeholder="@your_channel বা -100123456789"></div>
            <button class="btn btn-green" onclick="addForceChannel()"><i class="fas fa-plus"></i> Add Force Channel</button>
          </div>
          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fas fa-shield-halved"></i> চলমান ফোর্স জয়েন চ্যানেলসমূহ</div></div>
            <div id="fc-list-container">লোড হচ্ছে...</div>
          </div>
        </div>

        <div id="view-tasks" class="view-section">
          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fas fa-circle-plus"></i> নতুন টাস্ক যোগ করুন</div></div>
            <div class="form-group"><label>টাস্কের নাম</label><input type="text" id="t-name" placeholder="যেমন: Join Telegram Channel"></div>
            <div class="form-group">
              <label>ভেরিফিকেশন টাইপ</label>
              <select id="t-verify-type" onchange="toggleTaskChatIdField()">
                <option value="tg_join">Telegram Channel / Group (Bot Verify)</option>
                <option value="web">Normal Link / Website (Timer Only)</option>
              </select>
            </div>
            <div class="row-2">
              <div class="form-group"><label>টাস্কের ধরন</label><select id="t-type"><option value="onetime">One-Time (সর্বোচ্চ ১ বার)</option><option value="daily">Daily (প্রতিদিন ১ বার)</option></select></div>
              <div class="form-group"><label>রিওয়ার্ড পরিমাণ</label><input type="number" step="0.01" id="t-reward" placeholder="0.50"></div>
            </div>
            <div class="row-2">
              <div class="form-group"><label>মেম্বার লিমিট (0 = Unlimited)</label><input type="number" id="t-max-limit" placeholder="1000"></div>
              <div class="form-group"><label>টাস্ক টাইমার (সেকেন্ড)</label><input type="number" min="1" id="t-duration" placeholder="15"></div>
            </div>
            <div class="form-group"><label>টাস্ক লিংক (URL)</label><input type="text" id="t-url" placeholder="https://t.me/..."></div>
            <div class="form-group" id="t-chatid-wrap">
              <label>Telegram Chat ID / @Username (বটকে চ্যানেলে Admin রাখুন)</label>
              <input type="text" id="t-chatid" placeholder="@your_channel বা প্রাইভেট হলে -100123456789">
            </div>
            <div class="form-group"><label>আইকন ইমেজ URL (ঐচ্ছিক)</label><input type="text" id="t-icon" placeholder="https://.../icon.png"></div>
            <button class="btn btn-green" onclick="addTask()"><i class="fas fa-plus"></i> Add Task</button>
          </div>
          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fas fa-list-check"></i> সবগুলো টাস্ক</div></div>
            <div id="tasks-list-container">লোড হচ্ছে...</div>
          </div>
        </div>

        <div id="view-ads" class="view-section">
          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fas fa-bullhorn"></i> অ্যাড সিস্টেম ও অ্যান্টি-স্কিপ কনফিগ</div></div>
            <div class="switch-row">
              <span><i class="fas fa-power-off" style="color:var(--blue); margin-right:6px;"></i> অ্যাড সিস্টেম চালু রাখুন (Ads On/Off)</span>
              <label class="switch"><input type="checkbox" id="cfg-ads-enabled" checked><span class="slider"></span></label>
            </div>
            <div class="row-2">
              <div class="form-group"><label>ডিফল্ট ডেইলি লিমিট</label><input type="number" id="cfg-daily-ad-limit" placeholder="10"></div>
              <div class="form-group"><label>ডিফল্ট রিওয়ার্ড</label><input type="number" step="0.01" id="cfg-ad-reward" placeholder="0.5"></div>
            </div>
            <div class="form-group"><label>অ্যান্টি-স্কিপ সময় (সেকেন্ড)</label><input type="number" id="cfg-ad-duration" placeholder="15"></div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin: 16px 0 10px;">
              <b style="font-size:0.88rem; color:var(--text);">অ্যাড স্লটসমূহ (যতগুলো ইচ্ছা যোগ/রিমুভ করুন)</b>
              <button class="btn btn-green btn-sm" onclick="addAdSlotRow()"><i class="fas fa-plus"></i> Add Slot</button>
            </div>
            <div id="ad-slots-editor"></div>
            <div class="row-2" style="margin-top:12px;">
              <button class="btn" onclick="saveAdsConfig()"><i class="fas fa-floppy-disk"></i> Save Ads Config</button>
              <button class="btn btn-red" onclick="clearAllAdSlots()"><i class="fas fa-trash"></i> Remove All Slots</button>
            </div>
          </div>
        </div>

        <div id="view-settings" class="view-section">
          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fas fa-screwdriver-wrench"></i> অ্যাপ আপডেট / মেইনটেন্যান্স মোড</div></div>
            <div class="switch-row">
              <span><i class="fas fa-lock" style="color:var(--red); margin-right:6px;"></i> আপডেটের জন্য অ্যাপ বন্ধ রাখুন</span>
              <label class="switch"><input type="checkbox" id="cfg-maintenance-mode"><span class="slider"></span></label>
            </div>
            <div class="form-group">
              <label>আপডেট নোটিশ মেসেজ</label>
              <textarea id="cfg-maintenance-msg" rows="2" placeholder="সিস্টেম আপডেটের জন্য অ্যাপটি সাময়িকভাবে বন্ধ রাখা হয়েছে।"></textarea>
            </div>
            <button class="btn btn-red" onclick="saveMaintenanceSettings()"><i class="fas fa-floppy-disk"></i> Save Maintenance Status</button>
          </div>

          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fab fa-telegram-plane"></i> এডমিন উইথড্র নোটিফিকেশন সেটআপ</div></div>
            <div class="form-group"><label>Telegram Bot Token (BotFather)</label><input type="text" id="cfg-bot-token-settings" placeholder="123456789:AAH..."></div>
            <div class="form-group"><label>Admin Telegram Chat ID (উইথড্র রিকুয়েস্ট এই আইডিতে আসবে)</label><input type="text" id="cfg-admin-chat-id" placeholder="যেমন: 6110356128"></div>
            <button class="btn btn-green" onclick="saveBotAlertsSettings()"><i class="fas fa-bell"></i> Save Admin Alert Settings</button>
          </div>

          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fas fa-gears"></i> জেনারেল অ্যাপ সেটিংস</div></div>
            <div class="form-group"><label>Bot Username (@ ছাড়া)</label><input type="text" id="cfg-bot-user" placeholder="your_bot"></div>
            <div class="form-group"><label>Bot Logo URL (ঐচ্ছিক - ফাঁকা রাখলে বটের ছবি নেবে)</label><input type="text" id="cfg-bot-logo" placeholder="https://.../bot-logo.png"></div>
            <div class="row-2">
              <div class="form-group"><label>Currency Symbol</label><input type="text" id="cfg-currency" placeholder="TK"></div>
              <div class="form-group"><label>Bonus Per Referral</label><input type="number" step="0.01" id="cfg-ref-bonus" placeholder="5"></div>
            </div>
            <div class="form-group"><label>Default Minimum Withdraw</label><input type="number" id="cfg-min-wd" placeholder="10"></div>
            <div class="form-group"><label>Withdraw Notice Text</label><textarea id="cfg-wd-notice" rows="2" placeholder="২৪ ঘণ্টার মধ্যে পেমেন্ট পাঠানো হবে"></textarea></div>
            <div class="form-group"><label>Tutorial Video Link (YouTube)</label><input type="text" id="cfg-tutorial" placeholder="https://youtube.com/..."></div>
            <div class="form-group"><label>Support Group / Channel Link</label><input type="text" id="cfg-support" placeholder="https://t.me/..."></div>
            <button class="btn" onclick="saveGeneralSettings()"><i class="fas fa-floppy-disk"></i> Save App Settings</button>
          </div>
        </div>

      </div>
    </div>
  </div>`;
})();

// ✅ Admin UID, Admin Email & Firebase Configuration (test-1c505)
const ALLOWED_ADMIN_UID = "MnYgdjguePbskmNNHBSaKrZFldl2".trim();
const ALLOWED_ADMIN_EMAIL = "mdivrahim100@gmail.com".trim().toLowerCase();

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
const auth = firebase.auth();
const fs = firebase.firestore();
const SETTINGS_DOC = fs.collection('settings').doc('main');

let isRealAdminVerified = false;
let allUsers = {};
let allWithdrawals = [];
let allTaskCounts = {};
let configData = { adSlots: [], webTasks: {}, forceChannels: {}, paymentMethodsList: {} };
let editableSlots = [];
let lastAdSlotsJson = '';
let wdFilter = 'pending';
let unsubUsers = null, unsubWd = null, unsubCfg = null, unsubTaskCounts = null;

const roundAmt = (n) => Math.round(Number(n || 0) * 10000) / 10000;
const escHtml = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function normalizeHttpUrl(u) {
  const s = String(u || '').trim();
  if (!s) return '';
  return /^https?:\/\//i.test(s) ? s : ('https://' + s.replace(/^\/+/, ''));
}

function setVal(id, v) {
  const el = document.getElementById(id);
  if (el && document.activeElement !== el) el.value = (v === undefined || v === null) ? '' : v;
}

function setChk(id, val) {
  const el = document.getElementById(id);
  if (el && document.activeElement !== el) el.checked = val;
}

function toast(msg) {
  const t = document.getElementById('toast');
  t.innerText = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

function showLoginError(msg) {
  const errBox = document.getElementById('login-error');
  errBox.innerText = msg;
  errBox.style.display = 'block';
}

function toggleTaskChatIdField() {
  const vt = document.getElementById('t-verify-type')?.value;
  const wrap = document.getElementById('t-chatid-wrap');
  if (wrap) wrap.style.display = (vt === 'tg_join') ? 'block' : 'none';
}

function forceLockAdminScreen(reason) {
  isRealAdminVerified = false;
  detachFirestoreListeners();
  allUsers = {};
  allWithdrawals = [];
  allTaskCounts = {};
  configData = { adSlots: [], webTasks: {}, forceChannels: {}, paymentMethodsList: {} };
  editableSlots = [];

  ['users-list-container', 'wd-list-container', 'pm-list-container', 'fc-list-container', 'tasks-list-container', 'ad-slots-editor'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = '';
  });
  ['kpi-total-users', 'kpi-total-wd', 'kpi-pending-wd', 'kpi-complete-wd', 'kpi-methods-count', 'dash-slots-count', 'kpi-complete-tasks', 'dash-fc-count', 'nav-badge-users', 'nav-badge-wd'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerText = '0';
  });

  toggleDrawer(false);
  document.getElementById('admin-app-root').style.display = 'none';
  document.getElementById('login-screen').style.display = 'flex';
  if (reason) showLoginError(reason);
  if (auth.currentUser) auth.signOut().catch(() => {});
}

function requireVerifiedAdmin() {
  const u = auth.currentUser;
  if (!isRealAdminVerified || !u || u.uid !== ALLOWED_ADMIN_UID || String(u.email || '').toLowerCase() !== ALLOWED_ADMIN_EMAIL) {
    forceLockAdminScreen('অ্যাক্সেস অনুমোদিত নয়! আসল এডমিন ইমেইল ও পাসওয়ার্ড দিয়ে লগইন করুন।');
    return false;
  }
  return true;
}

setInterval(() => {
  const rootEl = document.getElementById('admin-app-root');
  const loginEl = document.getElementById('login-screen');
  const rootVisible = getComputedStyle(rootEl).display !== 'none';
  const loginHidden = getComputedStyle(loginEl).display === 'none';
  const u = auth.currentUser;
  const validUser = u && u.uid === ALLOWED_ADMIN_UID && String(u.email || '').toLowerCase() === ALLOWED_ADMIN_EMAIL;

  if (!isRealAdminVerified || !validUser) {
    if (rootVisible || loginHidden) forceLockAdminScreen('সেশন অবৈধ! আসল এডমিন হিসেবে লগইন করুন।');
  }
}, 1500);

setInterval(async () => {
  if (!isRealAdminVerified || !auth.currentUser) return;
  try {
    await auth.currentUser.getIdToken(true);
    await fs.collection('adminOnly').doc('verify').get();
  } catch (e) {
    forceLockAdminScreen('আপনার এডমিন সেশন বাতিল হয়েছে।');
  }
}, 30000);

auth.onAuthStateChanged(async user => {
  if (!user) { forceLockAdminScreen(); return; }
  if (user.uid !== ALLOWED_ADMIN_UID || String(user.email || '').toLowerCase() !== ALLOWED_ADMIN_EMAIL) {
    forceLockAdminScreen('অ্যাক্সেস ডিনাইড! এটি আসল এডমিন অ্যাকাউন্ট নয়।');
    return;
  }
  try {
    await fs.collection('adminOnly').doc('verify').set({ uid: user.uid, email: user.email || '', lastLogin: Date.now() }, { merge: true });
    isRealAdminVerified = true;
    document.getElementById('login-error').style.display = 'none';
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('admin-app-root').style.display = 'block';
    document.getElementById('admin-logged-email').innerText = user.email || 'Admin Authenticated';
    toggleTaskChatIdField();
    attachFirestoreListeners();
  } catch (e) {
    forceLockAdminScreen('অ্যাক্সেস ডিনাইড! Firestore Rules-এ আপনার UID/Email মেলেনি।');
  }
});

async function loginAdmin() {
  const email = document.getElementById('login-email').value.trim();
  const pass = document.getElementById('login-password').value;
  const errBox = document.getElementById('login-error');
  const btn = document.getElementById('login-btn');
  errBox.style.display = 'none';

  if (!email || !pass) return showLoginError('দয়া করে ইমেইল এবং পাসওয়ার্ড দিন।');
  if (email.toLowerCase() !== ALLOWED_ADMIN_EMAIL) return showLoginError('শুধুমাত্র আসল এডমিনের ইমেইল দিয়ে লগইন করা যাবে!');

  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> লগইন হচ্ছে...';
  try {
    await auth.signInWithEmailAndPassword(email, pass);
  } catch (e) {
    showLoginError(e.message || 'ইমেইল বা পাসওয়ার্ড সঠিক নয়!');
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-right-to-bracket"></i> Sign In';
  }
}

function logoutAdmin() {
  if (confirm('আপনি কি লগআউট করতে চান?')) {
    document.getElementById('login-error').style.display = 'none';
    forceLockAdminScreen();
  }
}

function toggleDrawer(open) {
  const drawer = document.getElementById('sidebar-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  if (open) {
    if (!requireVerifiedAdmin()) return;
    drawer.classList.add('open');
    backdrop.classList.add('show');
  } else {
    drawer.classList.remove('open');
    backdrop.classList.remove('show');
  }
}

function openView(viewId, titleText) {
  if (!requireVerifiedAdmin()) return;
  document.querySelectorAll('.view-section').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.drawer-item').forEach(i => i.classList.remove('active'));
  document.getElementById('view-' + viewId).classList.add('active');
  const navItem = document.querySelector(`.drawer-item[data-view="${viewId}"]`);
  if (navItem) navItem.classList.add('active');
  if (titleText) document.getElementById('page-title').innerText = titleText;
  toggleDrawer(false);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function detachFirestoreListeners() {
  if (unsubUsers) { unsubUsers(); unsubUsers = null; }
  if (unsubWd) { unsubWd(); unsubWd = null; }
  if (unsubCfg) { unsubCfg(); unsubCfg = null; }
  if (unsubTaskCounts) { unsubTaskCounts(); unsubTaskCounts = null; }
}

function attachFirestoreListeners() {
  if (!requireVerifiedAdmin() || unsubUsers) return;

  unsubUsers = fs.collection('users').onSnapshot(snap => {
    if (!isRealAdminVerified) return;
    allUsers = {};
    snap.forEach(doc => { allUsers[doc.id] = doc.data(); });
    updateUserKPIs();
    renderUsersList();
  }, () => forceLockAdminScreen('ডাটা পড়ার অনুমতি নেই!'));

  unsubWd = fs.collection('withdrawals').onSnapshot(snap => {
    if (!isRealAdminVerified) return;
    allWithdrawals = [];
    snap.forEach(doc => allWithdrawals.push({ key: doc.id, ...doc.data() }));
    allWithdrawals.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
    updateWithdrawKPIs();
    renderWithdrawals();
  }, () => forceLockAdminScreen('ডাটা পড়ার অনুমতি নেই!'));

  unsubTaskCounts = fs.collection('taskCounts').onSnapshot(snap => {
    if (!isRealAdminVerified) return;
    allTaskCounts = {};
    snap.forEach(doc => { allTaskCounts[doc.id] = Number((doc.data() && doc.data().count) || 0); });
    renderTasksList();
    updateDashboardConfigKPIs();
  });

  unsubCfg = SETTINGS_DOC.onSnapshot(snap => {
    if (!isRealAdminVerified) return;
    configData = snap.exists ? snap.data() : { adSlots: [], webTasks: {}, forceChannels: {}, paymentMethodsList: {} };

    setVal('cfg-bot-user', configData.botUsername || '');
    setVal('cfg-bot-logo', configData.botLogo || '');
    setVal('cfg-currency', configData.currencySymbol || 'TK');
    setVal('cfg-ref-bonus', configData.refBonus !== undefined ? configData.refBonus : 5);
    setVal('cfg-min-wd', configData.minWithdraw !== undefined ? configData.minWithdraw : 10);
    setVal('cfg-wd-notice', configData.withdrawNotice || '');
    setVal('cfg-tutorial', configData.tutorialLink || '');
    setVal('cfg-support', configData.supportLink || '');
    setVal('cfg-bot-token', configData.botToken || '');
    setVal('cfg-bot-token-settings', configData.botToken || '');
    setVal('cfg-admin-chat-id', configData.adminChatId || '');
    setVal('cfg-maintenance-msg', configData.maintenanceMsg || '');

    setChk('cfg-maintenance-mode', configData.maintenanceMode === true);
    setChk('cfg-ads-enabled', configData.adsEnabled !== false);
    setVal('cfg-daily-ad-limit', configData.dailyAdLimit !== undefined ? configData.dailyAdLimit : 10);
    setVal('cfg-ad-reward', configData.adReward !== undefined ? configData.adReward : 0.5);
    setVal('cfg-ad-duration', configData.adDuration !== undefined ? configData.adDuration : 15);

    const curSlotsJson = JSON.stringify(configData.adSlots || null);
    const isEditingSlots = document.activeElement && document.getElementById('ad-slots-editor')?.contains(document.activeElement);
    if (curSlotsJson !== lastAdSlotsJson && !isEditingSlots) {
      lastAdSlotsJson = curSlotsJson;
      syncEditableSlotsFromConfig();
      renderAdSlotsEditor();
    }

    renderPaymentMethods();
    renderForceChannels();
    renderTasksList();
    updateUserKPIs();
    updateDashboardConfigKPIs();
  });
}

function updateUserKPIs() {
  const keys = Object.keys(allUsers);
  document.getElementById('kpi-total-users').innerText = keys.length;
  document.getElementById('nav-badge-users').innerText = keys.length;
}

function updateWithdrawKPIs() {
  let pCount = 0, cCount = 0;
  allWithdrawals.forEach(w => {
    if (w.status === 'pending') pCount++;
    else if (w.status === 'approved') cCount++;
  });
  document.getElementById('kpi-total-wd').innerText = allWithdrawals.length;
  document.getElementById('kpi-pending-wd').innerText = pCount;
  document.getElementById('kpi-complete-wd').innerText = cCount;
  document.getElementById('nav-badge-wd').innerText = pCount;
}

function getAdminTaskDone(taskId, taskObj) {
  return Math.max(Number((taskObj && taskObj.completedCount) || 0), Number(allTaskCounts[taskId] || 0));
}

function updateDashboardConfigKPIs() {
  const pmCount = Object.keys(configData.paymentMethodsList || {}).length;
  document.getElementById('kpi-methods-count').innerText = pmCount;

  const activeSlots = editableSlots.filter(s => s.network && s.network !== 'none' && s.id).length;
  const adsOn = configData.adsEnabled !== false && activeSlots > 0;
  document.getElementById('dash-ads-status').innerText = adsOn ? 'ON' : 'OFF';
  document.getElementById('dash-ads-status').style.color = adsOn ? 'var(--green)' : 'var(--red)';
  document.getElementById('dash-slots-count').innerText = activeSlots;

  const tasks = configData.webTasks || {};
  let totalCompleted = 0;
  Object.keys(tasks).forEach(k => { totalCompleted += getAdminTaskDone(k, tasks[k]); });
  document.getElementById('kpi-complete-tasks').innerText = totalCompleted;

  const fcCount = Object.keys(configData.forceChannels || {}).length;
  document.getElementById('dash-fc-count').innerText = fcCount;
}

function setWdFilter(status, el) {
  if (!requireVerifiedAdmin()) return;
  wdFilter = status;
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  renderWithdrawals();
}

function buildWdCardHtml(w) {
  const sym = configData.currencySymbol || 'TK';
  const date = new Date(w.timestamp || Date.now()).toLocaleString();
  const safeKey = escHtml(w.key);
  const actionBtns = w.status === 'pending'
    ? `<div class="wd-actions">
         <button class="btn btn-green btn-sm" style="flex:1" onclick="approveWd('${safeKey}')"><i class="fas fa-check"></i> Approve</button>
         <button class="btn btn-red btn-sm" style="flex:1" onclick="rejectWd('${safeKey}')"><i class="fas fa-xmark"></i> Reject</button>
       </div>`
    : `<div style="font-size:0.75rem; font-weight:800; color:${w.status==='approved'?'var(--green)':'var(--red)'}">Status: ${escHtml(String(w.status || '').toUpperCase())}</div>`;

  return `
    <div class="wd-card">
      <div class="wd-top"><span class="wd-method-pill">${escHtml(w.method)}</span><span class="wd-amt">${Number(w.amount || 0)} ${escHtml(sym)}</span></div>
      <div class="wd-details">
        <b>Account:</b> <span style="color:var(--blue); font-weight:800;">${escHtml(w.account)}</span><br>
        <b>User:</b> ${escHtml(w.userName || 'User')} (ID: ${escHtml(w.userId)})<br><small>Date: ${escHtml(date)}</small>
      </div>${actionBtns}
    </div>`;
}

function renderWithdrawals() {
  const el = document.getElementById('wd-list-container');
  const list = allWithdrawals.filter(w => w.status === wdFilter);
  if (list.length === 0) {
    el.innerHTML = `<p style="text-align:center; padding:20px; color:var(--muted); font-weight:700;">এই ক্যাটাগরিতে কোনো রিকুয়েস্ট নেই।</p>`;
    return;
  }
  el.innerHTML = list.map(buildWdCardHtml).join('');
}

async function approveWd(id) {
  if (!requireVerifiedAdmin()) return;
  const w = allWithdrawals.find(x => x.key === id);
  if (!w || w.status !== 'pending') return;
  if (!confirm('আপনি কি এই পেমেন্টটি Approve করতে চান?')) return;

  try {
    const wdRef = fs.collection('withdrawals').doc(id);
    await fs.runTransaction(async tx => {
      const snap = await tx.get(wdRef);
      if (!snap.exists || snap.data().status !== 'pending') throw new Error('ইতিমধ্যে প্রসেস করা হয়েছে!');
      tx.update(wdRef, { status: 'approved' });
    });
    toast('Payment Approved!');
  } catch (e) { toast(e.message || 'Approve করতে সমস্যা হয়েছে!'); }
}

async function rejectWd(id) {
  if (!requireVerifiedAdmin()) return;
  const w = allWithdrawals.find(x => x.key === id);
  if (!w || w.status !== 'pending') return;
  if (!confirm('রিজেক্ট করে ইউজারের ব্যালেন্স ফেরত দেবেন?')) return;

  try {
    const wdRef = fs.collection('withdrawals').doc(id);
    const userRef = fs.collection('users').doc(String(w.userId));
    await fs.runTransaction(async tx => {
      const wdSnap = await tx.get(wdRef);
      const uSnap = await tx.get(userRef);
      if (!wdSnap.exists || wdSnap.data().status !== 'pending') throw new Error('ইতিমধ্যে প্রসেস করা হয়েছে!');
      tx.update(wdRef, { status: 'rejected' });
      if (uSnap.exists) {
        tx.update(userRef, { balance: roundAmt(Number(uSnap.data().balance || 0) + Number(w.amount || 0)) });
      }
    });
    toast('Rejected & Balance Refunded!');
  } catch (e) { toast(e.message || 'রিজেক্ট করতে সমস্যা হয়েছে!'); }
}

function renderUsersList() {
  const el = document.getElementById('users-list-container');
  const q = (document.getElementById('user-search-input').value || '').toLowerCase().trim();
  const sym = configData.currencySymbol || 'TK';

  let list = Object.keys(allUsers).map(k => ({ key: k, ...allUsers[k] }));
  if (q) list = list.filter(u => String(u.id || u.key).toLowerCase().includes(q) || String(u.name || '').toLowerCase().includes(q));
  list.sort((a, b) => Number(b.balance || 0) - Number(a.balance || 0));

  if (list.length === 0) {
    el.innerHTML = '<p style="text-align:center; color:var(--muted); padding:15px;">কোনো ইউজার পাওয়া যায়নি।</p>';
    return;
  }

  el.innerHTML = list.slice(0, 50).map(u => {
    const safeKey = escHtml(u.key);
    const isBanned = u.banned === true;
    const statusPill = isBanned ? '<span class="pill-tag tag-red">Banned</span>' : '<span class="pill-tag tag-blue">Active</span>';
    const banBtn = isBanned
      ? `<button class="btn btn-green btn-sm" onclick="toggleUserBan('${safeKey}', false)" title="Unban User"><i class="fas fa-unlock"></i></button>`
      : `<button class="btn btn-dark btn-sm" onclick="toggleUserBan('${safeKey}', true)" title="Ban User"><i class="fas fa-ban"></i></button>`;

    return `
      <div class="item-box">
        <div class="item-left">
          <img src="${escHtml(u.photo || 'https://via.placeholder.com/42')}" onerror="this.src='https://via.placeholder.com/42'">
          <div class="item-info">
            <b>${escHtml(u.name || 'User')}</b>
            <small>ID: ${escHtml(u.id || u.key)} • Ref: ${Number(u.referrals || 0)}</small>
            <div style="display:flex; gap:5px; flex-wrap:wrap;">
              <span class="pill-tag tag-green">Bal: ${Number(u.balance || 0).toFixed(2)} ${escHtml(sym)}</span>
              ${statusPill}
            </div>
          </div>
        </div>
        <div style="display:flex; gap:5px; flex-shrink:0;">
          <button class="btn btn-green btn-sm" onclick="editUserBalance('${safeKey}', 1)" title="Add Balance"><i class="fas fa-plus"></i></button>
          <button class="btn btn-red btn-sm" onclick="editUserBalance('${safeKey}', -1)" title="Deduct Balance"><i class="fas fa-minus"></i></button>
          ${banBtn}
        </div>
      </div>`;
  }).join('');
}

async function toggleUserBan(uid, makeBan) {
  if (!requireVerifiedAdmin()) return;
  const msg = makeBan ? 'আপনি কি এই ইউজারকে Ban করতে চান?' : 'আপনি কি এই ইউজারকে Unban করতে চান?';
  if (!confirm(msg)) return;
  try {
    await fs.collection('users').doc(String(uid)).update({ banned: makeBan });
    toast(makeBan ? 'ইউজার ব্যান করা হয়েছে!' : 'ইউজার আনব্যান করা হয়েছে!');
  } catch (e) { toast('স্ট্যাটাস পরিবর্তন করতে সমস্যা হয়েছে!'); }
}

async function editUserBalance(uid, dir) {
  if (!requireVerifiedAdmin()) return;
  const val = Number(prompt(dir > 0 ? 'কত টাকা যোগ করতে চান?' : 'কত টাকা কাটতে চান?'));
  if (!isFinite(val) || val <= 0) return;

  const userRef = fs.collection('users').doc(String(uid));
  try {
    await fs.runTransaction(async tx => {
      const snap = await tx.get(userRef);
      if (!snap.exists) return;
      const u = snap.data();
      const cur = Number(u.balance || 0);
      const upd = { balance: roundAmt(dir > 0 ? (cur + val) : Math.max(0, cur - val)) };
      if (dir > 0) upd.totalEarned = roundAmt(Number(u.totalEarned || 0) + val);
      tx.update(userRef, upd);
    });
    toast(dir > 0 ? `+${val} যোগ হয়েছে!` : `-${val} কাটা হয়েছে!`);
  } catch (e) { toast('ব্যালেন্স আপডেট করতে সমস্যা হয়েছে!'); }
}

function addPaymentMethod() {
  if (!requireVerifiedAdmin()) return;
  const name = document.getElementById('pm-name').value.trim();
  const image = normalizeHttpUrl(document.getElementById('pm-image').value) || 'https://cdn-icons-png.flaticon.com/512/888/888870.png';
  const minWd = Number(document.getElementById('pm-min').value) || 10;
  const maxWd = Number(document.getElementById('pm-max').value) || 0;
  if (!name) return toast('মেথডের নাম লিখুন');

  SETTINGS_DOC.set({ paymentMethodsList: { ['pm_' + Date.now()]: { name, image, minWithdraw: minWd, maxWithdraw: maxWd } } }, { merge: true }).then(() => {
    toast('পেমেন্ট মেথড যোগ হয়েছে!');
    ['pm-name', 'pm-image', 'pm-min', 'pm-max'].forEach(i => document.getElementById(i).value = '');
  }).catch(() => toast('সেভ করতে সমস্যা হয়েছে!'));
}

function renderPaymentMethods() {
  const el = document.getElementById('pm-list-container');
  const list = configData.paymentMethodsList || {};
  const sym = configData.currencySymbol || 'TK';
  const keys = Object.keys(list);

  if (keys.length === 0) { el.innerHTML = '<p style="text-align:center; color:var(--muted); padding:15px;">কোনো পেমেন্ট মেথড যোগ করা হয়নি।</p>'; return; }

  el.innerHTML = keys.map(k => {
    const pm = list[k];
    const maxTxt = Number(pm.maxWithdraw || 0) > 0 ? `${pm.maxWithdraw}` : '∞';
    return `<div class="item-box"><div class="item-left"><img src="${escHtml(pm.image || 'https://cdn-icons-png.flaticon.com/512/888/888870.png')}" onerror="this.src='https://cdn-icons-png.flaticon.com/512/888/888870.png'"><div class="item-info"><b>${escHtml(pm.name)}</b><span class="pill-tag tag-blue">Min ${Number(pm.minWithdraw || 10)} • Max ${maxTxt} ${escHtml(sym)}</span></div></div><button class="btn btn-red btn-sm" onclick="deletePaymentMethod('${escHtml(k)}')"><i class="fas fa-trash"></i></button></div>`;
  }).join('');
}

function deletePaymentMethod(id) {
  if (!requireVerifiedAdmin()) return;
  if (confirm('এই পেমেন্ট মেথডটি ডিলিট করবেন?')) {
    SETTINGS_DOC.update({ [`paymentMethodsList.${id}`]: firebase.firestore.FieldValue.delete() })
      .then(() => toast('মেথড ডিলিট হয়েছে!')).catch(() => toast('ডিলিট করতে সমস্যা হয়েছে!'));
  }
}

function saveBotToken() {
  if (!requireVerifiedAdmin()) return;
  SETTINGS_DOC.set({ botToken: document.getElementById('cfg-bot-token').value.trim() }, { merge: true }).then(() => toast('Bot Token সংরক্ষণ হয়েছে!')).catch(() => toast('সেভ করতে সমস্যা হয়েছে!'));
}

function addForceChannel() {
  if (!requireVerifiedAdmin()) return;
  const name = document.getElementById('fc-name').value.trim();
  const link = normalizeHttpUrl(document.getElementById('fc-link').value);
  const chatId = document.getElementById('fc-chatid').value.trim();
  if (!name || !link) return toast('চ্যানেলের নাম ও লিংক লিখুন');

  SETTINGS_DOC.set({ forceChannels: { ['ch_' + Date.now()]: { name, link, chatId } } }, { merge: true }).then(() => {
    toast('ফোর্স জয়েন চ্যানেল যোগ হয়েছে!');
    ['fc-name', 'fc-link', 'fc-chatid'].forEach(i => document.getElementById(i).value = '');
  }).catch(() => toast('সেভ করতে সমস্যা হয়েছে!'));
}

function renderForceChannels() {
  const el = document.getElementById('fc-list-container');
  const raw = configData.forceChannels || {};
  const keys = Object.keys(raw);
  if (keys.length === 0) { el.innerHTML = '<p style="text-align:center; color:var(--muted); padding:15px;">কোনো ফোর্স চ্যানেল নেই (এখন অ্যাপ সরাসরি ওপেন হবে)।</p>'; return; }

  el.innerHTML = keys.map(k => {
    const ch = raw[k];
    return `<div class="item-box"><div class="item-left"><div style="width:42px;height:42px;border-radius:11px;background:var(--blue-soft);color:var(--blue);display:flex;align-items:center;justify-content:center;font-size:1.15rem;flex-shrink:0;"><i class="fab fa-telegram-plane"></i></div><div class="item-info"><b>${escHtml(ch.name)}</b><small>${escHtml(ch.link)}</small>${ch.chatId ? `<span class="pill-tag tag-blue">ID: ${escHtml(ch.chatId)}</span>` : ''}</div></div><button class="btn btn-red btn-sm" onclick="deleteForceChannel('${escHtml(k)}')"><i class="fas fa-trash"></i></button></div>`;
  }).join('');
}

function deleteForceChannel(id) {
  if (!requireVerifiedAdmin()) return;
  if (confirm('এই চ্যানেলটি রিমুভ করবেন?')) {
    SETTINGS_DOC.update({ [`forceChannels.${id}`]: firebase.firestore.FieldValue.delete() })
      .then(() => toast('চ্যানেল রিমুভ হয়েছে!')).catch(() => toast('রিমুভ করতে সমস্যা হয়েছে!'));
  }
}

function addTask() {
  if (!requireVerifiedAdmin()) return;
  const name = document.getElementById('t-name').value.trim();
  const verifyType = document.getElementById('t-verify-type').value;
  const type = document.getElementById('t-type').value;
  const reward = Number(document.getElementById('t-reward').value);
  const maxLimit = Number(document.getElementById('t-max-limit').value) || 0;
  const duration = Math.max(1, parseInt(document.getElementById('t-duration').value) || 15);
  const url = normalizeHttpUrl(document.getElementById('t-url').value);
  let chatId = document.getElementById('t-chatid').value.trim();
  const icon = normalizeHttpUrl(document.getElementById('t-icon').value) || 'https://cdn-icons-png.flaticon.com/512/2111/2111646.png';

  if (!name || !url || !isFinite(reward) || reward <= 0) return toast('নাম, সঠিক রিওয়ার্ড ও লিংক পূরণ করুন');

  if (verifyType === 'tg_join') {
    if (!chatId) {
      const m = url.match(/^https?:\/\/(?:t\.me|telegram\.me)\/([a-zA-Z0-9_]{4,})\/?$/i);
      if (m && m[1] && !m[1].startsWith('joinchat') && !m[1].toLowerCase().endsWith('bot')) chatId = '@' + m[1];
      else return toast('প্রাইভেট চ্যানেল/গ্রুপের জন্য Chat ID (-100...) লিখুন!');
    }
  } else {
    chatId = '';
  }

  SETTINGS_DOC.set({
    webTasks: { ['task_' + Date.now()]: { name, verifyType, chatId, type, reward, maxLimit, duration, completedCount: 0, url, icon } }
  }, { merge: true }).then(() => {
    toast('নতুন টাস্ক যোগ হয়েছে!');
    ['t-name', 't-reward', 't-max-limit', 't-duration', 't-url', 't-chatid', 't-icon'].forEach(i => document.getElementById(i).value = '');
  }).catch(() => toast('টাস্ক যোগ করতে সমস্যা হয়েছে!'));
}

function renderTasksList() {
  const el = document.getElementById('tasks-list-container');
  const tasks = configData.webTasks || {};
  const sym = configData.currencySymbol || 'TK';
  const keys = Object.keys(tasks);

  if (keys.length === 0) { el.innerHTML = '<p style="text-align:center; color:var(--muted); padding:15px;">কোনো টাস্ক নেই।</p>'; return; }

  el.innerHTML = keys.map(k => {
    const t = tasks[k];
    const done = getAdminTaskDone(k, t);
    const max = Number(t.maxLimit || 0);
    const dur = Number(t.duration || 15);
    const typeTag = t.type === 'daily' ? '<span class="pill-tag tag-blue">Daily</span>' : '<span class="pill-tag tag-purple">One-Time</span>';
    const limitTag = max > 0 ? `<span class="pill-tag tag-green">${done}/${max} জন</span>` : `<span class="pill-tag tag-amber">${done}/∞ জন</span>`;
    const durTag = `<span class="pill-tag tag-amber">${dur}s</span>`;
    const tgTag = (t.verifyType === 'tg_join' || t.chatId) ? `<span class="pill-tag tag-blue"><i class="fab fa-telegram-plane"></i> TG Verify${t.chatId ? ' (' + escHtml(t.chatId) + ')' : ''}</span>` : '';

    return `<div class="item-box"><div class="item-left"><img src="${escHtml(t.icon || 'https://cdn-icons-png.flaticon.com/512/2111/2111646.png')}" onerror="this.src='https://cdn-icons-png.flaticon.com/512/2111/2111646.png'"><div class="item-info"><b>${escHtml(t.name)} (+${Number(t.reward || 0)} ${escHtml(sym)})</b><small>${escHtml(t.url)}</small><div style="display:flex; gap:5px; flex-wrap:wrap;">${typeTag}${limitTag}${durTag}${tgTag}</div></div></div><button class="btn btn-red btn-sm" onclick="deleteTask('${escHtml(k)}')"><i class="fas fa-trash"></i></button></div>`;
  }).join('');
}

function deleteTask(id) {
  if (!requireVerifiedAdmin()) return;
  if (confirm('এই টাস্কটি ডিলিট করবেন?')) {
    SETTINGS_DOC.update({ [`webTasks.${id}`]: firebase.firestore.FieldValue.delete() }).then(() => {
      fs.collection('taskCounts').doc(String(id)).delete().catch(() => {});
      toast('টাস্ক ডিলিট হয়েছে!');
    }).catch(() => toast('টাস্ক ডিলিট করতে সমস্যা হয়েছে!'));
  }
}

function syncEditableSlotsFromConfig() {
  const raw = configData.adSlots;
  editableSlots = [];
  if (Array.isArray(raw)) raw.forEach((s, idx) => { if (s) editableSlots.push({ key: String(idx), name: s.name || '', network: s.network || 'none', id: s.id || '', reward: s.reward || '', limit: s.limit || '' }); });
  else if (raw && typeof raw === 'object') Object.keys(raw).forEach(k => { const s = raw[k]; if (s) editableSlots.push({ key: k, name: s.name || '', network: s.network || 'none', id: s.id || '', reward: s.reward || '', limit: s.limit || '' }); });
}

function captureCurrentSlotInputs() {
  editableSlots = editableSlots.map((s, idx) => ({
    key: s.key,
    name: document.getElementById(`slot-name-${idx}`)?.value.trim() || '',
    network: document.getElementById(`slot-net-${idx}`)?.value || 'none',
    id: document.getElementById(`slot-id-${idx}`)?.value.trim() || '',
    reward: document.getElementById(`slot-rew-${idx}`)?.value || '',
    limit: document.getElementById(`slot-lim-${idx}`)?.value || ''
  }));
}

function addAdSlotRow() {
  if (!requireVerifiedAdmin()) return;
  captureCurrentSlotInputs();
  editableSlots.push({ key: 'slot_' + Date.now(), name: `Ad Slot ${editableSlots.length + 1}`, network: 'monetag', id: '', reward: '', limit: '' });
  renderAdSlotsEditor();
}

function removeAdSlotRow(idx) {
  if (!requireVerifiedAdmin()) return;
  captureCurrentSlotInputs();
  editableSlots.splice(idx, 1);
  renderAdSlotsEditor();
}

function renderAdSlotsEditor() {
  const container = document.getElementById('ad-slots-editor');
  if (editableSlots.length === 0) {
    container.innerHTML = '<div style="text-align:center; padding:18px; background:var(--blue-soft); border-radius:12px; color:var(--blue); font-weight:700; font-size:0.84rem;">কোনো অ্যাড স্লট নেই। নতুন যোগ করতে "+ Add Slot" বাটনে ক্লিক করুন।</div>';
    return;
  }

  container.innerHTML = editableSlots.map((slot, idx) => `
    <div class="slot-editor">
      <div class="slot-editor-head"><b><i class="fas fa-layer-group"></i> Slot #${idx + 1}</b><button class="btn btn-red btn-sm" onclick="removeAdSlotRow(${idx})"><i class="fas fa-trash"></i></button></div>
      <div class="row-2">
        <div class="form-group"><label>Slot Name</label><input type="text" id="slot-name-${idx}" value="${escHtml(slot.name || '')}" placeholder="Ad Slot ${idx + 1}"></div>
        <div class="form-group"><label>Network</label><select id="slot-net-${idx}"><option value="none" ${slot.network==='none'?'selected':''}>Disabled</option><option value="monetag" ${slot.network==='monetag'?'selected':''}>Monetag</option><option value="adsgram" ${slot.network==='adsgram'?'selected':''}>Adsgram</option><option value="gigapub" ${slot.network==='gigapub'?'selected':''}>GigaPub</option></select></div>
      </div>
      <div class="form-group"><label>Zone ID / Block ID</label><input type="text" id="slot-id-${idx}" value="${escHtml(slot.id || '')}" placeholder="Zone ID বা Block ID লিখুন"></div>
      <div class="row-2">
        <div class="form-group" style="margin-bottom:0;"><label>Custom Reward (ঐচ্ছিক)</label><input type="number" step="0.01" id="slot-rew-${idx}" value="${escHtml(slot.reward || '')}" placeholder="Default"></div>
        <div class="form-group" style="margin-bottom:0;"><label>Custom Limit (ঐচ্ছিক)</label><input type="number" id="slot-lim-${idx}" value="${escHtml(slot.limit || '')}" placeholder="Default"></div>
      </div>
    </div>`).join('');
}

function saveAdsConfig() {
  if (!requireVerifiedAdmin()) return;
  captureCurrentSlotInputs();
  const slotsObj = {};
  editableSlots.forEach((s, idx) => {
    const key = s.key || ('slot_' + idx);
    slotsObj[key] = { name: s.name || `Ad Slot ${idx + 1}`, network: s.network, id: s.id, reward: s.reward ? Number(s.reward) : null, limit: s.limit ? Number(s.limit) : null };
  });

  lastAdSlotsJson = JSON.stringify(slotsObj);
  SETTINGS_DOC.set({
    adsEnabled: document.getElementById('cfg-ads-enabled').checked,
    dailyAdLimit: Number(document.getElementById('cfg-daily-ad-limit').value) || 10,
    adReward: Number(document.getElementById('cfg-ad-reward').value) || 0.5,
    adDuration: Number(document.getElementById('cfg-ad-duration').value) || 15
  }, { merge: true })
    .then(() => SETTINGS_DOC.update({ adSlots: slotsObj }))
    .then(() => toast('অ্যাড সেটিংস সফলভাবে সেভ হয়েছে!'))
    .catch(() => toast('সেভ করতে সমস্যা হয়েছে!'));
}

function clearAllAdSlots() {
  if (!requireVerifiedAdmin()) return;
  if (!confirm('সবগুলো অ্যাড স্লট রিমুভ করে অ্যাড সিস্টেম বন্ধ করবেন?')) return;
  editableSlots = []; lastAdSlotsJson = '{}'; renderAdSlotsEditor();
  SETTINGS_DOC.set({ adsEnabled: false }, { merge: true }).then(() => SETTINGS_DOC.update({ adSlots: {} })).then(() => {
    document.getElementById('cfg-ads-enabled').checked = false;
    toast('সব অ্যাড স্লট রিমুভ ও অ্যাড বন্ধ করা হয়েছে!');
  }).catch(() => toast('আপডেট করতে সমস্যা হয়েছে!'));
}

function saveMaintenanceSettings() {
  if (!requireVerifiedAdmin()) return;
  const mode = document.getElementById('cfg-maintenance-mode').checked;
  const msg = document.getElementById('cfg-maintenance-msg').value.trim();
  SETTINGS_DOC.set({ maintenanceMode: mode, maintenanceMsg: msg }, { merge: true })
    .then(() => toast(mode ? 'অ্যাপ আপডেট/মেইনটেন্যান্স মোড চালু হয়েছে!' : 'অ্যাপ আবার সবার জন্য চালু হয়েছে!'))
    .catch(() => toast('সেভ করতে সমস্যা হয়েছে!'));
}

function saveBotAlertsSettings() {
  if (!requireVerifiedAdmin()) return;
  SETTINGS_DOC.set({
    botToken: document.getElementById('cfg-bot-token-settings').value.trim(),
    adminChatId: document.getElementById('cfg-admin-chat-id').value.trim()
  }, { merge: true }).then(() => toast('এডমিন উইথড্র অ্যালার্ট সেভ হয়েছে!')).catch(() => toast('সেভ করতে সমস্যা হয়েছে!'));
}

function saveGeneralSettings() {
  if (!requireVerifiedAdmin()) return;
  SETTINGS_DOC.set({
    botUsername: document.getElementById('cfg-bot-user').value.trim().replace(/^@+/, ''),
    botLogo: normalizeHttpUrl(document.getElementById('cfg-bot-logo').value),
    currencySymbol: document.getElementById('cfg-currency').value.trim() || 'TK',
    refBonus: Number(document.getElementById('cfg-ref-bonus').value) || 0,
    minWithdraw: Number(document.getElementById('cfg-min-wd').value) || 10,
    withdrawNotice: document.getElementById('cfg-wd-notice').value.trim(),
    tutorialLink: normalizeHttpUrl(document.getElementById('cfg-tutorial').value),
    supportLink: normalizeHttpUrl(document.getElementById('cfg-support').value)
  }, { merge: true }).then(() => toast('জেনারেল সেটিংস সেভ হয়েছে!')).catch(() => toast('সেভ করতে সমস্যা হয়েছে!'));
}