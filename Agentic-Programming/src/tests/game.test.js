const test = require('node:test');
const assert = require('node:assert/strict');

const GameEngine = require('../GameEngine');
const MineGenerator = require('../MineGenerator');

class FixedMineGenerator {
  constructor(mineCoordinates) {
    this._mineCoordinates = mineCoordinates;
  }

  placeMines(cells, mineCount, excludedRow, excludedColumn) {
    const available = new Set(cells.flat());
    const mines = this._mineCoordinates.filter(([row, column]) => {
      return row !== excludedRow || column !== excludedColumn;
    });

    assert.equal(mines.length, mineCount);
    for (const [row, column] of mines) {
      const cell = cells[row][column];
      assert.ok(available.has(cell));
      cell.setMine();
    }
  }
}

test('the first click is safe across randomized trials', () => {
  for (let trial = 0; trial < 100; trial += 1) {
    const engine = new GameEngine(8, 8, 10, new MineGenerator());
    const row = trial % 8;
    const column = (trial * 3) % 8;

    engine.reveal(row, column);

    const state = engine.getCellState(row, column);
    assert.equal(state.isRevealed, true, `trial ${trial} should reveal its first click`);
    assert.equal(state.hasMine, false, `trial ${trial} placed a mine under its first click`);
    assert.notEqual(engine.getStatus(), GameEngine.STATUS.LOST);
  }
});

test('edge, corner, and invalid neighbor lookups do not throw', () => {
  const positions = [
    [0, 0], [0, 1], [0, 2],
    [1, 0],          [1, 2],
    [2, 0], [2, 1], [2, 2],
  ];

  for (const [row, column] of positions) {
    const engine = new GameEngine(3, 3, 1, new FixedMineGenerator([[1, 1]]));
    assert.doesNotThrow(() => engine.reveal(row, column));
    assert.doesNotThrow(() => engine.getCellState(row, column));
  }
});

test('flood fill reveals connected empty cells and stops at numbered boundaries', () => {
  const engine = new GameEngine(
    5,
    5,
    3,
    new FixedMineGenerator([[2, 1], [2, 2], [2, 3]])
  );

  engine.reveal(4, 0);

  assert.equal(engine.getCellState(4, 0).isRevealed, true);
  assert.equal(engine.getCellState(3, 3).isRevealed, true);
  assert.equal(engine.getCellState(3, 3).adjacentMines, 2);
  assert.equal(engine.getCellState(3, 0).isRevealed, true);
  assert.equal(engine.getCellState(3, 0).adjacentMines, 1);
  assert.equal(engine.getCellState(2, 0).isRevealed, false);
  assert.equal(engine.getCellState(1, 0).isRevealed, false);
});

test('flagging prevents accidental reveal and updates remaining mine count', () => {
  const engine = new GameEngine(3, 3, 1, new FixedMineGenerator([[0, 0]]));

  assert.equal(engine.getRemainingMines(), 1);
  engine.toggleFlag(0, 0);
  assert.equal(engine.getRemainingMines(), 0);
  assert.equal(engine.getCellState(0, 0).isFlagged, true);

  engine.reveal(0, 0);
  assert.equal(engine.getStatus(), GameEngine.STATUS.READY);
  assert.equal(engine.getCellState(0, 0).isRevealed, false);
  assert.equal(engine.getCellState(0, 0).isFlagged, true);

  engine.toggleFlag(0, 0);
  assert.equal(engine.getRemainingMines(), 1);
});

test('win occurs when every safe cell is revealed', () => {
  const engine = new GameEngine(3, 3, 1, new FixedMineGenerator([[1, 1]]));

  for (let row = 0; row < 3; row += 1) {
    for (let column = 0; column < 3; column += 1) {
      if (row !== 1 || column !== 1) engine.reveal(row, column);
    }
  }

  assert.equal(engine.getStatus(), GameEngine.STATUS.WON);
});

test('loss occurs on a mine and reveals all mines', () => {
  const engine = new GameEngine(3, 3, 1, new FixedMineGenerator([[0, 0]]));

  engine.reveal(0, 1);
  assert.equal(engine.getStatus(), GameEngine.STATUS.PLAYING);
  engine.reveal(0, 0);

  assert.equal(engine.getStatus(), GameEngine.STATUS.LOST);
  assert.deepEqual(engine.getCellState(0, 0), {
    row: 0,
    column: 0,
    hasMine: true,
    isRevealed: true,
    isFlagged: false,
    adjacentMines: 0,
  });
});
