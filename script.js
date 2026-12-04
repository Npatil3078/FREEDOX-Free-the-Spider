"use strict";

/**
 * FREEDOX – Free the Spider
 * Educational Stack (DFS & Backtracking) Maze Visualizer
 */

// ==================== 1. REAL STACK IMPLEMENTATION ====================
class Stack {
  constructor() {
    this._items = [];
  }

  push(item) {
    this._items.push(item);
  }

  pop() {
    if (this.isEmpty()) return null;
    return this._items.pop();
  }

  peek() {
    if (this.isEmpty()) return null;
    return this._items[this._items.length - 1];
  }

  isEmpty() {
    return this._items.length === 0;
  }

  size() {
    return this._items.length;
  }

  toArray() {
    return [...this._items];
  }

  clear() {
    this._items = [];
  }
}

// ==================== 2. PREDEFINED MAZE DEFINITIONS ====================
/**
 * Coordinates use (x, y) where:
 *   x = 0 .. size - 1 (left to right)
 *   y = 0 .. size - 1 (bottom to top)
 * So A (0,0) is bottom-left and B (size-1, size-1) is top-right.
 */
const MAZE_DEFINITIONS = {
  classic: {
    name: "Classic Freedox (6×6)",
    size: 6,
    start: { x: 0, y: 0 },
    exit: { x: 5, y: 5 },
    passages: [
      [[0, 0], [0, 1]],
      [[0, 1], [0, 2]],
      [[0, 2], [1, 2]],
      [[1, 2], [1, 1]],
      [[1, 1], [2, 1]], // Dead end #1 (PDF homage!)
      [[1, 2], [1, 3]],
      [[1, 3], [0, 3]],
      [[0, 3], [0, 4]],
      [[0, 4], [0, 5]],
      [[0, 5], [1, 5]], // Dead end #2
      [[0, 4], [1, 4]],
      [[1, 4], [2, 4]],
      [[2, 4], [2, 5]],
      [[2, 5], [3, 5]],
      [[3, 5], [3, 4]],
      [[3, 4], [2, 4]], // Cycle edge to test visited check
      [[3, 4], [3, 3]],
      [[3, 3], [2, 3]],
      [[2, 3], [2, 2]],
      [[2, 2], [3, 2]],
      [[3, 2], [3, 1]],
      [[3, 1], [3, 0]],
      [[3, 0], [2, 0]],
      [[2, 0], [1, 0]], // Dead end #3
      [[3, 1], [4, 1]],
      [[4, 1], [4, 0]],
      [[4, 0], [5, 0]],
      [[5, 0], [5, 1]], // Dead end #4
      [[4, 1], [4, 2]],
      [[4, 2], [4, 3]],
      [[4, 3], [4, 4]],
      [[4, 4], [4, 5]], // Dead end #5
      [[4, 2], [5, 2]],
      [[5, 2], [5, 3]],
      [[5, 3], [5, 4]],
      [[5, 4], [5, 5]], // Exit B
    ],
  },

  spiral: {
    name: "Branching Web (6×6)",
    size: 6,
    start: { x: 0, y: 0 },
    exit: { x: 5, y: 5 },
    passages: [
      [[0, 0], [1, 0]],
      [[1, 0], [2, 0]],
      [[2, 0], [2, 1]],
      [[2, 1], [1, 1]],
      [[1, 1], [0, 1]],
      [[0, 1], [0, 2]],
      [[0, 2], [1, 2]], // Dead end
      [[2, 0], [3, 0]],
      [[3, 0], [4, 0]],
      [[4, 0], [5, 0]],
      [[5, 0], [5, 1]],
      [[5, 1], [4, 1]],
      [[4, 1], [3, 1]],
      [[3, 1], [3, 2]],
      [[3, 2], [2, 2]], // Dead end
      [[3, 2], [4, 2]],
      [[4, 2], [5, 2]],
      [[5, 2], [5, 3]], // Dead end
      [[4, 2], [4, 3]],
      [[4, 3], [3, 3]],
      [[3, 3], [2, 3]],
      [[2, 3], [1, 3]],
      [[1, 3], [0, 3]],
      [[0, 3], [0, 4]],
      [[0, 4], [0, 5]],
      [[0, 5], [1, 5]],
      [[1, 5], [1, 4]],
      [[1, 4], [2, 4]],
      [[2, 4], [2, 5]],
      [[2, 5], [3, 5]],
      [[3, 5], [3, 4]],
      [[3, 4], [2, 4]], // Cycle edge
      [[3, 4], [4, 4]],
      [[4, 4], [5, 4]], // Dead end
      [[4, 4], [4, 5]],
      [[4, 5], [5, 5]], // Exit B
    ],
  },

  cavern: {
    name: "Deep Cavern (7×7)",
    size: 7,
    start: { x: 0, y: 0 },
    exit: { x: 6, y: 6 },
    passages: [
      [[0, 0], [0, 1]],
      [[0, 1], [0, 2]],
      [[0, 2], [1, 2]],
      [[1, 2], [1, 1]],
      [[1, 1], [1, 0]],
      [[1, 0], [2, 0]], // Dead end
      [[1, 2], [2, 2]],
      [[2, 2], [2, 1]],
      [[2, 1], [3, 1]],
      [[3, 1], [3, 0]],
      [[3, 0], [4, 0]], // Dead end
      [[2, 2], [2, 3]],
      [[2, 3], [1, 3]],
      [[1, 3], [0, 3]],
      [[0, 3], [0, 4]],
      [[0, 4], [0, 5]],
      [[0, 5], [0, 6]],
      [[0, 6], [1, 6]],
      [[1, 6], [1, 5]],
      [[1, 5], [1, 4]], // Dead end
      [[1, 6], [2, 6]],
      [[2, 6], [2, 5]],
      [[2, 5], [2, 4]],
      [[2, 4], [3, 4]],
      [[3, 4], [3, 3]],
      [[3, 3], [3, 2]],
      [[3, 2], [4, 2]],
      [[4, 2], [4, 1]],
      [[4, 1], [5, 1]],
      [[5, 1], [5, 0]],
      [[5, 0], [6, 0]],
      [[6, 0], [6, 1]],
      [[6, 1], [6, 2]], // Dead end
      [[4, 2], [5, 2]],
      [[5, 2], [5, 3]],
      [[5, 3], [4, 3]],
      [[4, 3], [4, 4]],
      [[4, 4], [3, 4]], // Cycle edge
      [[4, 4], [4, 5]],
      [[4, 5], [3, 5]],
      [[3, 5], [3, 6]],
      [[3, 6], [4, 6]],
      [[4, 6], [5, 6]],
      [[5, 6], [5, 5]],
      [[5, 5], [5, 4]],
      [[5, 4], [6, 4]],
      [[6, 4], [6, 3]], // Dead end
      [[6, 4], [6, 5]],
      [[6, 5], [6, 6]], // Exit B
    ],
  },
};

