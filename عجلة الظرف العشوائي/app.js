// ==================== DATA ====================
const QUESTIONS = [
  {
    q: 'لو المصفوفة ما لها معكوس، هل نرسلها للصيانة؟',
    options: [
      'أ) لا، نغير البطارية',
      'ب) إيه، شكلها تحتاج فورمات',
      'ج) نبيعها قطع غيار'
    ],
    correct: 1,
    meal: '🍕'
  },
  {
    q: 'لو المصفوفة ضيّعت قيمة X، مين يساعدها تلقاها؟',
    options: [
      'أ) المعلمة، لأنها الوحيدة اللي تعرف مكانها',
      'ب) زميلتها اللي جنبها',
      'ج) الآلة الحاسبة'
    ],
    correct: 0,
    meal: '🍔'
  },
  {
    q: 'إذا شفتي معادلة مصفوفية بالاختبار، أول ردة فعل؟',
    options: [
      'أ) أحلها فوراً',
      'ب) أطلب ورقة إضافية',
      'ج) يا رب السؤال اختياري'
    ],
    correct: 2,
    meal: '🍩'
  },
  {
    q: 'لو المصفوفات عندها قروب واتساب، وش اسمه؟',
    options: [
      'أ) عشاق الجبر',
      'ب) وين المعكوس؟',
      'ج) صفوف وأعمدة'
    ],
    correct: 1,
    meal: '🍦'
  },
  {
    q: 'إذا المصفوفة رفضت تعطينا المعكوس، هل نعتبرها عنيدة؟',
    options: [
      'أ) أكيد، شكلها ما تحب تتعاون',
      'ب) لا، بس مستحية',
      'ج) نعيد كتابتها بخط أكبر'
    ],
    correct: 0,
    meal: '🍪'
  },
  {
    q: 'مين أكثر وحدة بالفصل تشبه المصفوفة المعقدة؟',
    options: [
      'أ) اللي تحل بدون دفتر',
      'ب) اللي تقول فاهمة وهي مو فاهمة',
      'ج) اللي تكتب بالقلم الأخضر'
    ],
    correct: 1,
    meal: '🧁'
  },
  {
    q: 'لو كانت X طالبة معنا بالفصل، شاطرة أو غايبة؟',
    options: [
      'أ) شاطرة وتجاوب دايم',
      'ب) غايبة، وكل الحصة ندور عليها',
      'ج) متأخرة دقيقة بس'
    ],
    correct: 1,
    meal: '🍓'
  },
  {
    q: 'إذا المعلمة قالت طلّعي معكوس المصفوفة، مين بتقول أنا مالي دخل؟',
    options: [
      'أ) اللي من بداية الحصة تسأل متى نطلع',
      'ب) اللي تراجع دفترها',
      'ج) اللي تصور السبورة'
    ],
    correct: 0,
    meal: '🍫'
  },
  {
    q: 'لو المصفوفة تتكلم وقت الاختبار، وش بتقول؟',
    options: [
      'أ) ركزوا في الإشارات',
      'ب) تكفون لا تدخلوني بالموضوع',
      'ج) أنا جاهزة للحل'
    ],
    correct: 1,
    meal: '🥞'
  },
  {
    q: 'إذا طلع الناتج غلط، نلوم الآلة الحاسبة ولا المصفوفة؟',
    options: [
      'أ) نلوم المعلمة',
      'ب) نلوم الآلة، ما نبي نعيد الحل',
      'ج) نلوم الدفتر'
    ],
    correct: 1,
    meal: '🍰'
  },
  {
    q: 'مين تقدر تحل المعادلة المصفوفية وهي مغمضة عيونها؟',
    options: [
      'أ) اللي ذاكرت قبل الاختبار مو قبل الحصة بخمس دقائق',
      'ب) اللي تعتمد على الغش',
      'ج) اللي تحفظ الأرقام حفظ'
    ],
    correct: 0,
    meal: '🍯'
  },
  {
    q: 'لو أعطينا المصفوفة إجازة يوم، توافق؟',
    options: [
      'أ) أيوه وتنبسط',
      'ب) لا، بتطلب إجازة نهاية السنة',
      'ج) تطلب إجازة نص ساعة'
    ],
    correct: 1,
    meal: '🍇'
  }
];

