#Minesweeper Web Game - Dev Document

1. Build a browser-based minesweeper mini-game using HTML, CSS, and modular JavaScript that demonstrates Object-Oriented Programming principles, like Single Responsibility Principle (SRP) and Interface Segregation Principle (ISP).

2. Inputs : 
 Left-click on (row, col): Reveal cell.
 Right-click on (row, col): Toggle flag on unrevealed cell.
 Difficulty selector: easy (9x9, 10 mines), medium (16x16, 40 mines), hard (16x30, 99 mines).
 Restart button: Reset board, timer, and game state.


3. Outputs: 
Visual 2d Grid displaying hidden cells, flags, adjacent mine counts (1-8), and mines.
HUD showing remaining minecount (totaMines - flagsPlaces), a timer showing elapsed time (seconds), and game status (Ready, Playing, Won, Lost).

4. HARD FAILURE THRESHOLDS - GAME END
The player's first revealed cell must never be a mine. 
Mines must be generated on hidden tiles after the first click, excluding the clicked cell.
Accessing neighbors on edge or corner cells must never throw an error.
Revealing an empty (`0`) region must use an iterative BFS/DFS queue/stack (not deep recursion).
The game must transition to `WON` the moment all non-mine cells are revealed.

5. OOP Architecture (SRP & ISP)

All source files live in `Agentic-Programming/src/`:
`Cell.js` (SRP): Holds state for a single tile (`hasMine', `isRevealed`, `isFlagged`, `adjacentMines`). 
No board or UI logic.
`Board.js` (SRP): Controls game status ('Ready', 'playing', 'won', 'lost')
MineGenerator.js: Plances N random mineson a grid while exluding the first-clicked tile
Renderer.js: Renders the board and HUD to the DOM. Contains zero game logic

Interface segratation (ISP)

Read only board view: 'renderer' only reads cell states via read-only methods ('getCellState(r,c)', 'getDimensions()')
'GameEngine' interacts with 'Board' through action methods ('reveal(r,c)', 'toggleFlag(r,c)')

Agent Pipline:

-**Developer Agent:** Implements one milestone at a time strictly following this document.
- **Evaluator Agent:** Reviews code against this document for SRP, ISP, and failure thresholds. Does not write feature code.
- **Tester Agent:** Writes and executes automated tests for game logic and edge cases.