/**
 * Builds an explicit cell grid with symmetric wall flags from a passage list.
 */
function buildMazeGrid(definition) {
  const { size, passages } = definition;
  const grid = Array.from({ length: size }, (_, x) =>
    Array.from({ length: size }, (_, y) => ({
      x,
      y,
      walls: { top: true, right: true, bottom: true, left: true },
    }))
  );

  for (const [[x1, y1], [x2, y2]] of passages) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    if (dx === 1 && dy === 0) {
      grid[x1][y1].walls.right = false;
      grid[x2][y2].walls.left = false;
    } else if (dx === -1 && dy === 0) {
      grid[x1][y1].walls.left = false;
      grid[x2][y2].walls.right = false;
    } else if (dx === 0 && dy === 1) {
      grid[x1][y1].walls.top = false;
      grid[x2][y2].walls.bottom = false;
    } else if (dx === 0 && dy === -1) {
      grid[x1][y1].walls.bottom = false;
      grid[x2][y2].walls.top = false;
    }
  }
  return grid;
}

// Neighbor check order: Down, Up, Right, Left
const DIRECTIONS = [
  { key: "bottom", dx: 0, dy: -1, label: "Down" },
  { key: "top", dx: 0, dy: 1, label: "Up" },
  { key: "right", dx: 1, dy: 0, label: "Right" },
  { key: "left", dx: -1, dy: 0, label: "Left" },
];

const SPEED_LEVELS = {
  1: { label: "0.5x", delayMs: 850 },
  2: { label: "0.75x", delayMs: 560 },
  3: { label: "1x", delayMs: 360 },
  4: { label: "2x", delayMs: 210 },
  5: { label: "4x", delayMs: 115 },
};