// 12 distinct colors for wheel/envelopes (matching CSS data-color order)
const COLORS = [
  '#ff7675', '#fdcb6e', '#55d6a3', '#74b9ff',
  '#a29bfe', '#fd79a8', '#f9a66c', '#81ecec',
  '#b8e994', '#f8a5c2', '#82ccdd', '#c9a0ff'
];

// ==================== STATE ====================
const state = {
  screen: 'welcome',
  used: Array(QUESTIONS.length).fill(false),
  selected: null,        // index of envelope selected by wheel (0-based)
  currentQuestion: null, // index being answered
  answered: false,
  meals: 0,
  spinning: false,
  rotation: 0,
  soundOn: true,
  night: false
};

// ==================== UTIL ====================
const $ = (id) => document.getElementById(id);
const qs = (sel) => document.querySelector(sel);
const qsa = (sel) => Array.from(document.querySelectorAll(sel));

function showToast(msg, ms = 2200) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.remove('show'), ms);
}

function setScreen(name) {
  state.screen = name;
  qsa('.screen').forEach(s => s.classList.toggle('active', s.id === `screen-${name}`));
  // small entrance reset
  const active = $(`screen-${name}`);
  active.style.animation = 'none';
  // force reflow
  void active.offsetHeight;
  active.style.animation = '';
}

// ==================== AUDIO (Web Audio API) ====================
let audioCtx = null;
function ensureAudio() {
  if (!state.soundOn) return null;
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone({ freq = 440, duration = 0.15, type = 'sine', volume = 0.18, rampTo = null, delay = 0 }) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
  if (rampTo) osc.frequency.exponentialRampToValueAtTime(rampTo, ctx.currentTime + delay + duration);
  gain.gain.setValueAtTime(0.0001, ctx.currentTime + delay);
  gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + delay + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(ctx.currentTime + delay);
  osc.stop(ctx.currentTime + delay + duration + 0.02);
}

function playSpinSound() {
  const ctx = ensureAudio();
  if (!ctx) return;
  // ticking / whoosh effect
  for (let i = 0; i < 18; i++) {
    const t = i * 0.12;
    const freq = 220 + (i % 4) * 60;
    playTone({ freq, duration: 0.06, type: 'square', volume: 0.04, delay: t });
  }
  playTone({ freq: 180, duration: 0.8, type: 'sawtooth', volume: 0.03, rampTo: 90, delay: 0 });
}

function playTick() {
  playTone({ freq: 900, duration: 0.04, type: 'square', volume: 0.04 });
}

function playCorrect() {
  playTone({ freq: 523.25, duration: 0.18, type: 'sine', volume: 0.18, delay: 0 });
  playTone({ freq: 659.25, duration: 0.18, type: 'sine', volume: 0.18, delay: 0.12 });
  playTone({ freq: 783.99, duration: 0.28, type: 'sine', volume: 0.2, delay: 0.24 });
  playTone({ freq: 1046.5, duration: 0.35, type: 'sine', volume: 0.16, delay: 0.38 });
}

function playWrong() {
  playTone({ freq: 280, duration: 0.25, type: 'sawtooth', volume: 0.12, delay: 0 });
  playTone({ freq: 200, duration: 0.35, type: 'sawtooth', volume: 0.12, delay: 0.15 });
}

function playMeal() {
  playTone({ freq: 880, duration: 0.12, type: 'sine', volume: 0.15, delay: 0 });
  playTone({ freq: 1320, duration: 0.2, type: 'sine', volume: 0.13, delay: 0.08 });
}

function playOpen() {
  playTone({ freq: 440, duration: 0.12, type: 'triangle', volume: 0.12, delay: 0 });
  playTone({ freq: 660, duration: 0.18, type: 'triangle', volume: 0.12, delay: 0.08 });
}

function playWin() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
  notes.forEach((f, i) => playTone({ freq: f, duration: 0.22, type: 'sine', volume: 0.14, delay: i * 0.13 }));
}

