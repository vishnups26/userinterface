/* ── Config ──────────────────────────────────────────────── */
const API = '/api';

/* ── State ───────────────────────────────────────────────── */
let allOrders = [];
let darkMode = false;

/* ── Helpers ─────────────────────────────────────────────── */
const $ = id => document.getElementById(id);
const fmt = n => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);
const fmtDate = d => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

function showToast(msg, type = 'info') {
  const t = $('toast');
  t.textContent = msg;
  t.style.borderColor = type === 'success' ? 'var(--success)' : type === 'error' ? 'var(--danger)' : 'var(--border)';
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

function clock() {
  const el = $('clock');
  if (!el) return;
  const now = new Date();
  el.textContent = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}
setInterval(clock, 1000);
clock();

/* ── Navigation ──────────────────────────────────────────── */
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    const sec = item.dataset.section;

    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));

    item.classList.add('active');
    $(`section-${sec}`).classList.add('active');

    // lazy-load sections
    if (sec === 'activity') loadActivity();
    if (sec === 'orders')   loadOrders();

    // close sidebar on mobile
    $('sidebar').classList.remove('open');
  });
});

$('menuToggle').addEventListener('click', () => $('sidebar').classList.toggle('open'));

$('logoutBtn').addEventListener('click', () => {
  if (confirm('Log out?')) showToast('Logged out (demo mode)', 'info');
});

/* ── API fetch wrapper ───────────────────────────────────── */
async function apiFetch(path) {
  try {
    const res = await fetch(API + path);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error(`API error [${path}]:`, err);
    return null;
  }
}