// ==================== 3. APPLICATION STATE ====================
const state = {
  mazeKey: "classic",
  mazeDef: MAZE_DEFINITIONS.classic,
  grid: buildMazeGrid(MAZE_DEFINITIONS.classic),
  stack: new Stack(),
  visited: new Set(),
  deadEndsSet: new Set(),
  spiderPos: { x: 0, y: 0 },
  started: false,
  running: false,
  paused: false,
  won: false,
  noPath: false,
  timerId: null,
  speedLevel: 3,
  moves: 0,
  pushCount: 0,
  popCount: 0,
  deadEndCount: 0,
  lastAction: "idle", // "idle" | "push" | "pop" | "win"
  lastCoord: null,
  statusText: "Spider is waiting at start cell A (0,0). Press START or STEP to push A onto the stack.",
};

// ==================== 4. DOM REFERENCES ====================
const dom = {
  homeScreen: document.getElementById("home-screen"),
  gameScreen: document.getElementById("game-screen"),
  playGameBtn: document.getElementById("play-game-btn"),
  backHomeBtn: document.getElementById("back-home-btn"),
  homeHowtoBtn: document.getElementById("home-howto-btn"),
  gameHowtoBtn: document.getElementById("game-howto-btn"),
  howtoModal: document.getElementById("howto-modal"),
  closeHowtoBtn: document.getElementById("close-howto-btn"),
  howtoPlayBtn: document.getElementById("howto-play-btn"),
  winModal: document.getElementById("win-modal"),
  closeWinBtn: document.getElementById("close-win-btn"),
  playAgainBtn: document.getElementById("play-again-btn"),
  viewMazeBtn: document.getElementById("view-maze-btn"),

  mazeSelect: document.getElementById("maze-select"),
  mazeGrid: document.getElementById("maze-grid"),
  yAxisLabels: document.getElementById("y-axis-labels"),
  xAxisLabels: document.getElementById("x-axis-labels"),
  pathSvg: document.getElementById("path-svg"),
  spiderActor: document.getElementById("spider-actor"),

  startBtn: document.getElementById("start-btn"),
  pauseBtn: document.getElementById("pause-btn"),
  stepBtn: document.getElementById("step-btn"),
  resetBtn: document.getElementById("reset-btn"),
  speedSlider: document.getElementById("speed-slider"),
  speedLabel: document.getElementById("speed-label"),

  stackList: document.getElementById("stack-list"),
  stackOpBanner: document.getElementById("stack-op-banner"),
  pushIndicator: document.getElementById("push-indicator"),
  popIndicator: document.getElementById("pop-indicator"),

  statMoves: document.getElementById("stat-moves"),
  statPushes: document.getElementById("stat-pushes"),
  statPops: document.getElementById("stat-pops"),
  statDeadEnds: document.getElementById("stat-deadends"),
  gameStatusText: document.getElementById("game-status-text"),

  winMoves: document.getElementById("win-moves"),
  winPushes: document.getElementById("win-pushes"),
  winPops: document.getElementById("win-pops"),
  winDeadEnds: document.getElementById("win-deadends"),
  winPathLen: document.getElementById("win-path-len"),
  winPathList: document.getElementById("win-path-list"),
};

let cellElements = new Map();
let indicatorTimeout = null;
let spiderMoveTimeout = null;

function coordKey(x, y) {
  return `${x},${y}`;
}

function formatCoord(x, y) {
  const { start, exit } = state.mazeDef;
  if (x === start.x && y === start.y) return `A (${x},${y})`;
  if (x === exit.x && y === exit.y) return `B (${x},${y})`;
  return `(${x},${y})`;
}

