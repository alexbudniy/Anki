let cards = [];
let currentCardIndex = 0;
let isFlipped = false;

// DOM elements
const flashcard = document.getElementById('flashcard');
const spanishWord = document.getElementById('spanishWord');
const englishWord = document.getElementById('englishWord');
const examples = document.getElementById('examples');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const totalCards = document.getElementById('totalCards');
const currentCard = document.getElementById('currentCard');

// Load cards from embedded data
function loadCards() {
    cards = wordsData;
    totalCards.textContent = cards.length;
    displayCard();
}

// Display current card
function displayCard() {
    if (cards.length === 0) return;

    const card = cards[currentCardIndex];
    spanishWord.textContent = card.spanish;
    englishWord.textContent = card.english;

    // Display examples
    examples.innerHTML = '';
    card.examples.forEach(example => {
        const p = document.createElement('p');
        p.className = 'example';
        p.textContent = example;
        examples.appendChild(p);
    });

    // Update progress
    const progress = ((currentCardIndex + 1) / cards.length) * 100;
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `Card ${currentCardIndex + 1} / ${cards.length}`;
    currentCard.textContent = currentCardIndex + 1;

    // Update button states
    prevBtn.disabled = currentCardIndex === 0;
    nextBtn.disabled = currentCardIndex === cards.length - 1;

    // Reset flip state
    if (isFlipped) {
        flashcard.classList.remove('flipped');
        isFlipped = false;
    }
}

// Flip card
function flipCard() {
    flashcard.classList.toggle('flipped');
    isFlipped = !isFlipped;
}

// Navigation
function nextCard() {
    if (currentCardIndex < cards.length - 1) {
        currentCardIndex++;
        displayCard();
    }
}

function prevCard() {
    if (currentCardIndex > 0) {
        currentCardIndex--;
        displayCard();
    }
}

// Shuffle cards
function shuffleCards() {
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    currentCardIndex = 0;
    displayCard();
}

// Event listeners
flashcard.addEventListener('click', flipCard);
nextBtn.addEventListener('click', nextCard);
prevBtn.addEventListener('click', prevCard);
shuffleBtn.addEventListener('click', shuffleCards);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
        nextCard();
    } else if (e.key === 'ArrowLeft') {
        prevCard();
    } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        flipCard();
    }
});

// Initialize
loadCards();
