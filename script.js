/* ===== DATA ===== */
const rules = [
  { title: "Команди та гравці",  desc: "Дві команди по 6 гравців на майданчику. Допускається заміна через ліберо та звичайні заміни." },
  { title: "Підрахунок очок",    desc: "Гра ведеться до 25 очок (у 5-му сеті — до 15). Перевага мінімум 2 очки. Матч до 3 виграних сетів." },
  { title: "Три торкання",       desc: "Команді дозволено максимум 3 торкання м'яча перед відправкою на бік суперника." },
  { title: "Подача",             desc: "Подача виконується з-за задньої лінії. Гравець зобов'язаний подавати по черзі згідно з ротацією." },
  { title: "Ротація",            desc: "Після виграшу подачі команда виконує ротацію за годинниковою стрілкою. Всі 6 гравців грають всі позиції." },
  { title: "Заборони",           desc: "Не можна торкатися сітки, утримувати м'яч, грати двічі підряд (крім блоку) та заходити під сітку." },
  { title: "Атака",              desc: "Нападаючий удар зі своєї зони. Гравці задньої лінії можуть атакувати лише з-за лінії нападу (3м)." },
  { title: "Блок",               desc: "Блок — захисна дія над сіткою. Після блоку команда може виконати ще 3 торкання. Подвійний блок дозволений." },
];

const positions = [
  { emoji: "⚡", name: "Діагональний",  role: "Нападник",   desc: "Головний бомбардир команди. Атакує з правого флангу та задньої лінії. Має потужний удар." },
  { emoji: "🎯", name: "Пасувальник",   role: "Організатор", desc: "Мозок команди. Розподіляє м'ячі між нападниками, читає захист суперника." },
  { emoji: "🔥", name: "Центральний",   role: "Блокуючий",   desc: "Домінує в центрі сітки. Виконує швидкі атаки та організовує блокування." },
  { emoji: "🏆", name: "Лівий крайній", role: "Нападник",   desc: "Атакує з лівого флангу. Потужний і стабільний. Іноді виконує подачу." },
  { emoji: "🛡️", name: "Ліберо",        role: "Захисник",   desc: "Спеціаліст із прийому. Носить іншу форму, не атакує та не блокує. Рятує складні м'ячі." },
  { emoji: "💪", name: "Правий крайній",role: "Нападник",   desc: "Атакує з правого флангу. Часто займається прийомом подачі та захистом." },
];

const types = [
  { emoji: "🏟️", name: "Класичний",    desc: "6×6 в закритому залі. Олімпійський формат. Сітка 2.43м (чол.) або 2.24м (жін.).", badge: "Олімпійський" },
  { emoji: "🏖️", name: "Пляжний",      desc: "2×2 на піску. Динамічний і видовищний. Олімпійський вид з 1996 року. Мінімум одягу, максимум шоу.", badge: "Олімпійський" },
  { emoji: "🪑", name: "Сидячий",       desc: "Паралімпійський вид для спортсменів з інвалідністю. Нижча сітка, менший майданчик.", badge: "Паралімпійський" },
  { emoji: "🌿", name: "Снований",      desc: "Грається на траві. Команди по 9 гравців. Рекреаційний вид, популярний у Нідерландах.", badge: "Аматорський" },
  { emoji: "🏘️", name: "Дворовий",      desc: "Неофіційний формат для дружніх ігор. Команди будь-якої кількості. Головне — рух і задоволення!", badge: "Recreational" },
  { emoji: "💻", name: "Snow Volley",   desc: "Пляжний волейбол на снігу! Проводиться у гірських курортах. Дуже видовищний та екстремальний.", badge: "Екстремальний" },
];