// ==================== WHEEL ====================
function buildWheel() {
  const wheel = $('wheel');
  // keep center
  const center = wheel.querySelector('.wheel-center');
  wheel.innerHTML = '';

  const size = 500;
  const cx = size / 2;
  const cy = size / 2;
  const r = 250;
  const innerR = 0;
  const n = QUESTIONS.length;
  const segAngle = 360 / n;

  let paths = '';
  let texts = '';

  for (let i = 0; i < n; i++) {
    const start = (i * segAngle - 90) * Math.PI / 180;
    const end = ((i + 1) * segAngle - 90) * Math.PI / 180;
    const x1 = cx + r * Math.cos(start);
    const y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end);
    const y2 = cy + r * Math.sin(end);
    const largeArc = segAngle > 180 ? 1 : 0;
    const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
    const color = COLORS[i % COLORS.length];
    paths += `<path d="${d}" fill="${color}" stroke="#ffffff" stroke-width="4" />`;

    // number position
    const mid = ((i + 0.5) * segAngle - 90) * Math.PI / 180;
    const textR = r * 0.72;
    const tx = cx + textR * Math.cos(mid);
    const ty = cy + textR * Math.sin(mid);
    // rotate text to be readable (upright-ish). We'll keep them upright for readability.
    texts += `<text x="${tx}" y="${ty}" text-anchor="middle" dominant-baseline="middle"
      font-size="38" font-weight="900" fill="#ffffff"
      stroke="rgba(0,0,0,0.18)" stroke-width="2" paint-order="stroke"
      style="font-family: Tajawal, Arial, sans-serif;">${i + 1}</text>`;
  }

  // inner decorative ring
  const ring = `<circle cx="${cx}" cy="${cy}" r="${r - 8}" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="3" stroke-dasharray="8 6" />`;

  const svg = `
    <svg viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <filter id="innerShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#000" flood-opacity="0.15"/>
        </filter>
      </defs>
      <g filter="url(#innerShadow)">${paths}</g>
      ${ring}
      ${texts}
    </svg>
  `;
  wheel.innerHTML = svg;
  wheel.appendChild(center);
}

function getAvailableIndices() {
  const arr = [];
  for (let i = 0; i < QUESTIONS.length; i++) if (!state.used[i]) arr.push(i);
  return arr;
}

function spinWheel() {
  if (state.spinning) return;
  if ($("questionModal").classList.contains("show")) {
    showToast("أجب عن السؤال المفتوح أولًا.");
    return;
  }
  const available = getAvailableIndices();
  if (available.length === 0) {
    showToast('كل الأظرف تم فتحها! يمكنك إنهاء اللعبة.');
    setBearSpeech($('gameSpeech'), 'انتهت الأظرف! اضغط "إنهاء اللعبة"');
    return;
  }
  // If there's already a selected unopened envelope, prompt to open it first
  if (state.selected !== null && !state.used[state.selected]) {
    showToast('افتح الظرف المختار أولًا ثم أدر العجلة مرة أخرى.');
    pulseEnvelope(state.selected);
    return;
  }

  state.spinning = true;
  $('btnSpin').disabled = true;
  setBearSpeech($('gameSpeech'), 'العجلة تدور... ترقب!');
  setWheelStatus('العجلة تدور...');

  // pick random available
  const chosen = available[Math.floor(Math.random() * available.length)];

  // compute target rotation so chosen segment lands at pointer (top)
  const n = QUESTIONS.length;
  const segAngle = 360 / n;
  // We want the center of segment `chosen` to be at top.
  // In our SVG, segment i center is at angle (i * segAngle + segAngle/2) from top (clockwise) in the unrotated wheel.
  // When wheel is rotated by R degrees clockwise, a point originally at angle A from top ends up at A+R from top.
  // We want A_chosen + R ≡ 0 (mod 360) at the pointer? Wait - pointer is fixed at top.
  // The segment under the pointer is the one whose (original angle + R) mod 360 lands at top (0).
  // So (chosenCenter + R) mod 360 = 0 => R mod 360 = (360 - chosenCenter) mod 360.
  const chosenCenter = chosen * segAngle + segAngle / 2;
  const targetBase = (360 - chosenCenter) % 360;

  // add full spins for drama
  const currentNorm = ((state.rotation % 360) + 360) % 360;
  let delta = targetBase - currentNorm;
  if (delta <= 0) delta += 360;
  const extraSpins = 5 + Math.floor(Math.random() * 3); // 5-7 full spins
  const jitter = (Math.random() - 0.5) * (segAngle * 0.4); // small jitter within segment
  const finalDelta = extraSpins * 360 + delta + jitter;
  state.rotation += finalDelta;

  // animate
  const wheel = $('wheel');
  wheel.style.transition = 'transform 4.8s cubic-bezier(0.17, 0.67, 0.12, 0.99)';
  wheel.style.transform = `rotate(${state.rotation}deg)`;

  playSpinSound();
  // ticking sounds during spin
  let tickCount = 0;
  const tickInterval = setInterval(() => {
    tickCount++;
    playTick();
    if (tickCount > 20) clearInterval(tickInterval);
  }, 180);

  setTimeout(() => {
    clearInterval(tickInterval);
    state.spinning = false;
    state.selected = chosen;
    $('btnSpin').disabled = false;
    onEnvelopeSelected(chosen);
  }, 5000);
}

