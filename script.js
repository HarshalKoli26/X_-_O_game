const board = document.getElementById('board');
const statusText = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');
const cells = document.querySelectorAll('.cell');
const canvas = document.getElementById('win-line');
const ctx = canvas.getContext('2d');

let currentPlayer = 'X';
let gameActive = true;
let gameState = ["", "", "", "", "", "", "", "", ""];

const winningConditions = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

function handleCellClick(e) {
  const index = e.target.dataset.index;
  if (gameState[index] !== "" || !gameActive) return;

  gameState[index] = currentPlayer;
  e.target.textContent = currentPlayer;
  e.target.classList.add('taken');

  if (checkWinner()) {
    statusText.textContent = `Player ${currentPlayer} wins!`;
    gameActive = false;
    return;
  }

  if (!gameState.includes("")) {
    statusText.textContent = "It's a tie!";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function checkWinner() {
  for (let condition of winningConditions) {
    const [a, b, c] = condition;
    if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
      drawWinningLine(condition);
      highlightCells(condition);
      return true;
    }
  }
  return false;
}

function highlightCells(condition) {
  condition.forEach(index => {
    cells[index].classList.add('win');
  });
}

function drawWinningLine(condition) {
  const positions = [
    {x:50,y:50},{x:155,y:50},{x:260,y:50},
    {x:50,y:155},{x:155,y:155},{x:260,y:155},
    {x:50,y:260},{x:155,y:260},{x:260,y:260},
  ];
  const start = positions[condition[0]];
  const end = positions[condition[2]];
  let progress = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const grad = ctx.createLinearGradient(start.x, start.y, end.x, end.y);
    grad.addColorStop(0, "#ff4d4d");
    grad.addColorStop(1, "#ffcc00");
    ctx.strokeStyle = grad;
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(
      start.x + (end.x - start.x) * progress,
      start.y + (end.y - start.y) * progress
    );
    ctx.stroke();
    progress += 0.04;
    if (progress <= 1) {
      requestAnimationFrame(animate);
    }
  }
  animate();
}

function resetGame() {
  currentPlayer = 'X';
  gameActive = true;
  gameState = ["", "", "", "", "", "", "", "", ""];
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  statusText.textContent = `Player X's turn`;
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove('taken', 'win');
  });
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
resetBtn.addEventListener('click', resetGame);
