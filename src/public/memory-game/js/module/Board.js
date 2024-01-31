export default class Board {
  #height
  #width
  #images

  /**
   * Create a board with shuffled pairs of images.
   * @param {number} height the height of the board
   * @param {number} width the width of the board
   */
  constructor (height, width) {
    this.height = height
    this.width = width
    this.images = []
    for (let i = 0; i < height * width / 2; i++) {
      this.images[i * 2] = i + 1
      this.images[i * 2 + 1] = i + 1
    }
    this.shuffle()
  }

  get height () {
    return this.#height
  }

  get width () {
    return this.#width
  }

  set height (h) {
    this.#height = h
  }

  set width (w) {
    this.#width = w
  }

  /**
   * Shuffle the images in the board.
   */
  shuffle () {
    for (let i = this.images.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.images[i], this.images[j]] = [this.images[j], this.images[i]]
    }
  }

  /**
   * Check if two images are the same.
   * @param {number} image1 the position of an image
   * @param {number} image2 the position of another image
   * @returns {boolean} true if the two images are the same, otherwise false
   */
  areSame (image1, image2) {
    return this.images[image1] === this.images[image2]
  }
}