function setWheelStatus(text) {
  $('wheelStatus').textContent = text;
}

// ==================== ENVELOPES ====================
function buildEnvelopes() {
  const grid = $('envelopesGrid');
  grid.innerHTML = '';
  for (let i = 0; i < QUESTIONS.length; i++) {
    const btn = document.createElement('button');
    btn.className = 'envelope';
    btn.dataset.index = i;
    btn.dataset.color = String(i % 12);
    btn.id = `envelope-${i}`;
    btn.innerHTML = `
      <span class="env-flap"></span>
      <span class="env-icon">✉️</span>
      <span class="env-num">${i + 1}</span>
      <span class="env-label">الظرف ${i + 1}</span>
    `;
    btn.addEventListener('click', () => onEnvelopeClick(i));
    grid.appendChild(btn);
  }
  refreshEnvelopes();
}

function refreshEnvelopes() {
  for (let i = 0; i < QUESTIONS.length; i++) {
    const el = $(`envelope-${i}`);
    if (!el) continue;
    const isUsed = state.used[i];
    const isSelected = state.selected === i && !isUsed;
    el.classList.toggle('used', isUsed);
    el.classList.toggle('selected', isSelected);
    el.classList.toggle('dimmed', state.selected !== null && !isSelected && !isUsed && state.selected !== i);
    // dim others when a selection is active? better to dim non-selected available ones slightly
    if (state.selected !== null && !isUsed && !isSelected) {
      el.classList.add('dimmed');
    } else {
      el.classList.remove('dimmed');
    }
    el.disabled = isUsed;
    const label = el.querySelector('.env-label');
    if (label) if (isUsed) label.textContent = 'تم فتحه';
      else if (isSelected) label.textContent = 'اضغط للفتح';
      else label.textContent = `الظرف ${i + 1}`;
  }
}

function pulseEnvelope(index) {
  const el = $(`envelope-${index}`);
  if (!el) return;
  el.classList.remove('open-anim');
  void el.offsetHeight;
  el.classList.add('open-anim');
}

function onEnvelopeSelected(index) {
  state.selected = index;
  refreshEnvelopes();
  const numEl = $('selectedNumber');
  numEl.textContent = index + 1;
  numEl.classList.remove('pop');
  void numEl.offsetHeight;
  numEl.classList.add('pop');

  setWheelStatus(`تم اختيار الظرف رقم ${index + 1}! افتحه الآن.`);
  setBearSpeech($('gameSpeech'), `الظرف رقم ${index + 1}! هيا افتحه 🎉`);
  showToast(`الظرف المختار هو رقم ${index + 1}. اضغط عليه لفتحه.`);
  pulseEnvelope(index);
  playTone({ freq: 700, duration: 0.1, type: 'sine', volume: 0.12, delay: 0 });
  playTone({ freq: 980, duration: 0.18, type: 'sine', volume: 0.12, delay: 0.1 });
}

