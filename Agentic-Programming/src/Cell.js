class Cell {
  constructor(row, column) {
    this.row = row;
    this.column = column;
    this._hasMine = false;
    this._isRevealed = false;
    this._isFlagged = false;
    this._adjacentMines = 0;
  }

  setMine() {
    this._hasMine = true;
  }

  incrementAdjacentMines() {
    this._adjacentMines += 1;
  }

  reveal() {
    if (!this._isFlagged) {
      this._isRevealed = true;
    }
  }

  toggleFlag() {
    if (!this._isRevealed) {
      this._isFlagged = !this._isFlagged;
    }
  }

  getState() {
    return Object.freeze({
      row: this.row,
      column: this.column,
      hasMine: this._hasMine,
      isRevealed: this._isRevealed,
      isFlagged: this._isFlagged,
      adjacentMines: this._adjacentMines,
    });
  }

  hasMine() {
    return this._hasMine;
  }

  isRevealed() {
    return this._isRevealed;
  }

  isFlagged() {
    return this._isFlagged;
  }

  getAdjacentMines() {
    return this._adjacentMines;
  }
}

module.exports = Cell;
module.exports.Cell = Cell;
