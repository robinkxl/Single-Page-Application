import Board from './module/Board.js'

document.addEventListener('DOMContentLoaded', function () {
  const memoryGameContainer = document.getElementById('memory-game')
  const boardSizeButtons = document.getElementById('board-size-selection')

  /**
   * Setup the memory game board.
   * @param {number} height the height of the board
   * @param {number} width the width of the board
   */
  function setupGameBoard (height, width) {
    // Create a new board with the selected size
    const board = new Board(height, width)

    // Clear the board
    memoryGameContainer.innerHTML = ''

    // Populate the game board
    for (let i = 0; i < height * width; i++) {
      const card = document.createElement('div')
      card.className = 'card'
      card.innerHTML = '<img src="./image/0.png"/>'
      card.addEventListener('click', () => handleCardClick(i))
      memoryGameContainer.appendChild(card)
    }

    let attempts = 0
    let selectedCards = []
    let disableClick = false

    // Show the game board
    memoryGameContainer.style.display = 'grid'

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
          attempts += 1
          disableClick = true

          // Check if the selected cards are a match
          setTimeout(() => {
            if (board.areSame(selectedCards[0], selectedCards[1])) {
              removeCards(selectedCards)
              checkWin() // Check for a win after removing cards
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
        card.innerHTML = '<img src="./image/0.png"/>'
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

    /**
     * Check if the game is won.
     */
    function checkWin () {
      const hiddenCards = document.querySelectorAll('.hidden')
      if (hiddenCards.length === height * width) {
        displayWinMessage()
        attempts = 0
      }
    }

    /**
     * Display the winning message and the user's attempts.
     */
    function displayWinMessage () {
      const winMessage = document.createElement('div')
      winMessage.className = 'win-message'
      winMessage.textContent = 'You Won!'
      boardSizeButtons.insertAdjacentElement('afterend', winMessage)

      const attemptsMessage = document.createElement('div')
      attemptsMessage.className = 'attempts'
      attemptsMessage.textContent = `Total Attempts: ${attempts}`
      winMessage.insertAdjacentElement('afterend', attemptsMessage)
    }

    // Reset the game and hide the winning message.
    /**
     *
     */
    function resetGame () {
      memoryGameContainer.innerHTML = ''
      const winMessage = document.querySelector('.win-message')
      if (winMessage) {
        winMessage.remove()
      }
      const attemptsMessage = document.querySelector('.attempts')
      if (attemptsMessage) {
        attemptsMessage.remove()
      }
    }

    // Event listeners for board size buttons
    document.getElementById('size-1x4').addEventListener('click', () => {
      resetGame()
      setupGameBoard(1, 4)
    })
    document.getElementById('size-2x4').addEventListener('click', () => {
      resetGame()
      setupGameBoard(2, 4)
    })
    document.getElementById('size-4x4').addEventListener('click', () => {
      resetGame()
      setupGameBoard(4, 4)
    })
  }

  // Initial setup for the game board
  setupGameBoard(4, 4)
})
