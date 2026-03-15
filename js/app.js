// app.js — Main application: routing, home, progress

// ——— Spain Illustration SVGs (colorful) ———

// Flamenco dancer — GOLD dress (contrasts red hero background)
const SVG_DANCER = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 170 290">
  <!-- Hair -->
  <ellipse cx="85" cy="30" rx="24" ry="22" fill="#2C1810"/>
  <circle cx="93" cy="12" r="13" fill="#2C1810"/>
  <!-- Rose in hair -->
  <circle cx="102" cy="5" r="9" fill="#FF4466"/>
  <circle cx="102" cy="5" r="6" fill="#CC1133"/>
  <circle cx="99" cy="3" r="3.5" fill="#FF88AA"/>
  <!-- Face (warm skin) -->
  <ellipse cx="85" cy="44" rx="20" ry="22" fill="#F4A574"/>
  <!-- Eyes -->
  <circle cx="77" cy="40" r="5" fill="#2C1810"/>
  <circle cx="93" cy="40" r="5" fill="#2C1810"/>
  <circle cx="78" cy="39" r="2" fill="white"/>
  <circle cx="94" cy="39" r="2" fill="white"/>
  <!-- Eyebrows -->
  <path d="M71 32 Q77 29 83 32" stroke="#2C1810" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <path d="M87 32 Q93 29 99 32" stroke="#2C1810" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <!-- Cheeks -->
  <ellipse cx="73" cy="47" rx="7" ry="5" fill="#E8A898" opacity="0.6"/>
  <ellipse cx="97" cy="47" rx="7" ry="5" fill="#E8A898" opacity="0.6"/>
  <!-- Smile -->
  <path d="M76 54 Q85 60 94 54" stroke="#C85050" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <!-- Neck -->
  <rect x="78" y="64" width="14" height="13" rx="5" fill="#F4A574"/>
  <!-- Arms (skin) -->
  <path d="M67 82 C54 71 39 53 27 29" stroke="#F4A574" stroke-width="12" stroke-linecap="round" fill="none"/>
  <path d="M103 82 C116 71 131 53 143 29" stroke="#F4A574" stroke-width="12" stroke-linecap="round" fill="none"/>
  <!-- Sleeves (gold tint) -->
  <path d="M67 82 C54 71 39 53 27 29" stroke="#FFD700" stroke-width="14" stroke-linecap="round" fill="none" opacity="0.45"/>
  <path d="M103 82 C116 71 131 53 143 29" stroke="#FFD700" stroke-width="14" stroke-linecap="round" fill="none" opacity="0.45"/>
  <!-- Castanets -->
  <circle cx="25" cy="27" r="12" fill="white" opacity="0.95"/>
  <circle cx="25" cy="27" r="8" fill="#FF4466"/>
  <circle cx="25" cy="27" r="4.5" fill="#CC1133"/>
  <circle cx="145" cy="27" r="12" fill="white" opacity="0.95"/>
  <circle cx="145" cy="27" r="8" fill="#FF4466"/>
  <circle cx="145" cy="27" r="4.5" fill="#CC1133"/>
  <!-- GOLD dress torso -->
  <path d="M65 77 Q69 94 72 110 L98 110 Q101 94 105 77 Z" fill="#FFD700"/>
  <!-- Neckline detail -->
  <path d="M70 78 Q85 87 100 78" fill="#C4880A" opacity="0.7"/>
  <!-- GOLD dress skirt -->
  <path d="M70 110 C57 138 42 176 30 290 L140 290 C128 176 113 138 100 110 Z" fill="#FFD700"/>
  <!-- Skirt ruffles (white & dark gold) -->
  <path d="M34 162 Q85 148 136 162" stroke="white" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.9"/>
  <path d="M31 188 Q85 174 139 188" stroke="#C4880A" stroke-width="4.5" fill="none" stroke-linecap="round"/>
  <path d="M29 214 Q85 200 141 214" stroke="white" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.9"/>
  <path d="M28 240 Q85 226 142 240" stroke="#C4880A" stroke-width="4.5" fill="none" stroke-linecap="round"/>
  <path d="M28 263 Q85 250 142 263" stroke="white" stroke-width="4.5" fill="none" stroke-linecap="round" opacity="0.9"/>
  <path d="M28 280 Q85 269 142 280" stroke="#C4880A" stroke-width="3.5" fill="none" stroke-linecap="round"/>