const legends = [
  { emoji: "🇧🇷", name: "Жиба",          country: "🇧🇷 Бразилія",    fact: "Найкращий пасувальник у світі 2000-х. Чотириразовий чемпіон світу, дворазовий олімпійський чемпіон.",   titles: ["ЧС×4", "ОІ×2"] },
  { emoji: "🇷🇺", name: "Єгор Клюка",    country: "🇷🇺 Росія",        fact: "Один з найкращих діагональних 2020-х. Потужна подача та неймовірний стрибок.",                         titles: ["ЧС×1", "ЧЄ×2"] },
  { emoji: "🇮🇹", name: "Іван Зайцев",   country: "🇮🇹 Італія / Росія", fact: "Легендарний діагональний. Виступав за Росію і Італію. Відомий неймовірно потужною подачею.",         titles: ["ОІ×1", "ЧЄ×3"] },
  { emoji: "🇧🇷", name: "Шейла Кастро",  country: "🇧🇷 Бразилія",    fact: "Найкраща волейболістка Латинської Америки. Дворазова олімпійська чемпіонка у складі збірної Бразилії.", titles: ["ОІ×2", "ЧС×1"] },
];

const quizData = [
  { q: "Скільки гравців у команді у класичному волейболі?",     options: ["4", "5", "6", "7"],          answer: 2 },
  { q: "У якому році волейбол став олімпійським видом спорту?", options: ["1956", "1960", "1964", "1968"], answer: 2 },
  { q: "Хто винайшов волейбол?",                                 options: ["Джеймс Нейсміт", "Вільям Морган", "П'єр де Кубертен", "Чарльз Бакстон"], answer: 1 },
  { q: "До якої висоти піднімається чоловіча сітка?",            options: ["2.20 м", "2.35 м", "2.43 м", "2.50 м"], answer: 2 },
  { q: "Яка максимальна кількість торкань за одну атаку?",       options: ["2", "3", "4", "5"],          answer: 1 },
  { q: "Хто носить іншу форму та спеціалізується на захисті?",  options: ["Пасувальник", "Ліберо", "Центральний", "Діагональний"], answer: 1 },
];

/* ===== RENDER RULES ===== */
function renderRules() {
  const el = document.getElementById('rulesGrid');
  if (!el) return;
  el.innerHTML = rules.map((r, i) => `
    <div class="rule-card reveal">
      <div class="rule-num">${String(i+1).padStart(2,'0')}</div>
      <div class="rule-title">${r.title}</div>
      <div class="rule-desc">${r.desc}</div>
    </div>
  `).join('');
}

/* ===== RENDER POSITIONS ===== */
function renderPositions() {
  const el = document.getElementById('posGrid');
  if (!el) return;
  el.innerHTML = positions.map(p => `
    <div class="pos-card reveal">
      <span class="pos-emoji">${p.emoji}</span>
      <div class="pos-name">${p.name}</div>
      <div class="pos-role">${p.role}</div>
      <div class="pos-desc">${p.desc}</div>
    </div>
  `).join('');
}

/* ===== RENDER TYPES ===== */
function renderTypes() {
  const el = document.getElementById('typesGrid');
  if (!el) return;
  el.innerHTML = types.map(t => `
    <div class="type-card reveal">
      <span class="type-emoji">${t.emoji}</span>
      <div class="type-name">${t.name}</div>
      <div class="type-desc">${t.desc}</div>
      <span class="type-badge">${t.badge}</span>
    </div>
  `).join('');
}

