// Select all cells and status area
const cells = document.querySelectorAll('.cell');
let currentPlayer = 'X';
const statusDisplay = document.getElementById('current-player');
const restartBtn = document.getElementById('restart-btn');

// Winning combinations (indexes of .cell)
const winningCombinations = [
  [0,1,2], [3,4,5], [6,7,8], // rows
  [0,3,6], [1,4,7], [2,5,8], // columns
  [0,4,8], [2,4,6]           // diagonals
];

// Function to check winner
function checkWinner() {
  for (let combo of winningCombinations) {
    const [a, b, c] = combo;
    if (
      cells[a].textContent !== '' &&
      cells[a].textContent === cells[b].textContent &&
      cells[a].textContent === cells[c].textContent
    ) {
      statusDisplay.firstChild.textContent = `🎉 Player ${cells[a].textContent} Wins! `;

      // Detect line type
      if (combo.toString() === "0,1,2" || combo.toString() === "3,4,5" || combo.toString() === "6,7,8") {
        cells[a].classList.add('winner','horizontal');
        cells[b].classList.add('winner','horizontal');
        cells[c].classList.add('winner','horizontal');
      }
      else if (combo.toString() === "0,3,6" || combo.toString() === "1,4,7" || combo.toString() === "2,5,8") {
        cells[a].classList.add('winner','vertical');
        cells[b].classList.add('winner','vertical');
        cells[c].classList.add('winner','vertical');
      }
      else if (combo.toString() === "0,4,8") {
        cells[a].classList.add('winner','diagonal-left');
        cells[b].classList.add('winner','diagonal-left');
        cells[c].classList.add('winner','diagonal-left');
      }
      else if (combo.toString() === "2,4,6") {
        cells[a].classList.add('winner','diagonal-right');
        cells[b].classList.add('winner','diagonal-right');
        cells[c].classList.add('winner','diagonal-right');
      }

      disableBoard();
      return true;
    }
  }

  // Draw check
  if ([...cells].every(cell => cell.textContent !== '')) {
    statusDisplay.firstChild.textContent = "🤝 It's a Draw! ";
    return true;
  }

  return false;
}

// Disable clicks after win/draw
function disableBoard() {
  cells.forEach(cell => {
    cell.style.pointerEvents = 'none';
    
    cell.style.cursor = 'not-allowed';
  });
}

// Reset board
function resetGame() {
  cells.forEach(cell => {
    cell.textContent = '';
    cell.classList.remove('winner','horizontal','vertical','diagonal-left','diagonal-right');
    cell.style.pointerEvents = 'auto';
    cell.style.cursor = 'pointer';
  });
  currentPlayer = 'X';
  statusDisplay.firstChild.textContent = `Current Player: ${currentPlayer} `;
}

// Main game logic
cells.forEach(cell => {
  cell.addEventListener('click', () => {
    if (cell.textContent === '') {
      cell.textContent = currentPlayer;
      cell.style.pointerEvents = 'none';

      if (!checkWinner()) {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        statusDisplay.firstChild.textContent = `Current Player: ${currentPlayer} `;
      }
    }
  });
});

// Restart button click
restartBtn.addEventListener('click', resetGame);