function onEnvelopeClick(index) {
  if (state.spinning) return;
  if (state.used[index]) {
    showToast('هذا الظرف تم استخدامه بالفعل.');
    return;
  }
  if (state.selected === null) {
    showToast('أدر العجلة أولًا لاختيار ظرف عشوائي.');
    setBearSpeech($('gameSpeech'), 'أدر العجلة أولًا! 🎯');
    wiggleBear();
    return;
  }
  if (state.selected !== index) {
    showToast(`الظرف المختار هو رقم ${state.selected + 1}. افتح الظرف المختار فقط.`);
    pulseEnvelope(state.selected);
    setBearSpeech($('gameSpeech'), `ليس هذا! افتح الظرف رقم ${state.selected + 1}`);
    playWrong();
    return;
  }
  // open it
  openEnvelope(index);
}

// ==================== QUESTION MODAL ====================
function openEnvelope(index) {
  state.currentQuestion = index;
  state.answered = false;
  const q = QUESTIONS[index];

  $('modalEnvelopeNum').textContent = index + 1;
  $('questionText').textContent = q.q;
  $('modalFeedback').textContent = '';
  $('modalFeedback').className = 'modal-feedback';
  $('btnConfirmAnswer').disabled = true;
  $('btnConfirmAnswer').textContent = 'تأكيد الإجابة';
  $('btnConfirmAnswer').dataset.mode = 'confirm';

  const list = $('optionsList');
  list.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.dataset.opt = i;
    btn.textContent = opt;
    btn.addEventListener('click', () => selectOption(i));
    list.appendChild(btn);
  });

  // color the tag to match envelope
  const tag = $('modalEnvelopeTag');
  tag.style.borderColor = COLORS[index % COLORS.length];
  tag.style.boxShadow = `0 4px 14px ${COLORS[index % COLORS.length]}33`;

  $('questionModal').classList.add('show');
  $('questionModal').setAttribute('aria-hidden', 'false');
  playOpen();
  pulseEnvelope(index);
  setBearSpeech($('gameSpeech'), 'فكر جيدًا قبل الإجابة 🤔');
}

function closeModal() {
  if (state.currentQuestion !== null && !state.answered) {
    // allow closing, question remains unanswered and envelope still selected
    $('questionModal').classList.remove('show');
    $('questionModal').setAttribute('aria-hidden', 'true');
    state.currentQuestion = null;
    return;
  }
  $('questionModal').classList.remove('show');
  $('questionModal').setAttribute('aria-hidden', 'true');
  state.currentQuestion = null;
}

function selectOption(optIndex) {
  if (state.answered) return;
  qsa('.option-btn').forEach(b => b.classList.toggle('selected', Number(b.dataset.opt) === optIndex));
  $('btnConfirmAnswer').disabled = false;
  $('btnConfirmAnswer').dataset.selected = String(optIndex);
}

