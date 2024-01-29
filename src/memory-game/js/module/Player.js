export default class Player {
  #name
  #score

  constructor (name, score) {
    this.#name = name
    this.#score = score
  }

  /**
   * Set a name to the player.
   * @param {string} name the name of the player
   */
  set name (name) {
    this.#name = name
  }

  /**
   * Set the score of the player.
   * @param {number} score the score of the player
   */
  set score (score) {
    this.#score = score
  }

  /**
   * Get the name of the player.
   * @returns {string} the name of the player
   */
  get name () {
    return this.#name
  }

  /**
   * Get the score of the player.
   * @returns {number} the score of the player
   */
  get score () {
    return this.#score
  }
}
