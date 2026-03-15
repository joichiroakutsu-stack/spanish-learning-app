// reading.js — Reading passages + comprehension questions

function renderReading() {
  const app = document.getElementById('app');
  let level = 'beginner';
  let mode = 'list'; // 'list' | 'read' | 'quiz' | 'result'
  let currentText = null;
  let showTranslation = false;
  let qIndex = 0;
  let score = 0;
  let answers = [];
  let answered = false;

  function getTexts() {
    return SPANISH_DATA.readingTexts.filter(t => t.level === level);
  }

  function speak(text) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'es-ES';
    u.rate = 0.8;
    window.speechSynthesis.speak(u);
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ——— VIEWS ———

  function renderList() {
    const texts = getTexts();
    if (!texts.length) return `<div class="card text-center text-muted" style="padding:40px">No texts for this level yet. Check back soon!</div>`;
    return texts.map((t, i) => `
      <div class="card" style="cursor:pointer" data-text-id="${t.id}">
        <div style="display:flex;align-items:center;gap:12px">
          <div style="font-size:36px">📄</div>
          <div style="flex:1">
            <div style="font-weight:700;font-size:16px">${t.title}</div>
            <div style="font-size:12px;color:var(--muted);margin-top:3px">${t.questions.length} questions · ${t.vocabulary.length} vocab words</div>
          </div>
          <div style="font-size:20px;color:var(--muted)">&#8250;</div>
        </div>
      </div>`).join('');
  }

  function renderReadView() {
    const t = currentText;
    return `
      <div class="card">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px">
          <button class="card-nav-btn" id="back-list-btn" style="width:36px;height:36px;font-size:16px">&#8592;</button>
          <div style="flex:1">
            <div style="font-weight:700;font-size:17px">${t.title}</div>
            <span class="badge badge-red">${level}</span>
          </div>
          <button class="speak-btn-card" id="read-speak-btn" style="margin:0">&#128266;</button>
        </div>

        <div class="reading-text" id="read-content">${t.spanish}</div>

        <button class="translation-toggle" id="translation-toggle">
          ${showTranslation ? '🙈 Hide Translation' : '👁 Show Translation'}
        </button>

        ${showTranslation ? `<div class="reading-text" style="color:var(--muted);font-style:italic;font-size:14px">${t.english}</div>` : ''}
      </div>

      <div class="card">
        <div class="card-title">Key Vocabulary</div>
        <div>${t.vocabulary.map(v => `
          <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #F0F0F5">
            <strong style="color:var(--red)">${v.word}</strong>
            <span style="color:var(--muted)">${v.meaning}</span>
          </div>`).join('')}
        </div>
      </div>

      <button class="btn btn-primary" id="start-quiz-btn">Take Comprehension Quiz</button>
    `;
  }

  function renderQuizView() {
    if (qIndex >= currentText.questions.length) return renderResult();
    const q = currentText.questions[qIndex];
    const shuffled = shuffle(q.options);
    return `
      <div class="card mb-12">
        <div class="card-title">Question ${qIndex + 1} / ${currentText.questions.length}</div>
        <div class="progress-bar-wrap mb-12">
          <div class="progress-bar-fill" style="width:${(qIndex / currentText.questions.length) * 100}%"></div>
        </div>
        <div class="question-text">${q.question}</div>
        <div class="options-grid">
          ${shuffled.map(opt => `<button class="option-btn" data-opt="${opt}">${opt}</button>`).join('')}
        </div>
        <div id="reading-feedback" style="display:none"></div>
      </div>
      ${answered ? `<button class="btn btn-primary" id="next-q-btn">${qIndex + 1 < currentText.questions.length ? 'Next Question' : 'See Results'}</button>` : ''}
    `;
  }

  function renderResult() {
    const total = currentText.questions.length;
    const pct = Math.round((score / total) * 100);
    const emoji = pct >= 80 ? '🎉' : pct >= 60 ? '👍' : '📚';
    const msg   = pct >= 80 ? 'Great comprehension!' : pct >= 60 ? 'Good job!' : 'Keep reading!';
    return `
      <div class="result-screen">
        <span class="result-emoji">${emoji}</span>
        <div class="result-title">${msg}</div>
        <div class="result-score">${pct}%</div>
        <div class="result-label">${score} / ${total} correct</div>
        <button class="btn btn-primary mb-12" id="retry-btn">Retry Quiz</button>
        <button class="btn btn-outline" id="back-read-btn">Re-read Text</button>
      </div>
    `;
  }

  // ——— RENDER ———

  function render() {
    app.innerHTML = `
      <div class="page-header" style="background:linear-gradient(135deg,#F57F17,#F9A825);padding:0;overflow:hidden;min-height:160px;position:relative">
        <div style="position:absolute;top:-20px;right:-20px;font-size:140px;opacity:0.08;line-height:1">☀️</div>
        <div style="position:absolute;top:12px;left:16px;font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:rgba(255,255,255,0.6)">ESPAÑOL</div>
        <div style="position:relative;z-index:2;padding:36px 20px 24px 20px;display:flex;align-items:flex-end;gap:16px">
          <div style="font-size:72px;line-height:1;filter:drop-shadow(0 4px 12px rgba(0,0,0,0.2));flex-shrink:0">☀️</div>
          <div>
            <h1 style="font-size:32px;font-weight:800;margin:0 0 4px;color:white;text-shadow:0 2px 8px rgba(0,0,0,0.2)">Reading</h1>
            <p style="margin:0 0 12px;color:rgba(255,255,255,0.85);font-size:14px">Lectura y comprensión</p>
            <div style="display:flex;flex-wrap:wrap;gap:6px">
              <span style="background:rgba(255,255,255,0.25);color:white;font-size:11px;font-weight:600;padding:4px 10px;border-radius:20px;backdrop-filter:blur(4px)">📖 Passages</span>
              <span style="background:rgba(255,255,255,0.25);color:white;font-size:11px;font-weight:600;padding:4px 10px;border-radius:20px;backdrop-filter:blur(4px)">🔤 3 Levels</span>
              <span style="background:rgba(255,255,255,0.25);color:white;font-size:11px;font-weight:600;padding:4px 10px;border-radius:20px;backdrop-filter:blur(4px)">🧠 Comprehension Quiz</span>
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
        <div id="reading-content">
          ${mode === 'list' ? renderList() : mode === 'read' ? renderReadView() : mode === 'quiz' ? renderQuizView() : renderResult()}
        </div>
      </div>
    `;
    bindEvents();
  }

  function refreshContent() {
    const cont = document.getElementById('reading-content');
    if (!cont) return;
    cont.innerHTML = mode === 'list' ? renderList() : mode === 'read' ? renderReadView() : renderQuizView();
    bindContentEvents();
  }

  function bindEvents() {
    document.querySelectorAll('.level-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        level = btn.dataset.level;
        mode = 'list';
        currentText = null;
        render();
      });
    });
    bindContentEvents();
  }

  function bindContentEvents() {
    const el = id => document.getElementById(id);

    if (mode === 'list') {
      document.querySelectorAll('[data-text-id]').forEach(card => {
        card.addEventListener('click', () => {
          currentText = SPANISH_DATA.readingTexts.find(t => t.id === card.dataset.textId);
          mode = 'read';
          showTranslation = false;
          refreshContent();
        });
      });
    }

    if (mode === 'read') {
      el('back-list-btn')?.addEventListener('click', () => {
        mode = 'list';
        currentText = null;
        refreshContent();
      });

      el('read-speak-btn')?.addEventListener('click', () => {
        speak(currentText.spanish);
      });

      el('translation-toggle')?.addEventListener('click', () => {
        showTranslation = !showTranslation;
        refreshContent();
      });

      el('start-quiz-btn')?.addEventListener('click', () => {
        mode = 'quiz';
        qIndex = 0;
        score = 0;
        answered = false;
        answers = [];
        refreshContent();
      });
    }

    if (mode === 'quiz') {
      document.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const selected = btn.dataset.opt;
          const correct  = currentText.questions[qIndex].answer;
          const isRight  = selected === correct;
          if (isRight) score++;
          answers.push({ selected, correct, isRight });

          document.querySelectorAll('.option-btn').forEach(b => {
            if (b.dataset.opt === correct) b.classList.add('correct');
            else if (b === btn) b.classList.add('wrong');
          });

          const fb = el('reading-feedback');
          if (fb) {
            fb.style.display = 'block';
            fb.innerHTML = `<div class="feedback-box ${isRight ? 'correct' : 'wrong'}">${isRight ? '✅ Correct!' : `❌ Correct answer: <strong>${correct}</strong>`}</div>`;
          }

          // inject next button
          const cont = el('reading-content');
          if (cont && !el('next-q-btn')) {
            const nextBtn = document.createElement('button');
            nextBtn.className = 'btn btn-primary';
            nextBtn.id = 'next-q-btn';
            nextBtn.style.marginTop = '12px';
            nextBtn.textContent = qIndex + 1 < currentText.questions.length ? 'Next Question' : 'See Results';
            nextBtn.addEventListener('click', () => {
              qIndex++;
              answered = false;
              refreshContent();
            });
            cont.appendChild(nextBtn);
          }
        });
      });

      el('retry-btn')?.addEventListener('click', () => {
        qIndex = 0;
        score = 0;
        answered = false;
        answers = [];
        refreshContent();
      });

      el('back-read-btn')?.addEventListener('click', () => {
        mode = 'read';
        showTranslation = false;
        refreshContent();
      });
    }
  }

  render();
}
