// listening.js — Vocabulary Flashcards + Situation-based Listening

function renderListening() {
  const app = document.getElementById('app');

  // ── Shared state ──
  let mainMode = 'vocab'; // 'vocab' | 'situations'

  // ── Vocab state ──
  let vocabLevel = 'beginner';
  let vocabIndex = 0;
  let showTranslation = false;
  let vocabMode = 'flashcard'; // 'flashcard' | 'quiz'
  let quizScore = 0;
  let quizIndex = 0;
  let quizAnswered = false;
  let quizWords = [];

  // ── Situation state ──
  let sitMode = 'list'; // 'list' | 'dialogue' | 'quiz' | 'result'
  let currentSit = null;
  let sitQIndex = 0;
  let sitScore = 0;
  let sitAnswered = false;
  let autoPlaying = false;
  let autoPlayTimer = null;

  // ────────────────────────────────────────────
  //  HELPERS
  // ────────────────────────────────────────────
  function speak(text, lang = 'es-ES', rate = 0.82) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang; u.rate = rate;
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

  function roleBubbleSide(role) {
    return role === 'customer' ? 'right' : 'left';
  }

  // ────────────────────────────────────────────
  //  VOCAB MODE — FLASHCARD
  // ────────────────────────────────────────────
  function getWords() { return SPANISH_DATA.vocabulary[vocabLevel] || []; }

  function buildQuizWords() {
    quizWords = shuffle([...getWords()]).slice(0, 10);
  }

  function getWrongOptions(correct, all) {
    return shuffle(all.filter(w => w.english !== correct.english)).slice(0, 3).map(w => w.english);
  }

  function renderVocabFlashcard() {
    const words = getWords();
    const w = words[vocabIndex];
    return `
      <div class="card-nav">
        <button class="card-nav-btn" id="prev-btn">&#8592;</button>
        <span class="card-counter">${vocabIndex + 1} / ${words.length}</span>
        <button class="card-nav-btn" id="next-btn">&#8594;</button>
      </div>
      <div class="flashcard" id="flashcard-card">
        <span class="flashcard-topic">${w.topic}</span>
        <div class="flashcard-spanish">${w.spanish}</div>
        <div class="flashcard-pronun">[${w.pronunciation}]</div>
        ${showTranslation
          ? `<div class="flashcard-english">${w.english}</div>`
          : `<div class="flashcard-english" style="color:var(--muted);font-size:14px">Tap card to reveal</div>`}
        <button class="speak-btn-card" id="speak-btn">&#128266; Hear it</button>
      </div>
      <div style="display:flex;gap:10px">
        <button class="btn btn-outline btn-sm" style="flex:1" id="toggle-btn">
          ${showTranslation ? 'Hide' : 'Show'} Translation
        </button>
        <button class="btn btn-primary btn-sm" style="flex:1" id="start-quiz-btn">Take Quiz</button>
      </div>
    `;
  }

  function renderVocabQuiz() {
    if (quizIndex >= quizWords.length) return renderVocabResult();
    const w = quizWords[quizIndex];
    const opts = shuffle([w.english, ...getWrongOptions(w, getWords())]);
    return `
      <div class="card mb-12">
        <div class="card-title">Quiz — ${quizIndex + 1} / ${quizWords.length}</div>
        <div class="progress-bar-wrap mb-12">
          <div class="progress-bar-fill" style="width:${(quizIndex / quizWords.length) * 100}%"></div>
        </div>
        <div style="text-align:center;margin-bottom:20px">
          <button class="speak-btn-card" id="quiz-speak-btn" style="margin:0 auto">&#128266; Play Word</button>
          <div style="font-size:13px;color:var(--muted);margin-top:8px">What does this word mean?</div>
        </div>
        <div class="options-grid">
          ${opts.map(o => `<button class="option-btn" data-ans="${o}">${o}</button>`).join('')}
        </div>
        <div id="quiz-feedback" style="display:none"></div>
      </div>
    `;
  }

  function renderVocabResult() {
    const pct  = Math.round((quizScore / quizWords.length) * 100);
    const emoji = pct >= 80 ? '🎉' : pct >= 60 ? '👍' : '📚';
    const msg   = pct >= 80 ? 'Excellent!' : pct >= 60 ? 'Good effort!' : 'Keep practicing!';
    return `
      <div class="result-screen">
        <span class="result-emoji">${emoji}</span>
        <div class="result-title">${msg}</div>
        <div class="result-score">${pct}%</div>
        <div class="result-label">${quizScore} / ${quizWords.length} correct</div>
        <button class="btn btn-primary mb-12" id="retry-quiz-btn">Try Again</button>
        <button class="btn btn-outline" id="back-flash-btn">Back to Flashcards</button>
      </div>`;
  }

  // ────────────────────────────────────────────
  //  SITUATION MODE
  // ────────────────────────────────────────────
  const levelBadge = { beginner: 'badge-green', intermediate: 'badge-gold', advanced: 'badge-red' };

  function renderSituationList() {
    return SPANISH_DATA.situations.map(s => `
      <div class="card" style="cursor:pointer" data-sit-id="${s.id}">
        <div style="display:flex;align-items:center;gap:14px">
          <div style="font-size:42px">${s.icon}</div>
          <div style="flex:1">
            <div style="font-weight:700;font-size:16px">${s.title}</div>
            <div style="font-size:12px;color:var(--muted);margin-top:2px">${s.description}</div>
            <span class="badge ${levelBadge[s.level]} mt-8" style="display:inline-block;margin-top:6px">${s.level}</span>
          </div>
          <div style="font-size:20px;color:var(--muted)">&#8250;</div>
        </div>
      </div>`).join('');
  }

  function renderDialogueView() {
    const s = currentSit;
    return `
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px">
        <button class="card-nav-btn" id="back-sit-btn">&#8592;</button>
        <div style="flex:1">
          <div style="font-size:18px;font-weight:800">${s.icon} ${s.title}</div>
          <span class="badge ${levelBadge[s.level]}">${s.level}</span>
        </div>
      </div>

      <!-- Auto-play controls -->
      <div class="card" style="padding:12px 16px;display:flex;align-items:center;gap:10px;margin-bottom:12px">
        <button class="btn btn-primary btn-sm" id="autoplay-btn" style="width:auto;padding:9px 16px">
          ${autoPlaying ? '⏸ Pause' : '▶ Play All'}
        </button>
        <div style="font-size:13px;color:var(--muted)">Auto-play the full dialogue</div>
      </div>

      <!-- Dialogue bubbles -->
      <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:16px">
        ${s.dialogue.map((line, i) => {
          const isRight = roleBubbleSide(line.role) === 'right';
          return `
            <div style="display:flex;flex-direction:column;align-items:${isRight ? 'flex-end' : 'flex-start'}">
              <div style="font-size:11px;color:var(--muted);margin-bottom:3px;${isRight ? 'text-align:right' : ''}">${line.name}</div>
              <div style="
                max-width:85%;
                background:${isRight ? 'var(--red)' : 'white'};
                color:${isRight ? 'white' : 'var(--text)'};
                border-radius:${isRight ? '18px 4px 18px 18px' : '4px 18px 18px 18px'};
                padding:12px 16px;
                box-shadow:var(--shadow);
                cursor:pointer;
              " data-line-idx="${i}" class="dialogue-bubble">
                <div style="font-weight:600;font-size:15px">${line.spanish}</div>
                <div style="font-size:12px;opacity:0.75;margin-top:4px">${line.english}</div>
                <div style="font-size:20px;text-align:right;margin-top:4px">&#128266;</div>
              </div>
            </div>`;
        }).join('')}
      </div>

      <!-- Vocabulary -->
      <div class="card mb-12">
        <div class="card-title">Key Vocabulary</div>
        ${s.vocabulary.map(v => `
          <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #F0F0F5">
            <strong style="color:var(--red)">${v.word}</strong>
            <span style="color:var(--muted)">${v.meaning}</span>
          </div>`).join('')}
      </div>

      <button class="btn btn-primary" id="start-sit-quiz-btn">Take Comprehension Quiz</button>
    `;
  }

  function renderSituationQuiz() {
    if (sitQIndex >= currentSit.questions.length) return renderSituationResult();
    const q = currentSit.questions[sitQIndex];
    const opts = shuffle([...q.options]);
    return `
      <div class="card mb-12">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
          <button class="card-nav-btn" id="back-dialogue-btn">&#8592;</button>
          <div style="font-size:16px;font-weight:700">${currentSit.icon} ${currentSit.title}</div>
        </div>
        <div class="card-title">Question ${sitQIndex + 1} / ${currentSit.questions.length}</div>
        <div class="progress-bar-wrap mb-12">
          <div class="progress-bar-fill" style="width:${(sitQIndex / currentSit.questions.length) * 100}%"></div>
        </div>
        <div class="question-text">${q.question}</div>
        <div class="options-grid">
          ${opts.map(o => `<button class="option-btn" data-sit-ans="${o}">${o}</button>`).join('')}
        </div>
        <div id="sit-feedback" style="display:none"></div>
      </div>
    `;
  }

  function renderSituationResult() {
    const total = currentSit.questions.length;
    const pct  = Math.round((sitScore / total) * 100);
    const emoji = pct >= 80 ? '🎉' : pct >= 60 ? '👍' : '📚';
    return `
      <div class="result-screen">
        <span class="result-emoji">${emoji}</span>
        <div class="result-title">${pct >= 80 ? 'Excellent comprehension!' : pct >= 60 ? 'Good work!' : 'Keep listening!'}</div>
        <div class="result-score">${pct}%</div>
        <div class="result-label">${sitScore} / ${total} correct</div>
        <button class="btn btn-primary mb-12" id="retry-sit-btn">Retry Quiz</button>
        <button class="btn btn-outline mb-12" id="back-dialogue-btn2">Re-read Dialogue</button>
        <button class="btn btn-dark" id="back-list-btn2">All Situations</button>
      </div>`;
  }

  // ────────────────────────────────────────────
  //  MAIN RENDER
  // ────────────────────────────────────────────
  function renderVocabContent() {
    return vocabMode === 'flashcard' ? renderVocabFlashcard() : renderVocabQuiz();
  }

  function renderSitContent() {
    if (sitMode === 'list')     return renderSituationList();
    if (sitMode === 'dialogue') return renderDialogueView();
    if (sitMode === 'quiz')     return renderSituationQuiz();
    return renderSituationResult();
  }

  function render() {
    app.innerHTML = `
      <div class="page-header" style="background:linear-gradient(135deg,#E65100,#FF8F00);padding:0;overflow:hidden;min-height:160px;position:relative">
        <!-- Background decoration -->
        <div style="position:absolute;top:-20px;right:-20px;font-size:140px;opacity:0.08;line-height:1">🪗</div>
        <div style="position:absolute;top:12px;left:16px;font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:rgba(255,255,255,0.6)">ESPAÑOL</div>
        <div style="position:relative;z-index:2;padding:36px 20px 24px 20px;display:flex;align-items:flex-end;gap:16px">
          <div style="font-size:72px;line-height:1;filter:drop-shadow(0 4px 12px rgba(0,0,0,0.3));flex-shrink:0">🪗</div>
          <div>
            <h1 style="font-size:32px;font-weight:800;margin:0 0 4px;color:white;text-shadow:0 2px 8px rgba(0,0,0,0.25)">Listening</h1>
            <p style="margin:0 0 12px;color:rgba(255,255,255,0.85);font-size:14px">Vocabulario y conversaciones</p>
            <div style="display:flex;flex-wrap:wrap;gap:6px">
              <span style="background:rgba(255,255,255,0.2);color:white;font-size:11px;font-weight:600;padding:4px 10px;border-radius:20px;backdrop-filter:blur(4px)">👂 Audio Quiz</span>
              <span style="background:rgba(255,255,255,0.2);color:white;font-size:11px;font-weight:600;padding:4px 10px;border-radius:20px;backdrop-filter:blur(4px)">🎭 7 Situations</span>
              <span style="background:rgba(255,255,255,0.2);color:white;font-size:11px;font-weight:600;padding:4px 10px;border-radius:20px;backdrop-filter:blur(4px)">🔊 3 Levels</span>
            </div>
          </div>
        </div>
      </div>
      <div class="container page-enter">

        <!-- Main mode tabs -->
        <div style="display:flex;gap:0;background:#F0F0F5;border-radius:12px;padding:4px;margin-bottom:16px">
          <button class="mode-tab ${mainMode==='vocab' ? 'mode-tab-active' : ''}" data-main="vocab">
            🃏 Vocabulary
          </button>
          <button class="mode-tab ${mainMode==='situations' ? 'mode-tab-active' : ''}" data-main="situations">
            🎬 Situations
          </button>
        </div>

        <div id="listening-content">
          ${mainMode === 'vocab'
            ? `<div class="level-tabs">
                ${['beginner','intermediate','advanced'].map(l => `
                  <button class="level-tab ${vocabLevel===l?'active':''}" data-vocab-level="${l}">
                    ${l.charAt(0).toUpperCase()+l.slice(1)}
                  </button>`).join('')}
               </div>
               ${renderVocabContent()}`
            : renderSitContent()
          }
        </div>

      </div>
    `;

    // Tab styles (inline for simplicity)
    document.querySelectorAll('.mode-tab').forEach(t => {
      t.style.cssText = `flex:1;padding:9px;border:none;background:none;border-radius:9px;font-size:14px;font-weight:600;cursor:pointer;color:var(--muted);transition:all .2s;`;
    });
    document.querySelectorAll('.mode-tab-active').forEach(t => {
      t.style.cssText += 'background:white;color:var(--text);box-shadow:0 1px 4px rgba(0,0,0,.1);';
    });

    bindAll();
  }

  function refreshContent() {
    const cont = document.getElementById('listening-content');
    if (!cont) return;
    cont.innerHTML = mainMode === 'vocab'
      ? `<div class="level-tabs">
          ${['beginner','intermediate','advanced'].map(l => `
            <button class="level-tab ${vocabLevel===l?'active':''}" data-vocab-level="${l}">
              ${l.charAt(0).toUpperCase()+l.slice(1)}
            </button>`).join('')}
         </div>${renderVocabContent()}`
      : renderSitContent();

    // re-apply tab styles
    document.querySelectorAll('.mode-tab').forEach(t => {
      t.style.cssText = `flex:1;padding:9px;border:none;background:none;border-radius:9px;font-size:14px;font-weight:600;cursor:pointer;color:var(--muted);transition:all .2s;`;
    });
    document.querySelectorAll('.mode-tab-active').forEach(t => {
      t.style.cssText += 'background:white;color:var(--text);box-shadow:0 1px 4px rgba(0,0,0,.1);';
    });

    bindContent();
  }

  // ────────────────────────────────────────────
  //  EVENT BINDING
  // ────────────────────────────────────────────
  function el(id) { return document.getElementById(id); }

  function bindAll() {
    // Main mode tabs
    document.querySelectorAll('[data-main]').forEach(btn => {
      btn.addEventListener('click', () => {
        mainMode = btn.dataset.main;
        window.speechSynthesis.cancel();
        autoPlaying = false;
        clearTimeout(autoPlayTimer);
        render();
      });
    });
    bindContent();
  }

  function bindContent() {
    // ── VOCAB LEVEL TABS ──
    document.querySelectorAll('[data-vocab-level]').forEach(btn => {
      btn.addEventListener('click', () => {
        vocabLevel = btn.dataset.vocabLevel;
        vocabIndex = 0; showTranslation = false; vocabMode = 'flashcard';
        quizScore = 0; quizIndex = 0; quizAnswered = false;
        refreshContent();
      });
    });

    if (mainMode === 'vocab') bindVocabContent();
    if (mainMode === 'situations') bindSitContent();
  }

  // ── VOCAB EVENTS ──
  function bindVocabContent() {
    if (vocabMode === 'flashcard') {
      el('flashcard-card')?.addEventListener('click', () => {
        showTranslation = !showTranslation; refreshContent();
      });
      el('speak-btn')?.addEventListener('click', e => {
        e.stopPropagation(); speak(getWords()[vocabIndex].spanish);
      });
      el('toggle-btn')?.addEventListener('click', () => {
        showTranslation = !showTranslation; refreshContent();
      });
      el('prev-btn')?.addEventListener('click', () => {
        const w = getWords();
        vocabIndex = (vocabIndex - 1 + w.length) % w.length;
        showTranslation = false; refreshContent();
      });
      el('next-btn')?.addEventListener('click', () => {
        const w = getWords();
        vocabIndex = (vocabIndex + 1) % w.length;
        showTranslation = false; refreshContent();
      });
      el('start-quiz-btn')?.addEventListener('click', () => {
        vocabMode = 'quiz'; quizScore = 0; quizIndex = 0; quizAnswered = false;
        buildQuizWords(); refreshContent();
        setTimeout(() => speak(quizWords[0]?.spanish), 400);
      });
    } else {
      // quiz mode
      el('quiz-speak-btn')?.addEventListener('click', () => speak(quizWords[quizIndex]?.spanish));
      setTimeout(() => speak(quizWords[quizIndex]?.spanish), 400);

      document.querySelectorAll('[data-ans]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (quizAnswered) return;
          quizAnswered = true;
          const sel     = btn.dataset.ans;
          const correct = quizWords[quizIndex].english;
          const right   = sel === correct;
          if (right) quizScore++;

          document.querySelectorAll('[data-ans]').forEach(b => {
            if (b.dataset.ans === correct) b.classList.add('correct');
            else if (b === btn) b.classList.add('wrong');
          });

          const fb = el('quiz-feedback');
          if (fb) {
            fb.style.display = 'block';
            fb.innerHTML = `<div class="feedback-box ${right?'correct':'wrong'}">${right ? '✅ Correct!' : `❌ Answer: <strong>${correct}</strong>`}</div>`;
          }

          // inject Next button
          const cont = el('listening-content');
          if (cont && !el('next-q-btn')) {
            const nb = document.createElement('button');
            nb.id = 'next-q-btn'; nb.className = 'btn btn-primary'; nb.style.marginTop = '12px';
            nb.textContent = quizIndex + 1 < quizWords.length ? 'Next Question' : 'See Results';
            nb.addEventListener('click', () => {
              quizIndex++; quizAnswered = false; refreshContent();
              setTimeout(() => speak(quizWords[quizIndex]?.spanish), 400);
            });
            cont.appendChild(nb);
          }
        });
      });

      el('retry-quiz-btn')?.addEventListener('click', () => {
        quizScore = 0; quizIndex = 0; quizAnswered = false; buildQuizWords(); refreshContent();
        setTimeout(() => speak(quizWords[0]?.spanish), 400);
      });
      el('back-flash-btn')?.addEventListener('click', () => {
        vocabMode = 'flashcard'; showTranslation = false; refreshContent();
      });
    }
  }

  // ── SITUATION EVENTS ──
  function bindSitContent() {
    if (sitMode === 'list') {
      document.querySelectorAll('[data-sit-id]').forEach(card => {
        card.addEventListener('click', () => {
          currentSit = SPANISH_DATA.situations.find(s => s.id === card.dataset.sitId);
          sitMode = 'dialogue'; autoPlaying = false;
          refreshContent();
        });
      });
      return;
    }

    if (sitMode === 'dialogue') {
      el('back-sit-btn')?.addEventListener('click', () => {
        window.speechSynthesis.cancel();
        autoPlaying = false; clearTimeout(autoPlayTimer);
        sitMode = 'list'; refreshContent();
      });

      // Individual bubble tap → speak that line
      document.querySelectorAll('.dialogue-bubble').forEach(bubble => {
        bubble.addEventListener('click', () => {
          const idx = parseInt(bubble.dataset.lineIdx);
          speak(currentSit.dialogue[idx].spanish);
        });
      });

      // Auto-play all lines
      el('autoplay-btn')?.addEventListener('click', () => {
        if (autoPlaying) {
          autoPlaying = false;
          window.speechSynthesis.cancel();
          clearTimeout(autoPlayTimer);
          refreshContent();
          return;
        }
        autoPlaying = true;
        refreshContent();
        playLineSequence(0);
      });

      el('start-sit-quiz-btn')?.addEventListener('click', () => {
        window.speechSynthesis.cancel(); autoPlaying = false;
        sitMode = 'quiz'; sitQIndex = 0; sitScore = 0; sitAnswered = false;
        refreshContent();
      });
      return;
    }

    if (sitMode === 'quiz') {
      el('back-dialogue-btn')?.addEventListener('click', () => {
        sitMode = 'dialogue'; refreshContent();
      });

      document.querySelectorAll('[data-sit-ans]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (sitAnswered) return;
          sitAnswered = true;
          const sel    = btn.dataset.sitAns;
          const correct = currentSit.questions[sitQIndex].answer;
          const right  = sel === correct;
          if (right) sitScore++;

          document.querySelectorAll('[data-sit-ans]').forEach(b => {
            if (b.dataset.sitAns === correct) b.classList.add('correct');
            else if (b === btn) b.classList.add('wrong');
          });

          const fb = el('sit-feedback');
          if (fb) {
            fb.style.display = 'block';
            fb.innerHTML = `<div class="feedback-box ${right?'correct':'wrong'}">${right ? '✅ Correct!' : `❌ Answer: <strong>${correct}</strong>`}</div>`;
          }

          const cont = el('listening-content');
          if (cont && !el('sit-next-btn')) {
            const nb = document.createElement('button');
            nb.id = 'sit-next-btn'; nb.className = 'btn btn-primary'; nb.style.marginTop = '12px';
            nb.textContent = sitQIndex + 1 < currentSit.questions.length ? 'Next Question' : 'See Results';
            nb.addEventListener('click', () => {
              sitQIndex++; sitAnswered = false; refreshContent();
            });
            cont.appendChild(nb);
          }
        });
      });
      return;
    }

    // result
    el('retry-sit-btn')?.addEventListener('click', () => {
      sitMode = 'quiz'; sitQIndex = 0; sitScore = 0; sitAnswered = false; refreshContent();
    });
    el('back-dialogue-btn2')?.addEventListener('click', () => {
      sitMode = 'dialogue'; refreshContent();
    });
    el('back-list-btn2')?.addEventListener('click', () => {
      sitMode = 'list'; currentSit = null; refreshContent();
    });
  }

  // Auto-play sequence with TTS
  function playLineSequence(idx) {
    if (!autoPlaying || idx >= currentSit.dialogue.length) {
      autoPlaying = false;
      refreshContent();
      return;
    }
    const line = currentSit.dialogue[idx];
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(line.spanish);
    u.lang = 'es-ES'; u.rate = 0.8;
    u.onend = () => {
      if (!autoPlaying) return;
      autoPlayTimer = setTimeout(() => playLineSequence(idx + 1), 800);
    };
    window.speechSynthesis.speak(u);
  }

  render();
}
