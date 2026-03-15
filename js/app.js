// app.js — Main application: routing, home, progress

// ——— State ———
const STATE_KEY = 'spanishAI_state';

function loadState() {
  try {
    const s = localStorage.getItem(STATE_KEY);
    return s ? JSON.parse(s) : defaultState();
  } catch { return defaultState(); }
}

function defaultState() {
  return {
    streak: 0,
    lastActive: null,
    xp: 0,
    sessions: { listening: 0, reading: 0, speaking: 0, writing: 0 }
  };
}

function saveState(s) {
  localStorage.setItem(STATE_KEY, JSON.stringify(s));
}

function getState() { return loadState(); }

function addXP(amount) {
  const s = loadState();
  s.xp = (s.xp || 0) + amount;
  // Streak logic
  const today = new Date().toDateString();
  if (s.lastActive !== today) {
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    s.streak = s.lastActive === yesterday ? (s.streak || 0) + 1 : 1;
    s.lastActive = today;
  }
  saveState(s);
}

// ——— Router ———
let currentPage = 'home';

function navigate(page) {
  currentPage = page;
  document.querySelectorAll('.nav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.page === page);
  });
  window.speechSynthesis?.cancel();
  switch (page) {
    case 'home':      renderHome();      break;
    case 'listening': renderListening(); break;
    case 'reading':   renderReading();   break;
    case 'speaking':  renderSpeaking();  break;
    case 'writing':   renderWriting();   break;
  }
}

// ——— Home Page ———
function renderHome() {
  const s = getState();
  const app = document.getElementById('app');

  const level = s.xp < 200 ? 'Beginner' : s.xp < 600 ? 'Intermediate' : 'Advanced';
  const nextXP = s.xp < 200 ? 200 : s.xp < 600 ? 600 : 1000;
  const pct = Math.min(100, Math.round((s.xp / nextXP) * 100));

  app.innerHTML = `
    <div class="hero">
      <div class="hero-greeting">¡Hola! Ready to learn? 🇪🇸</div>
      <div class="hero-title">Spanish Practice</div>
      <div class="hero-subtitle">English → Spanish · All levels</div>
      <div class="streak-badge">🔥 ${s.streak || 0} day streak</div>
    </div>

    <div class="container page-enter">

      <!-- Progress -->
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
          <div>
            <div style="font-weight:700;font-size:15px">${level}</div>
            <div style="font-size:12px;color:var(--muted)">${s.xp} / ${nextXP} XP to next level</div>
          </div>
          <div style="font-size:28px">⭐</div>
        </div>
        <div class="progress-bar-wrap">
          <div class="progress-bar-fill" style="width:${pct}%"></div>
        </div>
      </div>

      <!-- Modules -->
      <div class="card-title">Practice Modules</div>
      <div class="module-grid">
        <div class="module-card" data-nav="listening">
          <span class="module-icon">🎧</span>
          <div class="module-label">Listening</div>
          <div class="module-desc">Vocab & audio quiz</div>
        </div>
        <div class="module-card" data-nav="reading">
          <span class="module-icon">📖</span>
          <div class="module-label">Reading</div>
          <div class="module-desc">Texts & comprehension</div>
        </div>
        <div class="module-card featured" data-nav="speaking">
          <span class="module-icon">🎤</span>
          <div class="module-label">Speaking</div>
          <div class="module-desc">Voice recognition</div>
          <span class="module-badge">FEATURED</span>
        </div>
        <div class="module-card featured" data-nav="writing">
          <span class="module-icon">✍️</span>
          <div class="module-label">Writing</div>
          <div class="module-desc">AI-powered feedback</div>
          <span class="module-badge">AI</span>
        </div>
      </div>

      <!-- Stats -->
      <div class="card mt-16">
        <div class="card-title">Your Stats</div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;text-align:center">
          <div>
            <div class="stat-num">${s.xp}</div>
            <div class="stat-label">Total XP</div>
          </div>
          <div>
            <div class="stat-num">${s.streak || 0}</div>
            <div class="stat-label">Day Streak</div>
          </div>
          <div>
            <div class="stat-num">${(s.sessions.listening || 0) + (s.sessions.reading || 0) + (s.sessions.speaking || 0) + (s.sessions.writing || 0)}</div>
            <div class="stat-label">Sessions</div>
          </div>
        </div>
      </div>

      <!-- Quick tip -->
      <div class="card" style="background:linear-gradient(135deg,#1A1A2E,#16213E);color:white">
        <div style="font-size:12px;opacity:0.6;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:6px">Daily Tip</div>
        <div style="font-size:15px;font-weight:600;line-height:1.5">${getDailyTip()}</div>
      </div>

      <!-- About -->
      <div class="card" style="text-align:center;padding:16px">
        <div style="font-size:13px;color:var(--muted);line-height:1.6">
          SpanishAI · Learn Spanish in English<br>
          <strong>Speaking</strong> uses your iPhone microphone · <strong>Writing</strong> uses free Gemini AI
        </div>
      </div>

    </div>
  `;

  document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', () => navigate(el.dataset.nav));
  });
}

function getDailyTip() {
  const tips = [
    'In Spanish, adjectives usually come <strong>after</strong> the noun. "Un coche rojo" = A red car.',
    'The verb <strong>ser</strong> is for permanent traits. The verb <strong>estar</strong> is for temporary states.',
    '"Llevar + gerund" expresses duration: <strong>"Llevo dos horas estudiando"</strong> = I\'ve been studying for two hours.',
    'Spanish has two past tenses: <strong>pretérito indefinido</strong> (completed actions) and <strong>pretérito imperfecto</strong> (habits/descriptions in the past).',
    'The subjunctive mood is used after expressions of doubt, emotion, or desire: <strong>"Espero que vengas"</strong> = I hope you come.',
    'In Spanish, subject pronouns (yo, tú, él...) are often <strong>omitted</strong> because the verb ending shows who the subject is.',
    '<strong>"Por"</strong> and <strong>"para"</strong> both mean "for" but are used in different contexts. "Para" expresses purpose; "por" expresses reason.',
    'To make something negative in Spanish, just add <strong>"no"</strong> before the verb: "No entiendo" = I don\'t understand.',
  ];
  const idx = new Date().getDate() % tips.length;
  return tips[idx];
}

// ——— Toast helper (global) ———
function showToast(msg) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2200);
}

// ——— Service Worker ———
function registerSW() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(console.warn);
  }
}

// ——— Init ———
document.addEventListener('DOMContentLoaded', () => {
  // Update streak on open
  addXP(0);

  // Nav buttons
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => navigate(btn.dataset.page));
  });

  // Start on home
  navigate('home');

  // Register SW for offline support
  registerSW();
});
