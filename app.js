// ── CARD SYMBOLS (8 pairs = 16 cards) ──
const SYMBOLS = ['💗','🌙','✨','💍','🌹','⭐','💌','🦋'];
let deck = [];
let flipped = [];
let matchedCount = 0;
let moves = 0;
let lock = false;

const grid      = document.getElementById('grid');
const movesEl   = document.getElementById('moves');
const pairsEl   = document.getElementById('pairs');
const resetBtn  = document.getElementById('reset-btn');
const winOverlay= document.getElementById('win-overlay');
const playAgain = document.getElementById('play-again');
const winMoves  = document.getElementById('win-moves');

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildDeck() {
  deck = shuffle([...SYMBOLS, ...SYMBOLS]);
  flipped = [];
  matchedCount = 0;
  moves = 0;
  lock = false;
  movesEl.textContent = moves;
  pairsEl.textContent = '0';
  winOverlay.classList.remove('show');
  renderGrid();
}

function renderGrid() {
  grid.innerHTML = '';
  deck.forEach((symbol, i) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.index = i;
    card.dataset.symbol = symbol;

    card.innerHTML = `
      <div class="card-inner">
        <div class="card-face card-back">🌙</div>
        <div class="card-face card-front">${symbol}</div>
      </div>
    `;

    card.addEventListener('click', () => handleFlip(card));
    grid.appendChild(card);
  });
}

function handleFlip(card) {
  if (lock) return;
  if (card.classList.contains('flipped') || card.classList.contains('matched')) return;
  if (flipped.length === 2) return;

  card.classList.add('flipped');
  flipped.push(card);

  if (flipped.length === 2) {
    moves++;
    movesEl.textContent = moves;
    lock = true;

    const [a, b] = flipped;
    if (a.dataset.symbol === b.dataset.symbol) {
      setTimeout(() => {
        a.classList.add('matched');
        b.classList.add('matched');
        matchedCount++;
        pairsEl.textContent = matchedCount;
        flipped = [];
        lock = false;
        if (matchedCount === SYMBOLS.length) {
          setTimeout(showWin, 500);
        }
      }, 400);
    } else {
      setTimeout(() => {
        a.classList.remove('flipped');
        b.classList.remove('flipped');
        flipped = [];
        lock = false;
      }, 850);
    }
  }
}

function showWin() {
  winMoves.textContent = moves;
  winOverlay.classList.add('show');
  launchHearts();
}

resetBtn.addEventListener('click', buildDeck);
playAgain.addEventListener('click', buildDeck);

buildDeck();

// ── CANVAS PARTICLES ──
const canvas = document.getElementById('canvas');
const ctx    = canvas.getContext('2d');
function resizeCanvas() { canvas.width = innerWidth; canvas.height = innerHeight; }
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const particles = Array.from({ length: 50 }, () => ({
  x: Math.random(), y: Math.random(),
  r: Math.random()*.8+.2,
  vx:(Math.random()-.5)*.18, vy:(Math.random()-.5)*.18,
  a: Math.random(), da:(Math.random()-.5)*.007,
  c: Math.random()>.5 ? '201,168,76' : '201,107,138'
}));

function drawCanvas() {
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0,0,W,H);
  particles.forEach(p => {
    p.x += p.vx/W; p.y += p.vy/H;
    p.a += p.da;
    if (p.a<.05||p.a>.85) p.da*=-1;
    if (p.x<0) p.x=1; if (p.x>1) p.x=0;
    if (p.y<0) p.y=1; if (p.y>1) p.y=0;
    const px=p.x*W, py=p.y*H;
    const g=ctx.createRadialGradient(px,py,0,px,py,p.r*6);
    g.addColorStop(0,`rgba(${p.c},${p.a})`);
    g.addColorStop(1,`rgba(${p.c},0)`);
    ctx.beginPath(); ctx.arc(px,py,p.r*6,0,Math.PI*2);
    ctx.fillStyle=g; ctx.fill();
  });
  requestAnimationFrame(drawCanvas);
}
drawCanvas();

// ── HEARTS ──
function launchHearts() {
  const syms = ['💗','🌙','✨','💗','💍'];
  for (let i=0;i<30;i++) {
    setTimeout(() => {
      const h = document.createElement('div');
      h.className = 'heart-p';
      h.textContent = syms[Math.floor(Math.random()*syms.length)];
      h.style.cssText += `left:${Math.random()*100}vw;font-size:${.8+Math.random()*1.3}rem;animation-duration:${2+Math.random()*2.5}s;`;
      document.body.appendChild(h);
      setTimeout(()=>h.remove(),5000);
    }, i*130);
  }
}
