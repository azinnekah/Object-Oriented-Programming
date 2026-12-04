(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
    module.exports.Renderer = module.exports;
  } else {
    root.Renderer = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
class Renderer {
  constructor({ boardElement, statusElement, remainingElement, timerElement, onReveal, onToggleFlag }) {
    this._boardElement = boardElement;
    this._statusElement = statusElement;
    this._remainingElement = remainingElement;
    this._timerElement = timerElement;
    this._onReveal = onReveal;
    this._onToggleFlag = onToggleFlag;
  }

  render(readOnlyEngine) {
    const dimensions = readOnlyEngine.getDimensions();
    this._boardElement.replaceChildren();
    this._boardElement.style.setProperty('--columns', dimensions.columns);
    this._statusElement.textContent = readOnlyEngine.getStatus();
    this._remainingElement.textContent = readOnlyEngine.getRemainingMines();

    for (let row = 0; row < dimensions.rows; row += 1) {
      for (let column = 0; column < dimensions.columns; column += 1) {
        const state = readOnlyEngine.getCellState(row, column);
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'cell';
        button.setAttribute('aria-label', `Cell ${row + 1}, ${column + 1}`);
        button.addEventListener('click', () => this._onReveal(row, column));
        button.addEventListener('contextmenu', (event) => {
          event.preventDefault();
          this._onToggleFlag(row, column);
        });

        if (state.isRevealed) {
          button.classList.add('revealed');
          if (state.hasMine) {
            button.classList.add('mine');
            button.textContent = '💣';
          } else if (state.adjacentMines > 0) {
            button.classList.add(`number-${state.adjacentMines}`);
            button.textContent = state.adjacentMines;
          }
        } else if (state.isFlagged) {
          button.classList.add('flagged');
          button.textContent = '⚑';
        }
        this._boardElement.append(button);
      }
    }
  }
}

return Renderer;
}));