// ==================== 5. MAZE RENDERING ====================
function createMazeDOM() {
  const { size, start, exit } = state.mazeDef;

  // Preserve pathSvg and spiderActor while clearing cells
  dom.mazeGrid.innerHTML = "";
  dom.mazeGrid.appendChild(dom.pathSvg);
  dom.mazeGrid.appendChild(dom.spiderActor);
  cellElements.clear();

  dom.mazeGrid.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
  dom.mazeGrid.style.gridTemplateRows = `repeat(${size}, 1fr)`;

  // Configure spider size to exactly 1 cell
  dom.spiderActor.style.width = `${100 / size}%`;
  dom.spiderActor.style.height = `${100 / size}%`;

  // Configure SVG coordinate system (100 units per cell)
  dom.pathSvg.setAttribute("viewBox", `0 0 ${size * 100} ${size * 100}`);

  // Build axis labels
  dom.yAxisLabels.innerHTML = "";
  dom.yAxisLabels.style.gridTemplateRows = `repeat(${size}, 1fr)`;
  for (let y = size - 1; y >= 0; y--) {
    const lbl = document.createElement("span");
    lbl.textContent = y;
    dom.yAxisLabels.appendChild(lbl);
  }

  dom.xAxisLabels.innerHTML = "";
  dom.xAxisLabels.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
  for (let x = 0; x < size; x++) {
    const lbl = document.createElement("span");
    lbl.textContent = x;
    dom.xAxisLabels.appendChild(lbl);
  }

  // Render cells from top row (y = size - 1) down to bottom row (y = 0)
  for (let y = size - 1; y >= 0; y--) {
    for (let x = 0; x < size; x++) {
      const cell = state.grid[x][y];
      const cellEl = document.createElement("div");
      cellEl.className = "maze-cell";
      cellEl.dataset.x = x;
      cellEl.dataset.y = y;
      cellEl.title = `Cell (${x},${y})`;

      if (cell.walls.top) cellEl.classList.add("wall-top");
      if (cell.walls.right) cellEl.classList.add("wall-right");
      if (cell.walls.bottom) cellEl.classList.add("wall-bottom");
      if (cell.walls.left) cellEl.classList.add("wall-left");

      const coordTag = document.createElement("span");
      coordTag.className = "cell-coord";
      coordTag.textContent = `${x},${y}`;
      cellEl.appendChild(coordTag);

      if (x === start.x && y === start.y) {
        const badge = document.createElement("span");
        badge.className = "cell-marker marker-a";
        badge.textContent = "A";
        cellEl.appendChild(badge);
      } else if (x === exit.x && y === exit.y) {
        const badge = document.createElement("span");
        badge.className = "cell-marker marker-b";
        badge.textContent = "B";
        cellEl.appendChild(badge);

        const star = document.createElement("span");
        star.className = "exit-star";
        star.textContent = "★";
        cellEl.appendChild(star);
      }

      dom.mazeGrid.appendChild(cellEl);
      cellElements.set(coordKey(x, y), cellEl);
    }
  }
}

function updateSpiderPosition(isBacktrack = false) {
  const { size } = state.mazeDef;
  const { x, y } = state.spiderPos;
  const rowFromTop = size - 1 - y;

  dom.spiderActor.style.transform = `translate(${x * 100}%, ${rowFromTop * 100}%)`;

  dom.spiderActor.classList.remove("celebrating", "backtracking");
  if (state.won) {
    dom.spiderActor.classList.add("celebrating");
    return;
  }

  if (state.started) {
    dom.spiderActor.classList.add("moving");
    if (isBacktrack) {
      dom.spiderActor.classList.add("backtracking");
    }
    clearTimeout(spiderMoveTimeout);
    spiderMoveTimeout = setTimeout(() => {
      dom.spiderActor.classList.remove("moving", "backtracking");
    }, SPEED_LEVELS[state.speedLevel].delayMs * 0.85);
  } else {
    dom.spiderActor.classList.remove("moving", "backtracking");
  }
}