</svg>`;

// Colorful fan — for Listening card
const SVG_FAN_CARD = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 80">
  <!-- Fan fabric fill -->
  <path d="M45 75 L8 24 Q19 10 34 4 Z" fill="#E8323A" opacity="0.7"/>
  <path d="M45 75 L34 4 Q45 0 56 4 Z" fill="#F7B731" opacity="0.8"/>
  <path d="M45 75 L56 4 Q71 10 82 24 Z" fill="#E8323A" opacity="0.7"/>
  <!-- Arc top -->
  <path d="M8 24 Q45 -12 82 24" stroke="#C0232A" stroke-width="2.5" fill="none"/>
  <!-- Sticks -->
  <line x1="45" y1="75" x2="8" y2="24" stroke="#8B5E3C" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="45" y1="75" x2="19" y2="10" stroke="#8B5E3C" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="45" y1="75" x2="34" y2="4" stroke="#8B5E3C" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="45" y1="75" x2="45" y2="2" stroke="#8B5E3C" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="45" y1="75" x2="56" y2="4" stroke="#8B5E3C" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="45" y1="75" x2="71" y2="10" stroke="#8B5E3C" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="45" y1="75" x2="82" y2="24" stroke="#8B5E3C" stroke-width="2.5" stroke-linecap="round"/>
  <!-- Gold dots -->
  <circle cx="20" cy="14" r="2.5" fill="#F7B731"/>
  <circle cx="35" cy="6" r="2.5" fill="#F7B731"/>
  <circle cx="55" cy="6" r="2.5" fill="#F7B731"/>
  <circle cx="70" cy="14" r="2.5" fill="#F7B731"/>
  <!-- Pivot -->
  <circle cx="45" cy="75" r="5.5" fill="#F7B731"/>
  <circle cx="45" cy="75" r="3" fill="#8B5E3C"/>
</svg>`;

// Sun with face — for Reading card
const SVG_SUN_CARD = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
  <circle cx="40" cy="40" r="28" fill="#FFE066" opacity="0.35"/>
  <circle cx="40" cy="40" r="19" fill="#F7B731"/>
  <circle cx="40" cy="40" r="15" fill="#FFD166"/>
  <!-- Face -->
  <circle cx="35" cy="37" r="3.5" fill="#E8A020"/>
  <circle cx="45" cy="37" r="3.5" fill="#E8A020"/>
  <circle cx="35.5" cy="36" r="1.2" fill="white"/>
  <circle cx="45.5" cy="36" r="1.2" fill="white"/>
  <path d="M34 45 Q40 50 46 45" stroke="#C87010" stroke-width="2" fill="none" stroke-linecap="round"/>
  <!-- Rays -->
  <line x1="40" y1="5" x2="40" y2="16" stroke="#F7B731" stroke-width="4.5" stroke-linecap="round"/>
  <line x1="40" y1="64" x2="40" y2="75" stroke="#F7B731" stroke-width="4.5" stroke-linecap="round"/>
  <line x1="5" y1="40" x2="16" y2="40" stroke="#F7B731" stroke-width="4.5" stroke-linecap="round"/>
  <line x1="64" y1="40" x2="75" y2="40" stroke="#F7B731" stroke-width="4.5" stroke-linecap="round"/>
  <line x1="14" y1="14" x2="22" y2="22" stroke="#F7B731" stroke-width="4.5" stroke-linecap="round"/>
  <line x1="58" y1="58" x2="66" y2="66" stroke="#F7B731" stroke-width="4.5" stroke-linecap="round"/>
  <line x1="66" y1="14" x2="58" y2="22" stroke="#F7B731" stroke-width="4.5" stroke-linecap="round"/>
  <line x1="22" y1="58" x2="14" y2="66" stroke="#F7B731" stroke-width="4.5" stroke-linecap="round"/>