/* ===== RENDER LEGENDS ===== */
function renderLegends() {
  const el = document.getElementById('legendsGrid');
  if (!el) return;
  el.innerHTML = legends.map(l => `
    <div class="legend-card reveal">
      <div class="legend-avatar">${l.emoji}</div>
      <div class="legend-body">
        <div class="legend-name">${l.name}</div>
        <div class="legend-country">${l.country}</div>
        <div class="legend-fact">${l.fact}</div>
        <div class="legend-titles">
          ${l.titles.map(t => `<span class="legend-title-badge">${t}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

/* ===== QUIZ ===== */
let qIndex = 0, score = 0, answered = false;
const results = [];

function renderQuiz() {
  const box = document.getElementById('quizBox');
  if (!box) return;

  if (qIndex >= quizData.length) {
    box.innerHTML = `
      <div style="text-align:center;padding:40px 0">
        <div style="font-size:3rem;margin-bottom:12px">🏆</div>
        <div class="quiz-score">${score} / ${quizData.length}</div>
        <p style="color:#666;margin:12px 0 28px;font-size:1.05rem">${score === quizData.length ? 'Ідеально! Ти справжній знавець волейболу!' : score >= 4 ? 'Відмінний результат!' : 'Варто повторити матеріал 😊'}</p>
        <button class="btn btn--primary btn--quiz" onclick="restartQuiz()">Спробувати знову</button>
      </div>`;
    return;
  }

  const q = quizData[qIndex];
  answered = false;
  box.innerHTML = `
    <div class="quiz-progress">
      ${quizData.map((_,i) => `<div class="quiz-dot ${i < qIndex ? (results[i] ? 'done' : 'wrong-dot') : i === qIndex ? 'active' : ''}"></div>`).join('')}
    </div>
    <div class="quiz-question">${qIndex+1}. ${q.q}</div>
    <div class="quiz-options">
      ${q.options.map((o,i) => `<button class="quiz-opt" onclick="answerQuiz(${i})">${o}</button>`).join('')}
    </div>
    <div class="quiz-result" id="qResult"></div>
  `;
}

function answerQuiz(i) {
  if (answered) return;
  answered = true;
  const q = quizData[qIndex];
  const opts = document.querySelectorAll('.quiz-opt');
  const res  = document.getElementById('qResult');
  opts.forEach(o => o.disabled = true);
  if (i === q.answer) {
    opts[i].classList.add('correct');
    score++;
    results.push(true);
    res.textContent = '✅ Правильно!';
    res.style.color = '#166534';
  } else {
    opts[i].classList.add('wrong');
    opts[q.answer].classList.add('correct');
    results.push(false);
    res.textContent = `❌ Неправильно. Правильна відповідь: «${q.options[q.answer]}»`;
    res.style.color = '#991b1b';
  }
  setTimeout(() => { qIndex++; renderQuiz(); }, 1400);
}

function restartQuiz() { qIndex = 0; score = 0; results.length = 0; renderQuiz(); }

/* ===== FLOATING BALLS ===== */
function createBalls() {
  const container = document.getElementById('ballAnim');
  if (!container) return;
  for (let i = 0; i < 12; i++) {
    const el = document.createElement('span');
    el.className = 'floating-ball';
    el.textContent = '🏐';
    el.style.left = Math.random() * 100 + 'vw';
    el.style.animationDuration = (Math.random() * 12 + 10) + 's';
    el.style.animationDelay   = (Math.random() * 12) + 's';
    el.style.fontSize = (Math.random() * 18 + 16) + 'px';
    container.appendChild(el);
  }
}

/* ===== COUNTER ANIMATION ===== */
function animateCounters() {
  document.querySelectorAll('.hc-num').forEach(el => {
    const target = +el.dataset.target;
    const step = target / 60;
    let cur = 0;
    const timer = setInterval(() => {
      cur = Math.min(cur + step, target);
      el.textContent = Math.floor(cur).toLocaleString();
      if (cur >= target) clearInterval(timer);
    }, 24);
  });
}

/* ===== SCROLL REVEAL ===== */
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

/* ===== HERO COUNTER TRIGGER ===== */
function initCounterTrigger() {
  const section = document.querySelector('.hero-counter');
  if (!section) return;
  let triggered = false;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting && !triggered) { triggered = true; animateCounters(); } });
  }, { threshold: 0.5 });
  obs.observe(section);
}

/* ===== NAV ===== */
function initNav() {
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 40));
  const burger = document.getElementById('burger');
  const links  = document.getElementById('navLinks');
  burger?.addEventListener('click', () => links.classList.toggle('open'));
  links?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
}

/* ===== SCROLL TOP ===== */
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('visible', scrollY > 500));
  btn.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
  renderRules();
  renderPositions();
  renderTypes();
  renderLegends();
  renderQuiz();
  createBalls();
  initNav();
  initScrollTop();
  initCounterTrigger();
  setTimeout(initReveal, 120);
});