function updateMazeHighlights() {
  const { size } = state.mazeDef;
  const stackItems = state.stack.toArray();
  const stackSet = new Set(stackItems.map((c) => coordKey(c.x, c.y)));
  const topCell = state.stack.peek();
  const topKey = topCell ? coordKey(topCell.x, topCell.y) : null;

  for (const [key, cellEl] of cellElements.entries()) {
    cellEl.classList.remove("in-stack", "current-top", "dead-end", "win-cell");

    // Remove previous dead-end badge if resetting
    const oldBadge = cellEl.querySelector(".dead-end-badge");
    if (oldBadge && !state.deadEndsSet.has(key)) {
      oldBadge.remove();
    }

    if (state.deadEndsSet.has(key)) {
      cellEl.classList.add("dead-end");
      if (!oldBadge) {
        const badge = document.createElement("div");
        badge.className = "dead-end-badge";
        badge.innerHTML = `<span class="x-mark">✕</span><span class="popped-tag">POPPED</span>`;
        cellEl.appendChild(badge);
      }
    } else if (stackSet.has(key)) {
      cellEl.classList.add(state.won ? "win-cell" : "in-stack");
      if (!state.won && key === topKey) {
        cellEl.classList.add("current-top");
      }
    }
  }

  // Update SVG path line connecting cells currently in the stack
  dom.pathSvg.innerHTML = "";
  if (stackItems.length >= 2) {
    const points = stackItems
      .map((cell) => {
        const cx = cell.x * 100 + 50;
        const cy = (size - 1 - cell.y) * 100 + 50;
        return `${cx},${cy}`;
      })
      .join(" ");

    const polyline = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
    polyline.setAttribute("points", points);
    polyline.setAttribute("class", state.won ? "path-polyline won" : "path-polyline");
    dom.pathSvg.appendChild(polyline);
  }
}

// ==================== 6. STACK PANEL & STATS RENDERING ====================
function renderStackPanel(poppedCoord = null) {
  const items = state.stack.toArray();
  dom.stackList.innerHTML = "";

  if (items.length === 0 && !poppedCoord) {
    const hint = document.createElement("div");
    hint.className = "stack-empty-hint";
    hint.innerHTML = `Stack is empty.<br />Click <strong>START</strong> or <strong>STEP</strong>!`;
    dom.stackList.appendChild(hint);
  } else {
    items.forEach((cell, idx) => {
      const isBase = idx === 0;
      const isTop = idx === items.length - 1;

      const row = document.createElement("div");
      row.className = "stack-row";
      if (isBase) row.classList.add("is-base");
      if (isTop) row.classList.add("is-top");
      if (isTop && state.lastAction === "push") {
        row.classList.add("just-pushed");
      }

      const block = document.createElement("div");
      block.className = "stack-item";
      block.textContent = formatCoord(cell.x, cell.y);

      const indicator = document.createElement("div");
      if (isTop) {
        indicator.className = "top-badge";
        indicator.textContent = "◀ TOP";
      } else {
        indicator.className = "top-spacer";
      }

      row.appendChild(block);
      row.appendChild(indicator);
      dom.stackList.appendChild(row);
    });

    // Visual-only ghost row for smooth pop animation
    if (poppedCoord) {
      const ghostRow = document.createElement("div");
      ghostRow.className = "stack-row popping-out";
      const ghostBlock = document.createElement("div");
      ghostBlock.className = "stack-item";
      ghostBlock.style.background = "#fecaca";
      ghostBlock.style.borderColor = "#dc2626";
      ghostBlock.textContent = formatCoord(poppedCoord.x, poppedCoord.y);
      const spacer = document.createElement("div");
      spacer.className = "top-spacer";
      ghostRow.appendChild(ghostBlock);
      ghostRow.appendChild(spacer);
      dom.stackList.appendChild(ghostRow);

      ghostRow.addEventListener(
        "animationend",
        () => {
          ghostRow.remove();
        },
        { once: true }
      );
    }
  }

  // Update operation banner & live PUSH/POP pills
  dom.stackOpBanner.className = "stack-op-banner";
  if (state.lastAction === "push" && state.lastCoord) {
    dom.stackOpBanner.classList.add("push");
    dom.stackOpBanner.textContent = `PUSH ${formatCoord(state.lastCoord.x, state.lastCoord.y)}`;
    flashOpIndicator("push");
  } else if (state.lastAction === "pop" && state.lastCoord) {
    dom.stackOpBanner.classList.add("pop");
    dom.stackOpBanner.textContent = `POP ${formatCoord(state.lastCoord.x, state.lastCoord.y)}: dead end`;
    flashOpIndicator("pop");
  } else if (state.lastAction === "win") {
    dom.stackOpBanner.classList.add("win");
    dom.stackOpBanner.textContent = `EXIT REACHED! Path length: ${items.length}`;
  } else {
    dom.stackOpBanner.classList.add("idle");
    dom.stackOpBanner.textContent = `Ready at ${formatCoord(state.mazeDef.start.x, state.mazeDef.start.y)}`;
  }

  // Auto-scroll stack container to keep TOP visible
  const wrap = dom.stackList.parentElement;
  if (wrap) {
    wrap.scrollTop = 0;
  }
}