function confirmAnswer() {
  const mode = $('btnConfirmAnswer').dataset.mode;
  if (mode === 'continue') {
    finishQuestion();
    return;
  }
  if (state.answered) return;
  const sel = Number($('btnConfirmAnswer').dataset.selected);
  if (Number.isNaN(sel)) return;

  const qIndex = state.currentQuestion;
  const q = QUESTIONS[qIndex];
  if (!q) {
    showToast('حدث خطأ، حاول فتح الظرف مرة أخرى.');
    closeModal();
    return;
  }
  const isCorrect = sel === q.correct;
  state.answered = true;

  // mark options
  qsa('.option-btn').forEach(b => {
    const i = Number(b.dataset.opt);
    b.disabled = true;
    b.classList.remove('selected');
    if (i === q.correct) b.classList.add('correct');
    if (i === sel && !isCorrect) b.classList.add('wrong');
  });

  const feedback = $('modalFeedback');
  if (isCorrect) {
    feedback.textContent = 'إجابة صحيحة! أحسنت 👏';
    feedback.className = 'modal-feedback success';
    playCorrect();
    giveMeal(qIndex);
    setBearSpeech($('gameSpeech'), 'يممم! وجبة لذيذة! شكرًا لك 😋');
    bearReact('happy');
  } else {
    feedback.textContent = `إجابة غير صحيحة. الإجابة الصحيحة هي: ${q.options[q.correct]}`;
    feedback.className = 'modal-feedback error';
    playWrong();
    setBearSpeech($('gameSpeech'), 'لا بأس! جرّب في الظرف القادم 💪');
    bearReact('sad');
  }

  $('btnConfirmAnswer').textContent = 'متابعة';
  $('btnConfirmAnswer').dataset.mode = 'continue';
  $('btnConfirmAnswer').disabled = false;

  // mark used
  state.used[qIndex] = true;
  state.selected = null;
  refreshEnvelopes();
  $('selectedNumber').textContent = '—';

  // update status
  const remaining = getAvailableIndices().length;
  if (remaining === 0) {
    setWheelStatus('تم فتح كل الأظرف! اضغط "إنهاء اللعبة" لرؤية النتيجة.');
  } else {
    setWheelStatus(`متبقٍ ${remaining} ظرف. أدر العجلة مرة أخرى!`);
  }
}

function finishQuestion() {
  closeModal();
  // check if all used
  const remaining = getAvailableIndices().length;
  if (remaining === 0) {
    setTimeout(() => {
      showToast('أحسنت! تم فتح كل الأظرف.');
      setBearSpeech($('gameSpeech'), 'انتهينا! هيا نرى النتيجة 🏁');
    }, 300);
  }
}

// ==================== MEALS & BEAR ====================
function giveMeal(qIndex) {
  const meal = QUESTIONS[qIndex].meal || '🍯';
  state.meals += 1;
  $('mealCount').textContent = state.meals;

  // fly animation from modal to basket
  flyMealToBasket(meal);
}

function flyMealToBasket(meal) {
  const layer = $('flyLayer');
  const modal = document.querySelector('.modal-card');
  const basket = $('basketItems');
  if (!modal || !basket) {
    addMealToBasket(meal);
    return;
  }

  const mRect = modal.getBoundingClientRect();
  const bRect = basket.getBoundingClientRect();
  const stageRect = $('stage').getBoundingClientRect();

  const startX = mRect.left + mRect.width / 2 - stageRect.left;
  const startY = mRect.top + mRect.height / 2 - stageRect.top;
  const endX = bRect.left + bRect.width / 2 - stageRect.left;
  const endY = bRect.top + bRect.height / 2 - stageRect.top;

  const el = document.createElement('div');
  el.className = 'fly-meal';
  el.textContent = meal;
  el.style.left = startX + 'px';
  el.style.top = startY + 'px';
  el.style.transform = 'translate(-50%, -50%) scale(0.5)';
  el.style.opacity = '0';
  layer.appendChild(el);

  // animate
  requestAnimationFrame(() => {
    el.style.opacity = '1';
    el.style.transform = 'translate(-50%, -50%) scale(1.2)';
    requestAnimationFrame(() => {
      el.style.transition = 'transform 0.9s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.9s ease';
      el.style.left = endX + 'px';
      el.style.top = endY + 'px';
      el.style.transform = 'translate(-50%, -50%) scale(0.7)';
    });
  });

  setTimeout(() => {
    playMeal();
    el.style.opacity = '0';
    addMealToBasket(meal);
    setTimeout(() => el.remove(), 300);
  }, 950);
}

function addMealToBasket(meal) {
  const basket = $('basketItems');
  const span = document.createElement('span');
  span.className = 'meal-item';
  span.textContent = meal;
  span.title = 'وجبة لذيذة';
  basket.appendChild(span);
}

function setBearSpeech(el, text) {
  if (!el) return;
  el.textContent = text;
  el.style.animation = 'none';
  void el.offsetHeight;
  el.style.animation = '';
}

function bearReact(mood) {
  const bear = $('gameBear');
  if (!bear) return;
  bear.classList.remove('happy', 'sad', 'wave');
  void bear.offsetWidth;
  bear.classList.add(mood);
  setTimeout(() => bear.classList.remove(mood), 1200);
}

