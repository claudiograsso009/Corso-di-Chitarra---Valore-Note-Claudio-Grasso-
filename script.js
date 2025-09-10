// Mappa delle figure musicali con immagini e valore nello spartito
const figureImages = {
  'Semibreve': { images: ['img/semibreve.png'], value: '4/4' },
  'Minima': { images: ['img/minima.png'], value: '2/4' },
  'Semiminima': { images: ['img/semiminima.png'], value: '1/4' },
  'Croma': { images: ['img/croma.png'], value: '1/8' },
  'Semicroma': { images: ['img/semicroma.png'], value: '1/16' },

  'Semibreve Pausa': { images: ['img/pausa_semibreve.png'], value: '4/4' },
  'Minima Pausa': { images: ['img/pausa_minima.png'], value: '2/4' },
  'Semiminima Pausa': { images: ['img/pausa_semiminima.png'], value: '1/4' },
  'Croma Pausa': { images: ['img/pausa_croma.png'], value: '1/8' },
  'Semicroma Pausa': { images: ['img/pausa_semicroma.png'], value: '1/16' }
};



// Elementi della pagina
const staff = document.getElementById('note');
const optionsDiv = document.getElementById('options');
const feedbackDiv = document.getElementById('feedback');
const scoreDiv = document.getElementById('score');

let score = 0;
let figureHistory = {};
let currentFigure = null; // memorizza la figura corrente

// Funzione per estrarre una figura casuale
function pickFigure() {
  const keys = Object.keys(figureImages);
  const randomIndex = Math.floor(Math.random() * keys.length);
  currentFigure = keys[randomIndex];
  const { images } = figureImages[currentFigure];

  // ciclaggio immagini se ce ne sono più di una
  if (!figureHistory[currentFigure]) figureHistory[currentFigure] = 0;
  const imageIndex = figureHistory[currentFigure] % images.length;
  figureHistory[currentFigure]++;

  staff.innerHTML = `<img src="${images[imageIndex]}" alt="${currentFigure}">`;

  generateOptions(currentFigure);
}

// Genera pulsanti con i possibili valori (tipo 4/4, 2/4, ecc.)
function generateOptions(currentFigure) {
  optionsDiv.innerHTML = '';

  const allValues = [...new Set(Object.values(figureImages).map(f => f.value))];
  const correctValue = figureImages[currentFigure].value;

  // Prende valori sbagliati
  const otherValues = allValues.filter(v => v !== correctValue);
  const randomValues = otherValues.sort(() => 0.5 - Math.random()).slice(0, 3);

  // Mischia le opzioni
  const options = [correctValue, ...randomValues].sort(() => 0.5 - Math.random());

  options.forEach(value => {
    const btn = document.createElement('button');
    btn.textContent = value;
    btn.addEventListener('click', () => checkAnswer(value));
    optionsDiv.appendChild(btn);
  });
}

// Controlla la risposta
function checkAnswer(selectedValue) {
  const correctValue = figureImages[currentFigure].value;

  if (selectedValue === correctValue) {
    feedbackDiv.textContent = 'Risposta Corretta!';
    feedbackDiv.style.color = '#28a745';
    score++;
  } else {
    feedbackDiv.textContent = `Risposta Errata! (era ${correctValue})`;
    feedbackDiv.style.color = '#dc3545';
    score = 0;
  }

  scoreDiv.textContent = `Punteggio: ${score}`;

  setTimeout(() => {
    feedbackDiv.textContent = '';
    pickFigure();
  }, 1200);
}

// Avvio del gioco
pickFigure();
scoreDiv.textContent = `Punteggio: ${score}`;