function flashOpIndicator(type) {
  dom.pushIndicator.classList.remove("active");
  dom.popIndicator.classList.remove("active");
  if (type === "push") {
    dom.pushIndicator.classList.add("active");
  } else if (type === "pop") {
    dom.popIndicator.classList.add("active");
  }
  clearTimeout(indicatorTimeout);
  indicatorTimeout = setTimeout(() => {
    dom.pushIndicator.classList.remove("active");
    dom.popIndicator.classList.remove("active");
  }, Math.max(220, SPEED_LEVELS[state.speedLevel].delayMs * 0.8));
}

function updateStatsAndControls() {
  dom.statMoves.textContent = state.moves;
  dom.statPushes.textContent = state.pushCount;
  dom.statPops.textContent = state.popCount;
  dom.statDeadEnds.textContent = state.deadEndCount;
  dom.gameStatusText.textContent = state.statusText;

  if (state.won || state.noPath) {
    dom.startBtn.disabled = true;
    dom.pauseBtn.disabled = true;
    dom.stepBtn.disabled = true;
    dom.pauseBtn.textContent = "⏸ PAUSE";
  } else if (state.running) {
    dom.startBtn.disabled = true;
    dom.pauseBtn.disabled = false;
    dom.pauseBtn.textContent = "⏸ PAUSE";
    dom.stepBtn.disabled = false;
  } else if (state.paused) {
    dom.startBtn.disabled = true;
    dom.pauseBtn.disabled = false;
    dom.pauseBtn.textContent = "▶ RESUME";
    dom.stepBtn.disabled = false;
  } else {
    dom.startBtn.disabled = false;
    dom.pauseBtn.disabled = true;
    dom.pauseBtn.textContent = "⏸ PAUSE";
    dom.stepBtn.disabled = false;
  }
}

// ==================== 7. CORE STACK DFS & BACKTRACKING ALGORITHM ====================
function getUnvisitedValidNeighbor(cell) {
  const { size } = state.mazeDef;
  const cellWalls = state.grid[cell.x][cell.y].walls;

  for (const dir of DIRECTIONS) {
    if (cellWalls[dir.key]) continue; // Wall blocks this direction

    const nx = cell.x + dir.dx;
    const ny = cell.y + dir.dy;
    if (nx < 0 || nx >= size || ny < 0 || ny >= size) continue; // Outside maze
    if (state.visited.has(coordKey(nx, ny))) continue; // Already visited

    return { x: nx, y: ny, dirLabel: dir.label };
  }
  return null;
}

/**
 * Executes exactly ONE algorithmic step of Stack-based DFS & Backtracking.
 */