function wiggleBear() {
  const bear = $('gameBear');
  if (!bear) return;
  bear.classList.remove('happy', 'sad', 'wave');
  void bear.offsetWidth;
  bear.classList.add('sad');
  setTimeout(() => bear.classList.remove('sad'), 800);
}

// ==================== END SCREEN ====================
function showEndScreen() {
  const total = QUESTIONS.length;
  const meals = state.meals;
  const opened = state.used.filter(Boolean).length;

  $('endMeals').textContent = meals;
  $('endOpened').textContent = `${opened} / ${total}`;

  let speech = '';
  let message = '';

  if (meals >= 10) {
    speech = 'واااو! أنا ممتلئ وسعيد جدًا! شكرًا لكم على كل هذه الوجبات اللذيذة! 🥳';
    message = 'أداء رائع! جمعتم عددًا كبيرًا من الوجبات وجعلتم الدب أسعد دب في العالم.';
  } else if (meals >= 7) {
    speech = 'ممم لذيذ! شكرًا لكم، وجباتكم جعلتني سعيدًا جدًا! 😋';
    message = 'عمل جميل! الدب مبسوط جدًا بالوجبات التي جمعتموها له.';
  } else if (meals >= 4) {
    speech = 'شكرًا لكم! استمتعت بالوجبات، وكان يومًا جميلًا معكم 😊';
    message = 'أداء جيد! جمعتم وجبات لطيفة وجعلتم الدب يبتسم.';
  } else if (meals >= 1) {
    speech = 'شكرًا لكم على الوجبات! حتى القليل منها أسعدني وجعلني أبتسم 💛';
    message = 'بداية لطيفة! الدب ممتن لكل وجبة حصل عليها، ويمكنكم جمع المزيد في المرة القادمة.';
  } else {
    speech = 'شكرًا لكم على المحاولة! أنا ما زلت أحبكم، وفي المرة القادمة سنجمع وجبات أكثر معًا 🤗';
    message = 'لا بأس! الأهم أنكم شاركتم واستمتعتم. جرّبوا مرة أخرى لتجمعوا وجبات أكثر للدب.';
  }

  setBearSpeech($('endSpeech'), speech);
  $('endMessage').textContent = message;

  setScreen('end');
  playWin();
  launchConfetti();
  // make end bear happy if meals decent
  const endBear = $('endBear');
  endBear.classList.remove('happy', 'sad');
  if (meals >= 4) {
    void endBear.offsetWidth;
    endBear.classList.add('happy');
  }
}

function launchConfetti() {
  const container = $('endCelebration');
  if (!container) return;
  container.innerHTML = '';
  const colors = ['#ff7675', '#fdcb6e', '#55d6a3', '#74b9ff', '#a29bfe', '#fd79a8', '#ffeaa7', '#81ecec'];
  const count = 60;
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti';
    piece.style.left = Math.random() * 100 + '%';
    piece.style.background = colors[i % colors.length];
    piece.style.animationDuration = (2.5 + Math.random() * 2.5) + 's';
    piece.style.animationDelay = (Math.random() * 1.2) + 's';
    piece.style.width = (6 + Math.random() * 8) + 'px';
    piece.style.height = (10 + Math.random() * 10) + 'px';
    piece.style.opacity = String(0.7 + Math.random() * 0.3);
    container.appendChild(piece);
  }
  setTimeout(() => { container.innerHTML = ''; }, 5500);
}

function resetGame(full = false) {
  state.used = Array(QUESTIONS.length).fill(false);
  state.selected = null;
  state.currentQuestion = null;
  state.answered = false;
  state.meals = 0;
  state.spinning = false;
  // don't reset rotation abruptly; keep it smooth
  $('mealCount').textContent = '0';
  $('basketItems').innerHTML = '';
  $('selectedNumber').textContent = '—';
  $('wheelStatus').textContent = 'اضغط على زر التدوير لاختيار ظرف عشوائي';
  setBearSpeech($('gameSpeech'), 'لنبدأ! أدر العجلة');
  setBearSpeech($('heroSpeech'), 'مرحبًا! هل أنت مستعد؟');
  $('questionModal').classList.remove('show');
  buildEnvelopes();
  refreshEnvelopes();
  if (full) {
    state.rotation = 0;
    const wheel = $('wheel');
    wheel.style.transition = 'none';
    wheel.style.transform = 'rotate(0deg)';
  }
}