</svg>`;

// Realistic guitar — for Speaking card
const SVG_GUITAR_CARD = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 125">
  <!-- Headstock -->
  <rect x="23" y="2" width="14" height="20" rx="4" fill="#8B5E3C"/>
  <!-- Tuning pegs -->
  <circle cx="21" cy="8" r="4.5" fill="#F7B731"/>
  <circle cx="39" cy="8" r="4.5" fill="#F7B731"/>
  <circle cx="21" cy="17" r="4.5" fill="#F7B731"/>
  <circle cx="39" cy="17" r="4.5" fill="#F7B731"/>
  <!-- Nut -->
  <rect x="22" y="21" width="16" height="3" rx="1" fill="#F5E6C8"/>
  <!-- Neck -->
  <rect x="25" y="23" width="10" height="50" fill="#C4975A"/>
  <!-- Frets -->
  <line x1="24" y1="30" x2="36" y2="30" stroke="#D4C090" stroke-width="1.2"/>
  <line x1="24" y1="38" x2="36" y2="38" stroke="#D4C090" stroke-width="1.2"/>
  <line x1="24" y1="46" x2="36" y2="46" stroke="#D4C090" stroke-width="1.2"/>
  <line x1="24" y1="54" x2="36" y2="54" stroke="#D4C090" stroke-width="1.2"/>
  <line x1="24" y1="62" x2="36" y2="62" stroke="#D4C090" stroke-width="1.2"/>
  <!-- Body upper -->
  <ellipse cx="30" cy="85" rx="18" ry="14" fill="#8B5E3C"/>
  <ellipse cx="25" cy="83" rx="6" ry="8" fill="#A0693D" opacity="0.55"/>
  <!-- Waist -->
  <rect x="19" y="91" width="22" height="10" fill="#7A5230"/>
  <!-- Body lower -->
  <ellipse cx="30" cy="107" rx="22" ry="17" fill="#8B5E3C"/>
  <ellipse cx="25" cy="105" rx="8" ry="10" fill="#A0693D" opacity="0.45"/>
  <!-- Sound hole -->
  <circle cx="30" cy="104" r="7.5" fill="#1A0E00"/>
  <circle cx="30" cy="104" r="7.5" fill="none" stroke="#F7B731" stroke-width="1.2"/>
  <!-- Bridge -->
  <rect x="22" y="115" width="16" height="4" rx="2" fill="#5A3520"/>
  <!-- Strings -->
  <line x1="27" y1="23" x2="26" y2="118" stroke="#D4C090" stroke-width="0.9" opacity="0.9"/>
  <line x1="30" y1="23" x2="30" y2="118" stroke="#D4C090" stroke-width="0.9" opacity="0.9"/>
  <line x1="33" y1="23" x2="34" y2="118" stroke="#D4C090" stroke-width="0.9" opacity="0.9"/>
</svg>`;

// Golden feather quill — for Writing card
const SVG_QUILL_CARD = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 100">
  <!-- Feather vane right (gold) -->
  <path d="M68 5 C72 16 76 28 71 40 C66 52 57 60 48 68 C40 75 32 80 18 98 C30 52 52 22 68 5 Z" fill="#F7B731" opacity="0.9"/>
  <!-- Feather vane left (warm tan) -->
  <path d="M68 5 C60 10 50 17 43 26 C35 36 27 48 20 60 C14 70 10 80 18 98 C30 52 52 22 68 5 Z" fill="#E8C066" opacity="0.85"/>
  <!-- Shaft -->
  <path d="M68 5 C52 22 30 52 18 98" stroke="#8B5E3C" stroke-width="2.5" stroke-linecap="round" fill="none"/>
  <!-- Barbs right side -->
  <path d="M62 13 C57 19 50 24 43 30" stroke="#C4975A" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  <path d="M56 22 C51 28 44 33 37 39" stroke="#C4975A" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  <path d="M50 32 C45 38 38 43 31 49" stroke="#C4975A" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  <path d="M44 43 C39 49 32 54 25 60" stroke="#C4975A" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  <!-- Barbs left side -->
  <path d="M63 15 C69 22 72 28 69 35" stroke="#C4975A" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  <path d="M57 24 C63 31 66 37 63 44" stroke="#C4975A" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  <path d="M51 34 C57 41 60 47 57 54" stroke="#C4975A" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  <!-- Nib tip -->
  <path d="M21 90 L15 100 L18 98 Z" fill="#2C1810"/>
  <!-- Ink drop -->
  <ellipse cx="15" cy="100" rx="4" ry="3" fill="#1A1A2E"/>
  <ellipse cx="15" cy="100" rx="2.5" ry="1.8" fill="#5050C0" opacity="0.7"/>