/* ── Load Profile ────────────────────────────────────────── */
async function loadProfile() {
  const data = await apiFetch('/dashboard/profile');
  if (!data) return;

  // Hero greeting
  $('heroName').textContent = data.name.split(' ')[0];

  // Top avatar
  $('topAvatarImg').src = data.avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name)}&background=6c63ff&color=fff`;

  // Profile card
  $('profileCard').innerHTML = `
    <h3 class="card-title"><i class="fa-solid fa-user"></i> My Profile</h3>
    <div class="profile-card-inner">
      <img class="profile-avatar"
           src="${data.avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name)}&background=6c63ff&color=fff&size=100`}"
           alt="${data.name}" />
      <div class="profile-name">${data.name}</div>
      <div class="profile-role">${data.role}</div>
      <div class="profile-info">
        <div class="profile-info-row"><i class="fa-solid fa-envelope"></i><span>${data.email}</span></div>
        <div class="profile-info-row"><i class="fa-solid fa-phone"></i><span>${data.phone}</span></div>
        <div class="profile-info-row"><i class="fa-solid fa-location-dot"></i><span>${data.location}</span></div>
        <div class="profile-info-row"><i class="fa-solid fa-calendar"></i><span>Member since ${fmtDate(data.memberSince)}</span></div>
      </div>
    </div>`;

  // Pre-fill settings
  $('settingName').value     = data.name;
  $('settingEmail').value    = data.email;
  $('settingPhone').value    = data.phone;
  $('settingLocation').value = data.location;
}

/* ── Load Stats ──────────────────────────────────────────── */
async function loadStats() {
  const data = await apiFetch('/dashboard/stats');
  if (!data) return;

  const icons = [
    { key: 'totalOrders',   label: 'Total Orders',  icon: 'fa-bag-shopping', color: '#6c63ff', bg: 'rgba(108,99,255,0.15)' },
    { key: 'totalSpent',    label: 'Total Spent',   icon: 'fa-dollar-sign',  color: '#22d3a5', bg: 'rgba(34,211,165,0.15)' },
    { key: 'wishlistItems', label: 'Wishlist',       icon: 'fa-heart',        color: '#f87171', bg: 'rgba(248,113,113,0.15)' },
    { key: 'rewardPoints',  label: 'Reward Points',  icon: 'fa-star',         color: '#fbbf24', bg: 'rgba(251,191,36,0.15)' },
  ];

  $('statsGrid').innerHTML = icons.map(({ key, label, icon, color, bg }) => {
    const val = data[key];
    const display = key === 'totalSpent' ? fmt(val.value) : val.value.toLocaleString();
    const change = val.change >= 0
      ? `<span class="stat-change up"><i class="fa-solid fa-arrow-up"></i> ${val.change}% this month</span>`
      : `<span class="stat-change down"><i class="fa-solid fa-arrow-down"></i> ${Math.abs(val.change)}% this month</span>`;
    return `
      <div class="stat-card">
        <div class="stat-icon" style="background:${bg};color:${color}"><i class="fa-solid ${icon}"></i></div>
        <div class="stat-label">${label}</div>
        <div class="stat-value" style="color:${color}">${display}</div>
        ${change}
      </div>`;
  }).join('');
}

/* ── Load Notifications ──────────────────────────────────── */
async function loadNotifications() {
  const data = await apiFetch('/dashboard/notifications');
  if (!data) return;

  const colors = { info: '#6c63ff', success: '#22d3a5', warning: '#fbbf24', error: '#f87171' };
  $('notifList').innerHTML = data.map(n => `
    <li class="notif-item">
      <div class="notif-dot" style="background:${colors[n.type] || '#6c63ff'}"></div>
      <div>
        <div>${n.message}</div>
        <div class="time">${fmtDate(n.date)}</div>
      </div>
    </li>`).join('');
}

/* ── Load Activity ───────────────────────────────────────── */
async function loadActivity() {
  const $tl = $('timeline');
  $tl.innerHTML = '<p class="loading-text"><i class="fa-solid fa-spinner fa-spin"></i> Loading…</p>';
  const data = await apiFetch('/dashboard/activity');
  if (!data) { $tl.innerHTML = '<p class="loading-text">Failed to load activity.</p>'; return; }

  const colors = { order: '#6c63ff', delivery: '#22d3a5', payment: '#fbbf24', account: '#a78bfa' };
  const icons  = { order: 'fa-bag-shopping', delivery: 'fa-truck', payment: 'fa-credit-card', account: 'fa-user' };

  $tl.innerHTML = data.map(a => `
    <div class="timeline-item">
      <div class="timeline-icon"
           style="background:${colors[a.type] || '#6c63ff'}22;color:${colors[a.type] || '#6c63ff'}">
        <i class="fa-solid ${icons[a.type] || 'fa-circle'}"></i>
      </div>
      <div class="timeline-body">
        <div class="t-title">${a.title}</div>
        <div class="t-desc">${a.description}</div>
        <div class="t-time">${fmtDate(a.date)}</div>
      </div>
    </div>`).join('');
}

/* ── Load Orders ─────────────────────────────────────────── */
async function loadOrders() {
  const $body = $('ordersBody');
  $body.innerHTML = '<tr><td colspan="5" class="loading-text"><i class="fa-solid fa-spinner fa-spin"></i> Loading…</td></tr>';
  const data = await apiFetch('/dashboard/orders');
  if (!data) { $body.innerHTML = '<tr><td colspan="5" class="loading-text">Failed to load orders.</td></tr>'; return; }
  allOrders = data;
  renderOrders(allOrders);
}

function renderOrders(orders) {
  const $body = $('ordersBody');
  if (!orders.length) {
    $body.innerHTML = '<tr><td colspan="5" class="loading-text">No orders found.</td></tr>';
    return;
  }
  $body.innerHTML = orders.map(o => `
    <tr>
      <td><code>#${o.id}</code></td>
      <td>${o.productName}</td>
      <td>${fmtDate(o.date)}</td>
      <td>${fmt(o.amount)}</td>
      <td><span class="status-badge status-${o.status}">${o.status}</span></td>
    </tr>`).join('');
}

/* ── Order filters ───────────────────────────────────────── */
function filterOrders() {
  const q      = $('orderSearch').value.toLowerCase();
  const status = $('statusFilter').value;
  renderOrders(allOrders.filter(o =>
    (!q      || o.productName.toLowerCase().includes(q) || String(o.id).includes(q)) &&
    (!status || o.status === status)
  ));
}
$('orderSearch').addEventListener('input',  filterOrders);
$('statusFilter').addEventListener('change', filterOrders);

/* ── Settings form ───────────────────────────────────────── */
$('profileForm').addEventListener('submit', async e => {
  e.preventDefault();
  const payload = {
    name:     $('settingName').value,
    email:    $('settingEmail').value,
    phone:    $('settingPhone').value,
    location: $('settingLocation').value,
  };
  try {
    const res = await fetch(`${API}/dashboard/profile`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      showToast('✅ Profile updated successfully!', 'success');
      loadProfile();
    } else {
      showToast('❌ Update failed. Try again.', 'error');
    }
  } catch { showToast('❌ Network error.', 'error'); }
});

/* ── Dark mode toggle ────────────────────────────────────── */
$('togDark').addEventListener('change', e => {
  darkMode = e.target.checked;
  document.documentElement.style.setProperty('--bg',  darkMode ? '#0f1117' : '#f0f2f8');
  document.documentElement.style.setProperty('--bg2', darkMode ? '#1a1d27' : '#ffffff');
  document.documentElement.style.setProperty('--bg3', darkMode ? '#22263a' : '#f4f6fc');
  document.documentElement.style.setProperty('--text', darkMode ? '#e2e8f0' : '#1a1d27');
  showToast(darkMode ? '🌙 Dark mode on' : '☀️ Light mode on');
});

/* ── Boot ────────────────────────────────────────────────── */
(async () => {
  await Promise.all([loadProfile(), loadStats(), loadNotifications()]);
})();
