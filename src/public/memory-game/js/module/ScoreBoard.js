export default class ScoreBoard {
  #top1x4Player = null
  #top2x4Player = null
  #top4x4Player = null

  /**
   * Set the top player for a 1x4 board.
   * @param {number} score the score of the player
   */
  setTop1x4Player (score) {
    if (this.higherThan1x4Player(score)) {
      const name = this.getPlayersName()
      this.#top1x4Player = score
      document.getElementById('name1x4').textContent = name
      document.getElementById('score1x4').textContent = score
    }
  }

  /**
   * Set the top player for a 2x4 board.
   * @param {number} score the score of the player
   */
  setTop2x4Player (score) {
    if (this.higherThan2x4Player(score)) {
      const name = this.getPlayersName()
      this.#top2x4Player = score
      document.getElementById('name2x4').textContent = name
      document.getElementById('score2x4').textContent = score
    }
  }

  /**
   * Set the top player for a 4x4 board.
   * @param {number} score the score of the player
   */
  setTop4x4Player (score) {
    if (this.higherThan4x4Player(score)) {
      const name = this.getPlayersName()
      this.#top4x4Player = score
      document.getElementById('name4x4').textContent = name
      document.getElementById('score4x4').textContent = score
    }
  }

  higherThan1x4Player (score) {
    if (this.#top1x4Player === null) {
      return true
    }
    return score <= this.#top1x4Player
  }

  higherThan2x4Player (score) {
    if (this.#top2x4Player === null) {
      return true
    }
    return score <= this.#top2x4Player
  }

  higherThan4x4Player (score) {
    if (this.#top4x4Player === null) {
      return true
    }
    return score <= this.#top4x4Player
  }

  getPlayersName () {
    const name = prompt('Please enter your name to submit your score', '')
    if (name === null || name === '') {
      return 'unknown'
    }
    return name
  }
}