// ==================== CONTROLS ====================
function toggleSound() {
  state.soundOn = !state.soundOn;
  $('btnSound').classList.toggle('muted', !state.soundOn);
  $('btnSound').title = state.soundOn ? 'إيقاف الصوت' : 'تشغيل الصوت';
  if (state.soundOn) {
    ensureAudio();
    playTone({ freq: 660, duration: 0.1, type: 'sine', volume: 0.1 });
  }
}

function toggleTheme() {
  state.night = !state.night;
  document.body.classList.toggle('night', state.night);
  $('btnTheme').classList.toggle('active-night', state.night);
  $('btnTheme').title = state.night ? 'الوضع النهاري' : 'الوضع الليلي';
}

function toggleFullscreen() {
  if (!document.fullscreenElement && !document.webkitFullscreenElement) {
    const el = document.documentElement;
    if (el.requestFullscreen) el.requestFullscreen();
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
  } else {
    if (document.exitFullscreen) document.exitFullscreen();
    else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
  }
}

function updateFullscreenIcon() {
  const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement);
  $('fsIcon').textContent = isFs ? '⛶' : '⛶';
  $('btnFullscreen').title = isFs ? 'إنهاء ملء الشاشة' : 'ملء الشاشة';
}

// ==================== SPARKLES ====================
function buildSparkles() {
  const container = $('sparkles');
  container.innerHTML = '';
  const count = 18;
  for (let i = 0; i < count; i++) {
    const s = document.createElement('span');
    s.className = 'sparkle';
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.animationDelay = (Math.random() * 4) + 's';
    s.style.animationDuration = (2.5 + Math.random() * 2.5) + 's';
    const size = 4 + Math.random() * 5;
    s.style.width = size + 'px';
    s.style.height = size + 'px';
    container.appendChild(s);
  }
}

// ==================== NAV / EVENTS ====================
function bindEvents() {
  $('btnStart').addEventListener('click', () => {
    ensureAudio();
    playTone({ freq: 520, duration: 0.12, type: 'sine', volume: 0.12 });
    setScreen('game');
    setBearSpeech($('gameSpeech'), 'لنبدأ! أدر العجلة 🎯');
  });

  $('btnSpin').addEventListener('click', spinWheel);
  $('btnConfirmAnswer').addEventListener('click', confirmAnswer);
  $('btnCloseModal').addEventListener('click', closeModal);

  // close modal when clicking overlay
  $('questionModal').addEventListener('click', (e) => {
    if (e.target === $('questionModal')) {
      if (!state.answered) closeModal();
      else finishQuestion();
    }
  });

  $('btnToWelcome').addEventListener('click', () => {
    if (state.spinning) return;
    setScreen('welcome');
  });
  $('btnToEnd').addEventListener('click', () => {
    if (state.spinning) return;
    showEndScreen();
  });
  $('btnPlayAgain').addEventListener('click', () => {
    resetGame(false);
    setScreen('game');
  });
  $('btnBackHome').addEventListener('click', () => {
    resetGame(false);
    setScreen('welcome');
  });

  $('btnSound').addEventListener('click', toggleSound);
  $('btnTheme').addEventListener('click', toggleTheme);
  $('btnFullscreen').addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', updateFullscreenIcon);
  document.addEventListener('webkitfullscreenchange', updateFullscreenIcon);

  // keyboard support
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if ($('questionModal').classList.contains('show') && !state.answered) closeModal();
    }
  });
}

// ==================== INIT ====================
function init() {
  buildSparkles();
  buildWheel();
  buildEnvelopes();
  bindEvents();
  updateFullscreenIcon();
  // initial bear speech
  setBearSpeech($('heroSpeech'), 'مرحبًا! هل أنت مستعد لجمع الوجبات؟');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}





