const CARDS = [
  { front: 'Hola', back: 'Hello' },
  { front: 'Adiós', back: 'Goodbye' },
  { front: 'Gracias', back: 'Thank you' },
  { front: 'Por favor', back: 'Please' },
  { front: 'Buenos días', back: 'Good morning' },
  { front: 'Buenas noches', back: 'Good night' },
  { front: '¿Cómo estás?', back: 'How are you?' },
  { front: 'Bien', back: 'Well' },
  { front: 'Mal', back: 'Bad' },
  { front: 'Agua', back: 'Water' },
  { front: 'Comida', back: 'Food' },
  { front: 'Casa', back: 'House' },
  { front: 'Libro', back: 'Book' },
  { front: 'Amigo', back: 'Friend' },
  { front: 'Familia', back: 'Family' },
  { front: 'Tiempo', back: 'Time' },
  { front: 'Trabajo', back: 'Work' },
  { front: 'Escuela', back: 'School' },
  { front: 'Ciudad', back: 'City' },
  { front: 'Camino', back: 'Road' },
];

const card = document.getElementById('card');
const frontText = document.getElementById('frontText');
const backText = document.getElementById('backText');
const counter = document.getElementById('counter');
const barFill = document.getElementById('barFill');
const statusEl = document.getElementById('status');
const knownBtn = document.getElementById('knownBtn');
const flipBtn = document.getElementById('flipBtn');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const shuffleBtn = document.getElementById('shuffleBtn');

let deck = [...CARDS];
let position = 0;
let flipped = false;
const known = new Set();

function render() {
  const item = deck[position];

  frontText.textContent = item.front;
  backText.textContent = item.back;
  counter.textContent = `${position + 1} / ${deck.length}`;
  barFill.style.width = `${(known.size / deck.length) * 100}%`;

  flipped = false;
  card.classList.remove('flipped');
  card.setAttribute('aria-label', `Flip card: ${item.front}`);

  const isKnown = known.has(item.front);
  knownBtn.textContent = isKnown ? 'Known' : 'Got it';
  knownBtn.classList.toggle('known-done', isKnown);
  knownBtn.disabled = isKnown;

  statusEl.textContent = known.size === deck.length
    ? `All ${deck.length} cards marked as known.`
    : `${known.size} of ${deck.length} marked as known. Click the card to flip it.`;
}

function goTo(next) {
  position = (next + deck.length) % deck.length;
  render();
}

function flip() {
  flipped = !flipped;
  card.classList.toggle('flipped', flipped);
}

function shuffle() {
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  position = 0;
  render();
  statusEl.textContent = 'Deck shuffled. Same cards, new order.';
}

function markKnown() {
  const item = deck[position];
  if (known.has(item.front)) return;

  known.add(item.front);
  render();

  if (known.size === deck.length) {
    statusEl.textContent = `All ${deck.length} cards marked as known. Nicely done.`;
    return;
  }

  goTo(position + 1);
}

card.addEventListener('click', flip);
flipBtn.addEventListener('click', flip);
nextBtn.addEventListener('click', () => goTo(position + 1));
prevBtn.addEventListener('click', () => goTo(position - 1));
shuffleBtn.addEventListener('click', shuffle);
knownBtn.addEventListener('click', markKnown);

document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') goTo(position + 1);
  if (event.key === 'ArrowLeft') goTo(position - 1);
  if (event.key === ' ' && event.target === document.body) {
    event.preventDefault();
    flip();
  }
});

render();
