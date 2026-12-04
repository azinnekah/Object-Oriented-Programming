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


//DevDoc Additions - V2 

## 5. Design Refinements (v2 — From Evaluator Review)
- **Information Hiding (ISP):** `getCellState(r, c)` must mask `hasMine` (return `false` or `null`) for unrevealed cells while the game is `READY` or `PLAYING`. Mine locations are only exposed once the game ends (`WON` or `LOST`).
- **Loss Reveal Rule:** When a mine is triggered (`LOST`), all mines on the board—including flagged mines—must be revealed so the player can see the full board.

## 6. UI & Renderer Specifications (Milestone 2)
- `index.html`: Contains difficulty selector (`easy`, `medium`, `hard`), HUD (remaining mines, timer, status), restart button, and board container.
- `style.css`: Clean responsive grid layout with distinct colors for numbers 1–8, hidden tiles, revealed tiles, flags, and mines.
- `Renderer.js`: Reads board state strictly through read-only methods (`getDimensions()`, `getCellState(r, c)`). Binds left-click (`reveal`) and right-click (`toggleFlag`, preventing default context menu) to callbacks provided by `main.js`.
- `main.js`: Wires `GameEngine`, `Renderer`, and the elapsed timer together.

## 7. UML Class Diagram
```mermaid
classDiagram
    class GameEngine {
        +reveal(r, c)
        +toggleFlag(r, c)
        +restart(difficulty)
        +getStatus()
        +getRemainingMines()
        +getDimensions()
        +getCellState(r, c)
    }
    class Board {
        -grid: Cell[][]
        +reveal(r, c)
        +toggleFlag(r, c)
        +revealAllMines()
        +getCellState(r, c)
        +getDimensions()
    }
    class MineGenerator {
        +placeMines(rows, cols, mineCount, safeR, safeC)
    }
    class Cell {
        +hasMine: boolean
        +isRevealed: boolean
        +isFlagged: boolean
        +adjacentMines: number
    }
    class Renderer {
        +render(readOnlyEngine)
    }
    GameEngine --> Board
    Board --> MineGenerator
    Board *-- Cell
    Renderer ..> GameEngine : reads via read-only methods