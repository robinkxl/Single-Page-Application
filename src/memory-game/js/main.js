import Board from './module/Board.js'

const boardHeight = 4
const boardWidth = 4

const board = new Board(boardHeight, boardWidth)

const memoryGameContainer = document.getElementById('memory-game')

// Populate the game board
for (let i = 0; i < boardHeight * boardWidth; i++) {
  const card = document.createElement('div')
  card.className = 'card'
  card.innerHTML = `<img src="./image/0.png"/>`
  card.addEventListener('click', () => handleCardClick(i))
  memoryGameContainer.appendChild(card)
}

let selectedCards = []
let disableClick = false

/**
 * Handle clicking on a card.
 * @param {number} position the position of the card in the board
 */
function handleCardClick (position) {
  if (disableClick) return

  // Prevent selecting more than 2 cards
  if (selectedCards.length < 2 && selectedCards.indexOf(position) === -1) {
    selectedCards.push(position)
    revealCard(position)

    if (selectedCards.length === 2) {
      disableClick = true

      // Check if the selected cards are a match
      setTimeout(() => {
        if (board.areSame(selectedCards[0], selectedCards[1])) {
          removeCards(selectedCards)
        } else {
          hideCards(selectedCards)
        }

        selectedCards = []
        disableClick = false
      }, 1000)
    }
  }
}

/**
 * Reveal the card after it is clicked.
 * @param {number} position the position of the card in the board
 */
function revealCard (position) {
  const card = memoryGameContainer.children[position]
  const imageNumber = board.images[position]
  card.innerHTML = `<img src="./image/${imageNumber}.png"/>`
}

/**
 * Hide the two (different) cards that have been revealed.
 * @param {number[]} positions the cards to hide
 */
function hideCards (positions) {
  positions.forEach(position => {
    const card = memoryGameContainer.children[position]
    card.innerHTML = `<img src="./image/0.png"/>`
  })
}

/**
 * Remove the two (same) cards that have been revealed.
 * @param {number[]} positions the cards to remove
 */
function removeCards (positions) {
  positions.forEach(position => {
    const card = memoryGameContainer.children[position]

    // Add a class to make the card invisible and not clickable
    card.classList.add('hidden')

    // Optional: Remove the click event listener
    card.removeEventListener('click', handleCardClick)
  })
}
