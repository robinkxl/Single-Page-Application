import Board from './module/Board.js'
import ScoreBoard from './module/ScoreBoard.js'

document.addEventListener('DOMContentLoaded', function () {
  const memoryGameContainer = document.getElementById('memory-game')
  const scoreBoard = new ScoreBoard()
  let board = null
  let attempts = 0
  let selectedCards = []
  let disableClick = false
  let focusedCard = null

  // Add a keyboard event listener
  window.addEventListener('keydown', handleKeyboardInput)

  /**
   * Setup the memory game board.
   * @param {number} height the height of the board
   * @param {number} width the width of the board
   */
  function setupGameBoard (height, width) {
    // Create a new board with the selected size
    board = new Board(height, width)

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

    // Show the game board
    memoryGameContainer.style.display = 'grid'

    // Reset game state
    attempts = 0
    selectedCards = []
    disableClick = false
    focusedCard = null

    // Add a keyboard event listener
    window.addEventListener('keydown', handleKeyboardInput)
  }

  /**
   * Handle any keyboard key being pressed.
   * @param {KeyboardEvent} event the keyboard event
   */
  function handleKeyboardInput (event) {
    // if any key is clicked focus the first not hidden card on the board
    if (focusedCard === null) {
      for (let position = 0; position < board.height * board.width; position++) {
        const card = memoryGameContainer.children[position]
        if (!card.classList.contains('hidden')) {
          focusCard(position)
          focusedCard = position
          return
        }
      }
    }

    // Move around the focused card (up, down, left right, and enter key buttons)
    if (event.key === 'ArrowUp') {
      if (focusedCard >= board.width) {
        removeFocus(focusedCard)
        focusedCard -= board.width
        focusCard(focusedCard)
      }
      console.log('Arrow key pressed:', event.key)
      console.log('focused card:', focusedCard)
    } else if (event.key === 'ArrowDown') {
      if (focusedCard < board.width * board.height - board.width) {
        removeFocus(focusedCard)
        focusedCard += board.width
        focusCard(focusedCard)
      }
      console.log('Arrow key pressed:', event.key)
      console.log('focused card:', focusedCard)
    } else if (event.key === 'ArrowLeft') {
      if (focusedCard > 0) {
        removeFocus(focusedCard)
        focusedCard -= 1
        focusCard(focusedCard)
      }
      console.log('Arrow key pressed:', event.key)
      console.log('focused card:', focusedCard)
    } else if (event.key === 'ArrowRight') {
      if (focusedCard < board.height * board.width - 1) {
        removeFocus(focusedCard)
        focusedCard += 1
        focusCard(focusedCard)
      }
      console.log('Arrow key pressed:', event.key)
      console.log('focused card:', focusedCard)
    } else if (event.key === 'Enter') {
      const focusedCardElement = memoryGameContainer.children[focusedCard]
      console.log('Arrow key pressed:', event.key)
      if (!focusedCardElement.classList.contains('hidden')) {
        removeFocus(focusedCard)
        handleCardClick(focusedCard)
      }
    }
  }

  /**
   * Add focus to the given card while moving around with the arrow keys.
   * @param {number} position the position of the card
   */
  function focusCard (position) {
    const card = memoryGameContainer.children[position]
    // Add a class to add focus on the card
    card.classList.add('focused')
  }

  /**
   * Remove focus from the card while moving away using the arrow keys.
   * @param {number} position  the position of the card
   */
  function removeFocus (position) {
    const card = memoryGameContainer.children[position]
    // Remove class that adds focus on the card
    card.classList.remove('focused')
  }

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
    console.log(`Revealing card at position ${position}`)

    const imgElement = card.querySelector('img')
    imgElement.src = `./image/${imageNumber}.png`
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

      // Remove the click event listener
      card.removeEventListener('click', handleCardClick)
    })
  }

  /**
   * Check if the game is won.
   */
  function checkWin () {
    const hiddenCards = document.querySelectorAll('.hidden')
    if (hiddenCards.length === board.height * board.width) {
      displayWinMessage()

      // update the score board based on the board size
      if (board.height === 1) {
        scoreBoard.setTop1x4Player(attempts)
      } else if (board.height === 2) {
        scoreBoard.setTop2x4Player(attempts)
      } else if (board.height === 4) {
        scoreBoard.setTop4x4Player(attempts)
      }

      // reset attempts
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
    memoryGameContainer.insertAdjacentElement('beforebegin', winMessage)

    const attemptsMessage = document.createElement('div')
    attemptsMessage.className = 'attempts'
    attemptsMessage.textContent = `Total Attempts: ${attempts}`
    winMessage.insertAdjacentElement('afterend', attemptsMessage)
  }

  /**
   * Reset the game and hide the winning message.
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

    focusedCard = null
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

  /**
   * What to do when the window is closed.
   */
  window.addEventListener('beforeunload', function (event) {
    event.preventDefault()
    window.removeEventListener('keydown', handleKeyboardInput)
  })
})
