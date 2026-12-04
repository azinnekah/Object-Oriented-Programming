(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
    module.exports.MineGenerator = module.exports;
  } else {
    root.MineGenerator = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
class MineGenerator {
  constructor(random = Math.random) {
    if (typeof random !== 'function') {
      throw new TypeError('random must be a function');
    }
    this._random = random;
  }

  placeMines(cells, mineCount, excludedRow, excludedColumn) {
    const available = cells
      .flat()
      .filter((cell) => cell.row !== excludedRow || cell.column !== excludedColumn);

    if (!Number.isInteger(mineCount) || mineCount < 0 || mineCount > available.length) {
      throw new RangeError('mineCount must fit in the available cells');
    }

    // Partial Fisher-Yates shuffle: each selected cell is used once.
    for (let index = 0; index < mineCount; index += 1) {
      const offset = Math.floor(this._random() * (available.length - index));
      const selectedIndex = index + offset;
      [available[index], available[selectedIndex]] = [available[selectedIndex], available[index]];
      available[index].setMine();
    }
  }
}

return MineGenerator;
}));