</svg>`;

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
    <!-- Hero with GOLD dancer — rich illustrated -->
    <div class="hero" style="min-height:220px;padding-bottom:0;background:linear-gradient(140deg,#B71C1C 0%,#C62828 40%,#8B0000 100%)">
      <!-- Scattered decorative elements -->
      <div style="position:absolute;left:10px;top:18px;font-size:20px;opacity:0.4;z-index:1">♪</div>
      <div style="position:absolute;left:34px;top:52px;font-size:14px;opacity:0.25;z-index:1">♫</div>
      <div style="position:absolute;left:14px;bottom:48px;font-size:16px;opacity:0.3;z-index:1">★</div>
      <div style="position:absolute;left:44px;bottom:22px;font-size:13px;opacity:0.2;z-index:1">✦</div>
      <!-- Gold dancer -->
      <div style="position:absolute;right:0;bottom:0;width:152px;z-index:1;pointer-events:none;filter:drop-shadow(-4px 0 10px rgba(0,0,0,0.4))">
        ${SVG_DANCER}
      </div>
      <div style="position:relative;z-index:2;max-width:calc(100% - 152px);padding:32px 0 40px 0">
        <div style="font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:rgba(255,255,255,0.55);margin-bottom:6px">ESPAÑOL</div>
        <div style="font-size:28px;font-weight:900;color:white;line-height:1.1;text-shadow:0 2px 8px rgba(0,0,0,0.3);margin-bottom:4px">Spanish<br>Practice</div>
        <div style="font-size:13px;color:rgba(255,255,255,0.75);margin-bottom:14px">English → Spanish · All levels</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <div style="background:rgba(247,183,49,0.9);color:#5D3A00;font-size:12px;font-weight:700;padding:5px 12px;border-radius:20px">🔥 ${s.streak || 0} day streak</div>
          <div style="background:rgba(255,255,255,0.2);color:white;font-size:12px;font-weight:600;padding:5px 12px;border-radius:20px;backdrop-filter:blur(4px)">⭐ ${s.xp} XP</div>
        </div>
      </div>
    </div>

    <!-- Spain flag stripe -->
    <div style="display:flex;height:8px">
      <div style="flex:1;background:#C60B1E"></div>
      <div style="flex:2;background:#F1BF00"></div>
      <div style="flex:1;background:#C60B1E"></div>
    </div>

    <div class="container page-enter">

      <!-- Progress bar -->
      <div style="background:white;border-radius:16px;padding:14px 16px;margin-bottom:16px;box-shadow:0 2px 12px rgba(0,0,0,0.07)">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <div>
            <div style="font-weight:800;font-size:15px;color:var(--text)">${level}</div>
            <div style="font-size:11px;color:var(--muted);margin-top:1px">${s.xp} / ${nextXP} XP to next level</div>
          </div>
          <div style="text-align:right">
            <div style="font-size:22px;font-weight:800;color:#C62828">${pct}%</div>
            <div style="font-size:10px;color:var(--muted)">complete</div>
          </div>
        </div>
        <div style="background:#F0F0F5;border-radius:99px;height:10px;overflow:hidden">
          <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,#C62828,#F7B731);border-radius:99px;transition:width 0.5s"></div>
        </div>
      </div>

      <!-- Modules — bold full-color cards -->
      <div style="font-size:13px;font-weight:700;color:var(--muted);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:10px">Practice Modules</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px">

        <div data-nav="listening" style="cursor:pointer;border-radius:20px;background:linear-gradient(145deg,#E65100,#FF8F00);padding:20px 14px;position:relative;overflow:hidden;box-shadow:0 4px 16px rgba(230,81,0,0.35)">
          <div style="position:absolute;top:-8px;right:-8px;font-size:64px;opacity:0.15;line-height:1">🪗</div>
          <div style="font-size:42px;margin-bottom:8px;filter:drop-shadow(0 2px 6px rgba(0,0,0,0.2))">🪗</div>
          <div style="font-size:15px;font-weight:800;color:white;margin-bottom:2px">Listening</div>
          <div style="font-size:11px;color:rgba(255,255,255,0.8)">Vocab & situations</div>
        </div>

        <div data-nav="reading" style="cursor:pointer;border-radius:20px;background:linear-gradient(145deg,#F57F17,#F9A825);padding:20px 14px;position:relative;overflow:hidden;box-shadow:0 4px 16px rgba(245,127,23,0.35)">
          <div style="position:absolute;top:-8px;right:-8px;font-size:64px;opacity:0.15;line-height:1">☀️</div>
          <div style="font-size:42px;margin-bottom:8px;filter:drop-shadow(0 2px 6px rgba(0,0,0,0.15))">☀️</div>
          <div style="font-size:15px;font-weight:800;color:white;margin-bottom:2px">Reading</div>
          <div style="font-size:11px;color:rgba(255,255,255,0.85)">Texts & comprehension</div>
        </div>

        <div data-nav="speaking" style="cursor:pointer;border-radius:20px;background:linear-gradient(145deg,#880E4F,#C62828);padding:20px 14px;position:relative;overflow:hidden;box-shadow:0 4px 16px rgba(136,14,79,0.35)">
          <div style="position:absolute;top:-8px;right:-8px;font-size:64px;opacity:0.15;line-height:1">🎸</div>
          <div style="font-size:42px;margin-bottom:8px;filter:drop-shadow(0 2px 6px rgba(0,0,0,0.2))">🎸</div>
          <div style="font-size:15px;font-weight:800;color:white;margin-bottom:2px">Speaking</div>
          <div style="font-size:11px;color:rgba(255,255,255,0.8)">Voice + AI chat</div>
          <div style="position:absolute;top:10px;right:10px;background:rgba(255,255,255,0.25);color:white;font-size:9px;font-weight:700;padding:2px 8px;border-radius:99px;letter-spacing:0.5px">HOT</div>
        </div>

        <div data-nav="writing" style="cursor:pointer;border-radius:20px;background:linear-gradient(145deg,#0D47A1,#1565C0);padding:20px 14px;position:relative;overflow:hidden;box-shadow:0 4px 16px rgba(13,71,161,0.35)">
          <div style="position:absolute;top:-8px;right:-8px;font-size:64px;opacity:0.15;line-height:1">🪶</div>
          <div style="font-size:42px;margin-bottom:8px;filter:drop-shadow(0 2px 6px rgba(0,0,0,0.2))">🪶</div>
          <div style="font-size:15px;font-weight:800;color:white;margin-bottom:2px">Writing</div>
          <div style="font-size:11px;color:rgba(255,255,255,0.8)">AI-powered feedback</div>
          <div style="position:absolute;top:10px;right:10px;background:rgba(255,255,255,0.25);color:white;font-size:9px;font-weight:700;padding:2px 8px;border-radius:99px;letter-spacing:0.5px">AI</div>
        </div>

      </div>

      <!-- Stats row -->
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-bottom:16px">
        <div style="background:white;border-radius:16px;padding:14px 10px;text-align:center;box-shadow:0 2px 10px rgba(0,0,0,0.06)">
          <div style="font-size:24px;font-weight:900;color:#C62828">${s.xp}</div>
          <div style="font-size:10px;color:var(--muted);font-weight:600;text-transform:uppercase;letter-spacing:0.5px">XP</div>
        </div>
        <div style="background:white;border-radius:16px;padding:14px 10px;text-align:center;box-shadow:0 2px 10px rgba(0,0,0,0.06)">
          <div style="font-size:24px;font-weight:900;color:#C62828">${s.streak || 0}</div>
          <div style="font-size:10px;color:var(--muted);font-weight:600;text-transform:uppercase;letter-spacing:0.5px">Streak</div>
        </div>
        <div style="background:white;border-radius:16px;padding:14px 10px;text-align:center;box-shadow:0 2px 10px rgba(0,0,0,0.06)">
          <div style="font-size:24px;font-weight:900;color:#C62828">${(s.sessions.listening || 0) + (s.sessions.reading || 0) + (s.sessions.speaking || 0) + (s.sessions.writing || 0)}</div>
          <div style="font-size:10px;color:var(--muted);font-weight:600;text-transform:uppercase;letter-spacing:0.5px">Sessions</div>
        </div>
      </div>

      <!-- Daily tip — Spanish-themed -->
      <div style="background:linear-gradient(135deg,#1A1A2E,#16213E);border-radius:20px;padding:18px;margin-bottom:16px;position:relative;overflow:hidden">
        <div style="position:absolute;top:-10px;right:-10px;font-size:60px;opacity:0.06">💡</div>
        <div style="font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(247,183,49,0.8);margin-bottom:8px">💡 Tip del Día</div>
        <div style="font-size:14px;font-weight:500;color:white;line-height:1.6">${getDailyTip()}</div>
      </div>

      <!-- Spanish phrase of the day -->
      <div style="background:linear-gradient(135deg,#FFF8E1,#FFF3CD);border-radius:20px;padding:18px;margin-bottom:16px;border:1.5px solid #F7B731">
        <div style="font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#8B6914;margin-bottom:8px">🇪🇸 Frase del Día</div>
        <div style="font-size:18px;font-weight:700;color:#5D3A00;margin-bottom:4px">"¡El que quiere, puede!"</div>
        <div style="font-size:13px;color:#8B6914;font-style:italic">Those who want to, can!</div>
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
