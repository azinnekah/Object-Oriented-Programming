(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./Board'));
    module.exports.GameEngine = module.exports;
  } else {
    root.GameEngine = factory(root.Board);
  }
}(typeof self !== 'undefined' ? self : this, function (Board) {

class GameEngine {
  constructor(rows, columns, mineCount, mineGenerator) {
    if (typeof rows === 'object' && rows !== null) {
      const options = rows;
      rows = options.rows;
      columns = options.columns;
      mineCount = options.mineCount;
      mineGenerator = options.mineGenerator;
    }
    this._configuration = Object.freeze({ rows, columns, mineCount, mineGenerator });
    this.reset();
  }

  reveal(row, column) {
    return this._board.reveal(row, column);
  }

  toggleFlag(row, column) {
    return this._board.toggleFlag(row, column);
  }

  restart() {
    this.reset();
  }

  reset() {
    const { rows, columns, mineCount, mineGenerator } = this._configuration;
    this._board = new Board(rows, columns, mineCount, mineGenerator);
  }

  getCellState(row, column) {
    return this._board.getCellState(row, column);
  }

  getDimensions() {
    return this._board.getDimensions();
  }

  getStatus() {
    return this._board.getStatus();
  }

  getRemainingMines() {
    return this._board.getRemainingMines();
  }
}

GameEngine.STATUS = Board.STATUS;
return GameEngine;
}));
