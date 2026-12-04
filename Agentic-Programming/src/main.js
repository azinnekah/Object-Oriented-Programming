(function () {
  const difficulties = {
    easy: { rows: 9, columns: 9, mineCount: 10 },
    medium: { rows: 16, columns: 16, mineCount: 40 },
    hard: { rows: 16, columns: 30, mineCount: 99 },
  };
  const difficultyElement = document.querySelector('#difficulty');
  const restartElement = document.querySelector('#restart');
  const timerElement = document.querySelector('#timer');
  let engine;
  let renderer;
  let elapsedSeconds = 0;
  let timerId = null;

  function stopTimer() {
    if (timerId !== null) window.clearInterval(timerId);
    timerId = null;
  }

  function startTimer() {
    if (timerId !== null) return;
    timerId = window.setInterval(() => {
      elapsedSeconds += 1;
      timerElement.textContent = elapsedSeconds;
    }, 1000);
  }

  function render() {
    renderer.render(engine);
    if (engine.getStatus() === 'WON' || engine.getStatus() === 'LOST') stopTimer();
  }

  function reveal(row, column) {
    const wasReady = engine.getStatus() === 'READY';
    engine.reveal(row, column);
    if (wasReady && engine.getStatus() === 'PLAYING') startTimer();
    render();
  }

  function toggleFlag(row, column) {
    engine.toggleFlag(row, column);
    render();
  }

  function restart() {
    stopTimer();
    elapsedSeconds = 0;
    timerElement.textContent = '0';
    engine = new GameEngine(difficulties[difficultyElement.value]);
    renderer = new Renderer({
      boardElement: document.querySelector('#board'),
      statusElement: document.querySelector('#status'),
      remainingElement: document.querySelector('#remaining-mines'),
      timerElement,
      onReveal: reveal,
      onToggleFlag: toggleFlag,
    });
    render();
  }

  difficultyElement.addEventListener('change', restart);
  restartElement.addEventListener('click', restart);
  restart();
}());