function performDFSStep() {
  if (state.won || state.noPath) return;

  const { start, exit } = state.mazeDef;

  // Step 1: Initialize by pushing start cell A onto the stack
  if (!state.started) {
    state.started = true;
    const startCell = { x: start.x, y: start.y };
    state.spiderPos = { ...startCell };
    state.visited.add(coordKey(startCell.x, startCell.y));
    state.stack.push(startCell);
    state.pushCount += 1;
    state.lastAction = "push";
    state.lastCoord = startCell;
    state.statusText = `Pushed start cell ${formatCoord(startCell.x, startCell.y)} onto the stack.`;

    updateSpiderPosition(false);
    updateMazeHighlights();
    renderStackPanel(null);
    updateStatsAndControls();
    return;
  }

  // Step 2: Examine the cell at the TOP of the stack
  const current = state.stack.peek();
  if (!current) {
    state.noPath = true;
    stopTimer();
    state.statusText = "Stack is empty — no valid path to exit B exists.";
    updateStatsAndControls();
    return;
  }

  // Check if already at exit B
  if (current.x === exit.x && current.y === exit.y) {
    handleWin();
    return;
  }

  // Step 3: Look for an adjacent unvisited valid neighbor (no wall)
  const nextCell = getUnvisitedValidNeighbor(current);

  if (nextCell) {
    // Step 4: Move spider forward, mark visited, PUSH onto stack
    const pushedCell = { x: nextCell.x, y: nextCell.y };
    state.spiderPos = { ...pushedCell };
    state.visited.add(coordKey(pushedCell.x, pushedCell.y));
    state.stack.push(pushedCell);
    state.moves += 1;
    state.pushCount += 1;
    state.lastAction = "push";
    state.lastCoord = pushedCell;

    if (pushedCell.x === exit.x && pushedCell.y === exit.y) {
      state.statusText = `Moved ${nextCell.dirLabel} to ${formatCoord(pushedCell.x, pushedCell.y)} and PUSHed onto stack. Exit B reached!`;
      updateSpiderPosition(false);
      handleWin();
      return;
    }

    state.statusText = `Moved ${nextCell.dirLabel} to ${formatCoord(pushedCell.x, pushedCell.y)}, marked visited, and PUSHed onto stack.`;
    updateSpiderPosition(false);
    updateMazeHighlights();
    renderStackPanel(null);
    updateStatsAndControls();
  } else {
    // Step 5: Dead end! Mark red, POP from stack, backtrack to previous cell
    const popped = state.stack.pop();
    state.popCount += 1;
    state.deadEndCount += 1;
    state.deadEndsSet.add(coordKey(popped.x, popped.y));
    state.lastAction = "pop";
    state.lastCoord = popped;

    const prev = state.stack.peek();
    if (prev) {
      state.spiderPos = { x: prev.x, y: prev.y };
      state.moves += 1;
      state.statusText = `Dead end at ${formatCoord(popped.x, popped.y)}! Marked red, POPped from stack, and backtracked to ${formatCoord(prev.x, prev.y)}.`;
    } else {
      state.noPath = true;
      stopTimer();
      state.statusText = `Popped ${formatCoord(popped.x, popped.y)}. Stack is empty — no exit found.`;
    }

    updateSpiderPosition(true);
    updateMazeHighlights();
    renderStackPanel(popped);
    updateStatsAndControls();
  }
}

function handleWin() {
  state.won = true;
  state.running = false;
  state.paused = false;
  state.lastAction = "win";
  stopTimer();

  const path = state.stack.toArray();
  state.statusText = `HOORAY! Spider escaped to ${formatCoord(state.mazeDef.exit.x, state.mazeDef.exit.y)}! Final stack path has ${path.length} cells.`;

  updateSpiderPosition(false);
  updateMazeHighlights();
  renderStackPanel(null);
  updateStatsAndControls();

  // Delay modal slightly so user sees the spider land on B & green path light up
  setTimeout(() => {
    if (state.won) {
      openWinModal();
    }
  }, 420);
}

