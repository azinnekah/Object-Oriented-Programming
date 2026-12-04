(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./Cell'), require('./MineGenerator'));
    module.exports.Board = module.exports;
    module.exports.STATUS = module.exports.STATUS;
  } else {
    root.Board = factory(root.Cell, root.MineGenerator);
  }
}(typeof self !== 'undefined' ? self : this, function (Cell, MineGenerator) {

const STATUS = Object.freeze({
  READY: 'READY',
  PLAYING: 'PLAYING',
  WON: 'WON',
  LOST: 'LOST',
});

class Board {
  constructor(rows, columns, mineCount, mineGenerator = new MineGenerator()) {
    if (!Number.isInteger(rows) || rows < 1 || !Number.isInteger(columns) || columns < 1) {
      throw new RangeError('rows and columns must be positive integers');
    }
    if (!Number.isInteger(mineCount) || mineCount < 0 || mineCount >= rows * columns) {
      throw new RangeError('mineCount must be between zero and the number of cells minus one');
    }
    if (!mineGenerator || typeof mineGenerator.placeMines !== 'function') {
      throw new TypeError('mineGenerator must provide placeMines');
    }

    this._rows = rows;
    this._columns = columns;
    this._mineCount = mineCount;
    this._mineGenerator = mineGenerator;
    this._status = STATUS.READY;
    this._revealedSafeCells = 0;
    this._cells = this._createCells();
  }

  reveal(row, column) {
    const cell = this._cellAt(row, column);
    if (!cell || this._status === STATUS.WON || this._status === STATUS.LOST || cell.isRevealed() || cell.isFlagged()) {
      return this.getStatus();
    }

    if (this._status === STATUS.READY) {
      this._mineGenerator.placeMines(this._cells, this._mineCount, row, column);
      this._calculateAdjacentMines();
      this._status = STATUS.PLAYING;
    }

    if (cell.hasMine()) {
      this._status = STATUS.LOST;
      this.revealAllMines();
      return this.getStatus();
    }

    this._revealSafeArea(cell);
    if (this._revealedSafeCells === this._rows * this._columns - this._mineCount) {
      this._status = STATUS.WON;
    }
    return this.getStatus();
  }

  toggleFlag(row, column) {
    const cell = this._cellAt(row, column);
    if (!cell || this._status === STATUS.WON || this._status === STATUS.LOST || cell.isRevealed()) {
      return this.getStatus();
    }
    cell.toggleFlag();
    return this.getStatus();
  }

  getCellState(row, column) {
    const cell = this._cellAt(row, column);
    if (!cell) return null;
    const state = { ...cell.getState() };
    if (this._status === STATUS.READY || this._status === STATUS.PLAYING) {
      state.hasMine = false;
    }
    return Object.freeze(state);
  }

  revealAllMines() {
    if (this._status === STATUS.LOST) this._revealMines();
  }

  getDimensions() {
    return Object.freeze({ rows: this._rows, columns: this._columns });
  }

  getStatus() {
    return this._status;
  }

  getRemainingMines() {
    let flags = 0;
    for (const row of this._cells) {
      for (const cell of row) flags += cell.isFlagged() ? 1 : 0;
    }
    return this._mineCount - flags;
  }

  _createCells() {
    return Array.from({ length: this._rows }, (_, row) =>
      Array.from({ length: this._columns }, (_, column) => new Cell(row, column))
    );
  }

  _cellAt(row, column) {
    return Number.isInteger(row) && Number.isInteger(column) && this._cells[row]?.[column];
  }

  _neighbors(row, column) {
    const neighbors = [];
    for (let rowOffset = -1; rowOffset <= 1; rowOffset += 1) {
      for (let columnOffset = -1; columnOffset <= 1; columnOffset += 1) {
        if (rowOffset === 0 && columnOffset === 0) continue;
        const cell = this._cellAt(row + rowOffset, column + columnOffset);
        if (cell) neighbors.push(cell);
      }
    }
    return neighbors;
  }

  _calculateAdjacentMines() {
    for (const row of this._cells) {
      for (const cell of row) {
        for (const neighbor of this._neighbors(cell.row, cell.column)) {
          if (neighbor.hasMine()) cell.incrementAdjacentMines();
        }
      }
    }
  }

  _revealSafeArea(startCell) {
    const queue = [startCell];
    const queued = new Set([startCell]);
    let head = 0;

    while (head < queue.length) {
      const cell = queue[head++];
      if (cell.isRevealed() || cell.isFlagged() || cell.hasMine()) continue;
      cell.reveal();
      this._revealedSafeCells += 1;
      if (cell.getAdjacentMines() !== 0) continue;
      for (const neighbor of this._neighbors(cell.row, cell.column)) {
        if (!queued.has(neighbor) && !neighbor.hasMine() && !neighbor.isFlagged()) {
          queued.add(neighbor);
          queue.push(neighbor);
        }
      }
    }
  }

  _revealMines() {
    for (const row of this._cells) {
      for (const cell of row) if (cell.hasMine()) cell.revealMine();
    }
  }
}

Board.STATUS = STATUS;
return Board;
}));
