export const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// UI / game constants
export const TIMER = {
  TURN_SECONDS: 10,
  TICK_MS: 1000,
};

export const MARKS = {
  X: "x",
  O: "o",
  DISPLAY_X: "X",
  DISPLAY_O: "O",
};

export const STRINGS = {
  APP_TITLE: "Tic Tac Toe",
  NEXT_PLAYER_LABEL: "Next Player:",
  WINNER_TEMPLATE: (winner: string) => `the winner is ${winner} 🎉🎉🥳`,
  RESET_BUTTON: "Reset Game",
  RESET_NOTICE: "Game was reset",
};

export const BOARD = {
  ROWS: 3,
  COLS: 3,
  CELL_COUNT: 9,
  CELL_SIZE_PX: 80,
};