// ==================== 8. GAME CONTROLS & TIMING ====================
function stopTimer() {
  if (state.timerId !== null) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function startAutoPlay() {
  if (state.won || state.noPath) return;
  stopTimer();
  state.running = true;
  state.paused = false;
  updateStatsAndControls();

  // Execute first step immediately if not yet started
  if (!state.started) {
    performDFSStep();
  }

  if (!state.won && !state.noPath) {
    const delay = SPEED_LEVELS[state.speedLevel].delayMs;
    state.timerId = setInterval(() => {
      if (!state.running || state.won || state.noPath) {
        stopTimer();
        return;
      }
      performDFSStep();
    }, delay);
  }
}

function togglePauseResume() {
  if (state.won || state.noPath) return;

  if (state.running) {
    state.running = false;
    state.paused = true;
    stopTimer();
    state.statusText = "Paused. Click RESUME to continue or STEP to advance one operation.";
    updateStatsAndControls();
  } else if (state.paused) {
    startAutoPlay();
  }
}

function handleStepClick() {
  if (state.won || state.noPath) return;
  if (state.running) {
    state.running = false;
    state.paused = true;
    stopTimer();
  }
  performDFSStep();
}

function resetGame(mazeKey = state.mazeKey) {
  stopTimer();
  closeModal(dom.winModal);

  state.mazeKey = mazeKey;
  state.mazeDef = MAZE_DEFINITIONS[mazeKey];
  state.grid = buildMazeGrid(state.mazeDef);
  state.stack.clear();
  state.visited.clear();
  state.deadEndsSet.clear();

  state.spiderPos = { ...state.mazeDef.start };
  state.started = false;
  state.running = false;
  state.paused = false;
  state.won = false;
  state.noPath = false;

  state.moves = 0;
  state.pushCount = 0;
  state.popCount = 0;
  state.deadEndCount = 0;
  state.lastAction = "idle";
  state.lastCoord = null;
  state.statusText = `Spider is waiting at start cell ${formatCoord(state.mazeDef.start.x, state.mazeDef.start.y)}. Press START or STEP to push A onto the stack.`;

  dom.pushIndicator.classList.remove("active");
  dom.popIndicator.classList.remove("active");

  createMazeDOM();
  updateSpiderPosition(false);
  updateMazeHighlights();
  renderStackPanel(null);
  updateStatsAndControls();
}

function updateSpeed(level) {
  state.speedLevel = Number(level);
  const cfg = SPEED_LEVELS[state.speedLevel];
  dom.speedLabel.textContent = cfg.label;
  document.documentElement.style.setProperty(
    "--move-duration",
    `${Math.max(85, Math.round(cfg.delayMs * 0.78))}ms`
  );

  // If currently auto-running, restart interval at new speed
  if (state.running) {
    stopTimer();
    state.timerId = setInterval(() => {
      if (!state.running || state.won || state.noPath) {
        stopTimer();
        return;
      }
      performDFSStep();
    }, cfg.delayMs);
  }
}

// ==================== 9. NAVIGATION & MODALS ====================
function showScreen(screenName) {
  if (screenName === "game") {
    dom.homeScreen.classList.remove("active");
    dom.gameScreen.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    if (state.running) {
      state.running = false;
      state.paused = true;
      stopTimer();
      updateStatsAndControls();
    }
    dom.gameScreen.classList.remove("active");
    dom.homeScreen.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function openModal(modalEl) {
  modalEl.hidden = false;
}

function closeModal(modalEl) {
  modalEl.hidden = true;
}

function openWinModal() {
  const path = state.stack.toArray();
  dom.winMoves.textContent = state.moves;
  dom.winPushes.textContent = state.pushCount;
  dom.winPops.textContent = state.popCount;
  dom.winDeadEnds.textContent = state.deadEndCount;
  dom.winPathLen.textContent = path.length;

  dom.winPathList.innerHTML = "";
  path.forEach((cell, idx) => {
    const chip = document.createElement("span");
    chip.className = "path-chip";
    chip.textContent = idx < path.length - 1 ? `${formatCoord(cell.x, cell.y)} →` : formatCoord(cell.x, cell.y);
    dom.winPathList.appendChild(chip);
  });

  openModal(dom.winModal);
}

// ==================== 10. EVENT LISTENERS ====================
dom.playGameBtn.addEventListener("click", () => {
  showScreen("game");
});

dom.backHomeBtn.addEventListener("click", () => {
  showScreen("home");
});

dom.homeHowtoBtn.addEventListener("click", () => openModal(dom.howtoModal));
dom.gameHowtoBtn.addEventListener("click", () => openModal(dom.howtoModal));
dom.closeHowtoBtn.addEventListener("click", () => closeModal(dom.howtoModal));
dom.howtoPlayBtn.addEventListener("click", () => {
  closeModal(dom.howtoModal);
  showScreen("game");
});

dom.closeWinBtn.addEventListener("click", () => closeModal(dom.winModal));
dom.viewMazeBtn.addEventListener("click", () => closeModal(dom.winModal));
dom.playAgainBtn.addEventListener("click", () => {
  resetGame(state.mazeKey);
});

dom.howtoModal.addEventListener("click", (e) => {
  if (e.target === dom.howtoModal) closeModal(dom.howtoModal);
});
dom.winModal.addEventListener("click", (e) => {
  if (e.target === dom.winModal) closeModal(dom.winModal);
});

dom.mazeSelect.addEventListener("change", (e) => {
  resetGame(e.target.value);
});

dom.startBtn.addEventListener("click", startAutoPlay);
dom.pauseBtn.addEventListener("click", togglePauseResume);
dom.stepBtn.addEventListener("click", handleStepClick);
dom.resetBtn.addEventListener("click", () => resetGame(state.mazeKey));

dom.speedSlider.addEventListener("input", (e) => {
  updateSpeed(e.target.value);
});

// ==================== 11. INITIALIZE ====================
updateSpeed(dom.speedSlider.value);
resetGame("classic");
