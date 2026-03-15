// writing.js — Writing practice with Gemini AI feedback

function renderWriting() {
  const app = document.getElementById('app');
  let level = 'beginner';
  let promptIndex = 0;
  let userText = '';
  let feedback = null;
  let loading = false;
  let mode = 'write'; // 'write' | 'feedback'

  const GEMINI_KEY_STORAGE = 'spanishAI_gemini_key';

  function getPrompts() {
    return SPANISH_DATA.writingPrompts[level] || [];
  }

  function getApiKey() {
    return localStorage.getItem(GEMINI_KEY_STORAGE) || '';
  }

  function saveApiKey(key) {
    localStorage.setItem(GEMINI_KEY_STORAGE, key.trim());
  }

  function randomPromptIndex() {
    const prompts = getPrompts();
    return Math.floor(Math.random() * prompts.length);
  }

  async function callGemini(userSpanish, prompt) {
    const apiKey = getApiKey();
    if (!apiKey) return null;

    const systemPrompt = `You are an encouraging Spanish language tutor. The student is an English speaker learning Spanish.

The student was given this writing prompt: "${prompt}"

The student wrote: "${userSpanish}"

Please provide feedback in the following format (use plain text, not markdown):

SCORE: [number from 0 to 100]

WHAT YOU DID WELL:
[1-2 sentences about strengths]

CORRECTIONS:
[List the main errors with explanations. If there are none, say "No major errors!"]

IMPROVED VERSION:
[Provide a corrected or improved version of their text]

VOCABULARY TIP:
[One useful Spanish word or phrase related to the topic]

Keep the feedback encouraging, clear, and concise. Write everything in English.`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: systemPrompt }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 600 }
      })
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err?.error?.message || `API error ${res.status}`);
    }

    const data = await res.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || null;
  }

  function extractScore(feedbackText) {
    const match = feedbackText.match(/SCORE:\s*(\d+)/i);
    return match ? parseInt(match[1]) : null;
  }

  // ——— VIEWS ———

  function renderApiSetup() {
    const key = getApiKey();
    if (key) return ''; // Key already set

    return `
      <div class="api-setup-card">
        <div style="font-size:28px;margin-bottom:8px">🤖</div>
        <div style="font-weight:700;margin-bottom:6px">Enable AI Writing Feedback</div>
        <div style="font-size:13px;color:var(--muted);margin-bottom:14px">
          Add your free Gemini API key to get instant AI feedback on your Spanish writing.
          <br><strong>100% free</strong> — just needs a Google account.
        </div>
        <input class="api-input" id="api-key-input" type="password" placeholder="Paste your Gemini API key here" value="">
        <button class="btn btn-secondary" id="save-key-btn">Save API Key</button>
        <div style="font-size:11px;color:var(--muted);margin-top:10px">
          Get your key at: aistudio.google.com → Get API key
        </div>
      </div>
    `;
  }

  function renderWriteView() {
    const prompts = getPrompts();
    const p = prompts[promptIndex];
    const hasKey = !!getApiKey();
    const wordCount = userText.trim() ? userText.trim().split(/\s+/).length : 0;

    return `
      ${renderApiSetup()}

      <div class="writing-prompt">
        <div class="writing-prompt-label">Writing Prompt ${promptIndex + 1} / ${prompts.length}</div>
        <div class="writing-prompt-text">${p.prompt}</div>
        <div class="writing-hint">💡 Hint: ${p.hint}</div>
      </div>

      <textarea
        class="writing-input"
        id="writing-input"
        placeholder="Write your answer in Spanish here..."
        spellcheck="false"
        autocorrect="off"
        autocapitalize="none"
      >${userText}</textarea>
      <div class="word-count">${wordCount} word${wordCount !== 1 ? 's' : ''}</div>

      <div style="display:flex;gap:10px;margin-bottom:12px">
        <button class="btn btn-outline btn-sm" style="flex:1" id="new-prompt-btn">New Prompt</button>
        <button class="btn btn-primary" style="flex:2" id="submit-btn" ${(!userText.trim() || loading) ? 'disabled' : ''}>
          ${loading ? 'Analyzing...' : hasKey ? '✨ Get AI Feedback' : '📝 Check Writing'}
        </button>
      </div>

      ${!hasKey ? `
        <div class="card" style="background:#FFF8E1;border:1px solid #F7B731;padding:14px">
          <div style="font-size:13px;color:#8B6914">
            <strong>No API key set.</strong> Basic pattern checking will be used.
            Add your free Gemini API key above for full AI feedback.
          </div>
        </div>` : ''}
    `;
  }

  function renderFeedbackView() {
    const prompts = getPrompts();
    const p = prompts[promptIndex];
    const score = feedback ? extractScore(feedback) : null;
    const scoreClass = score >= 80 ? 'great' : score >= 60 ? 'ok' : 'low';

    return `
      <div class="card mb-12" style="padding:14px 16px">
        <div class="card-title" style="margin-bottom:8px">Your Writing</div>
        <div style="font-size:15px;line-height:1.6;color:var(--text);background:#F8F9FA;border-radius:10px;padding:12px">${userText}</div>
        <div style="font-size:12px;color:var(--muted);margin-top:6px;font-style:italic">Prompt: ${p.prompt}</div>
      </div>

      ${score !== null ? `
        <div class="card mb-12" style="display:flex;align-items:center;gap:16px">
          <div class="score-circle ${scoreClass}">${score}</div>
          <div>
            <div style="font-weight:700;font-size:16px">${score >= 80 ? 'Excellent!' : score >= 60 ? 'Good work!' : 'Keep practicing!'}</div>
            <div style="font-size:13px;color:var(--muted)">Writing score</div>
          </div>
        </div>
      ` : ''}

      <div class="ai-feedback">
        <div class="ai-feedback-header">
          🤖 AI Feedback
        </div>
        <div class="ai-feedback-body">${feedback || 'No feedback available.'}</div>
      </div>

      <div style="display:flex;gap:10px;margin-top:16px">
        <button class="btn btn-outline" style="flex:1" id="edit-btn">Edit My Answer</button>
        <button class="btn btn-primary" style="flex:1" id="next-prompt-btn">Next Prompt</button>
      </div>
    `;
  }

  function basicFeedback(text, prompt) {
    const wordCount = text.trim().split(/\s+/).length;
    const hasAccents = /[áéíóúüñ¿¡]/i.test(text);
    const sentences = text.split(/[.!?]+/).filter(s => s.trim());

    let fb = `SCORE: ${Math.min(60, 20 + wordCount * 2)}\n\n`;
    fb += `WHAT YOU DID WELL:\n`;
    if (wordCount > 5) fb += `Good effort! You wrote ${wordCount} words. `;
    if (hasAccents) fb += `Great job using Spanish accent marks! `;
    else fb += `Remember to include Spanish accent marks (á, é, í, ó, ú, ñ). `;
    fb += '\n\n';
    fb += `CORRECTIONS:\nFor detailed grammar feedback, please add your free Gemini API key in the settings above.\n\n`;
    fb += `VOCABULARY TIP:\nTry to vary your sentence starters — use "Además..." (Furthermore), "Sin embargo..." (However), or "Por eso..." (Therefore) to connect ideas.`;
    return fb;
  }

  // ——— RENDER ———

  function render() {
    app.innerHTML = `
      <div class="page-header" style="background:linear-gradient(135deg,#0D47A1,#1565C0);padding:0;overflow:hidden;min-height:160px;position:relative">
        <div style="position:absolute;top:-20px;right:-20px;font-size:140px;opacity:0.08;line-height:1">🪶</div>
        <div style="position:absolute;top:12px;left:16px;font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:rgba(255,255,255,0.6)">ESPAÑOL</div>
        <div style="position:relative;z-index:2;padding:36px 20px 24px 20px;display:flex;align-items:flex-end;gap:16px">
          <div style="font-size:72px;line-height:1;filter:drop-shadow(0 4px 12px rgba(0,0,0,0.3));flex-shrink:0">🪶</div>
          <div>
            <h1 style="font-size:32px;font-weight:800;margin:0 0 4px;color:white;text-shadow:0 2px 8px rgba(0,0,0,0.25)">Writing</h1>
            <p style="margin:0 0 12px;color:rgba(255,255,255,0.85);font-size:14px">Escribir y mejorar</p>
            <div style="display:flex;flex-wrap:wrap;gap:6px">
              <span style="background:rgba(255,255,255,0.2);color:white;font-size:11px;font-weight:600;padding:4px 10px;border-radius:20px;backdrop-filter:blur(4px)">✍️ Write Spanish</span>
              <span style="background:rgba(255,255,255,0.2);color:white;font-size:11px;font-weight:600;padding:4px 10px;border-radius:20px;backdrop-filter:blur(4px)">🤖 Gemini AI</span>
              <span style="background:rgba(255,255,255,0.2);color:white;font-size:11px;font-weight:600;padding:4px 10px;border-radius:20px;backdrop-filter:blur(4px)">📊 Score & Feedback</span>
            </div>
          </div>
        </div>
      </div>
      <div class="container page-enter">
        <div class="level-tabs">
          ${['beginner','intermediate','advanced'].map(l => `
            <button class="level-tab ${level === l ? 'active' : ''}" data-level="${l}">
              ${l.charAt(0).toUpperCase() + l.slice(1)}
            </button>`).join('')}
        </div>
        <div id="writing-content">
          ${mode === 'write' ? renderWriteView() : renderFeedbackView()}
        </div>
      </div>
    `;
    bindEvents();
  }

  function refreshContent() {
    const cont = document.getElementById('writing-content');
    if (!cont) return;
    cont.innerHTML = mode === 'write' ? renderWriteView() : renderFeedbackView();
    bindContentEvents();
  }

  function bindEvents() {
    document.querySelectorAll('.level-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        level = btn.dataset.level;
        promptIndex = randomPromptIndex();
        userText = '';
        feedback = null;
        mode = 'write';
        render();
      });
    });
    bindContentEvents();
  }

  function bindContentEvents() {
    const el = id => document.getElementById(id);

    // API key save
    el('save-key-btn')?.addEventListener('click', () => {
      const key = el('api-key-input')?.value?.trim();
      if (key) {
        saveApiKey(key);
        showToast('API key saved!');
        refreshContent();
      } else {
        showToast('Please enter a valid API key');
      }
    });

    // Textarea
    el('writing-input')?.addEventListener('input', (e) => {
      userText = e.target.value;
      // Update word count
      const wc = userText.trim() ? userText.trim().split(/\s+/).length : 0;
      const wcEl = document.querySelector('.word-count');
      if (wcEl) wcEl.textContent = `${wc} word${wc !== 1 ? 's' : ''}`;
      // Enable/disable submit
      const submitBtn = el('submit-btn');
      if (submitBtn) submitBtn.disabled = !userText.trim() || loading;
    });

    // New prompt
    el('new-prompt-btn')?.addEventListener('click', () => {
      const prompts = getPrompts();
      let newIdx;
      do { newIdx = Math.floor(Math.random() * prompts.length); }
      while (newIdx === promptIndex && prompts.length > 1);
      promptIndex = newIdx;
      userText = '';
      feedback = null;
      mode = 'write';
      refreshContent();
    });

    // Submit
    el('submit-btn')?.addEventListener('click', async () => {
      if (!userText.trim()) return;

      const prompts = getPrompts();
      const p = prompts[promptIndex];
      loading = true;
      refreshContent();

      try {
        const key = getApiKey();
        if (key) {
          feedback = await callGemini(userText, p.prompt);
          if (!feedback) feedback = basicFeedback(userText, p.prompt);
        } else {
          await new Promise(r => setTimeout(r, 600)); // simulate
          feedback = basicFeedback(userText, p.prompt);
        }
        mode = 'feedback';
      } catch (err) {
        console.error('Gemini error:', err);
        feedback = `Error getting AI feedback: ${err.message}\n\nPlease check your API key and try again.\n\n${basicFeedback(userText, p.prompt)}`;
        mode = 'feedback';
      }

      loading = false;
      refreshContent();
    });

    // Edit
    el('edit-btn')?.addEventListener('click', () => {
      mode = 'write';
      refreshContent();
    });

    // Next prompt
    el('next-prompt-btn')?.addEventListener('click', () => {
      const prompts = getPrompts();
      promptIndex = (promptIndex + 1) % prompts.length;
      userText = '';
      feedback = null;
      mode = 'write';
      refreshContent();
    });
  }

  render();
}
