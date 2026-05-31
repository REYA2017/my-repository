let currentGame = null;

function showGame(game) {
  document.getElementById("menu").classList.add("hidden");
  document.getElementById(game).classList.remove("hidden");
  currentGame = game;
}

function backMenu() {
  document.getElementById("menu").classList.remove("hidden");
  document.getElementById("tic").classList.add("hidden");
  document.getElementById("pong").classList.add("hidden");
}

function toggleTheme() {
  document.body.classList.toggle("light");
}

/* TIC TAC TOE */

let board = ["", "", "", "", "", "", "", "", ""];
let turn = "X";
let ticMode = "pvp";
let gameOver = false;

function setTicMode(mode) {
  ticMode = mode;
  resetTic();
  document.getElementById("ticStatus").textContent =
    mode === "ai" ? "Player vs AI" : "Player vs Player";
}

function drawBoard() {
  const boardDiv = document.getElementById("board");
  boardDiv.innerHTML = "";

  board.forEach((value, index) => {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.textContent = value;
    cell.onclick = () => playMove(index);
    boardDiv.appendChild(cell);
  });
}

function playMove(index) {
  if (board[index] !== "" || gameOver) return;

  board[index] = turn;
  checkTicWinner();

  if (!gameOver) {
    turn = turn === "X" ? "O" : "X";

    if (ticMode === "ai" && turn === "O") {
      setTimeout(aiMove, 400);
    }
  }

  drawBoard();
}

function aiMove() {
  let emptyCells = board
    .map((cell, index) => cell === "" ? index : null)
    .filter(index => index !== null);

  if (emptyCells.length === 0) return;

  let randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  board[randomIndex] = "O";

  checkTicWinner();

  if (!gameOver) turn = "X";

  drawBoard();
}

function checkTicWinner() {
  const wins = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
  ];

  for (let combo of wins) {
    let [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      document.getElementById("ticStatus").textContent = board[a] + " wins!";
      gameOver = true;
      return;
    }
  }

  if (!board.includes("")) {
    document.getElementById("ticStatus").textContent = "Draw!";
    gameOver = true;
  }
}

function resetTic() {
  board = ["", "", "", "", "", "", "", "", ""];
  turn = "X";
  gameOver = false;
  document.getElementById("ticStatus").textContent =
    ticMode === "ai" ? "Player vs AI" : "Player vs Player";
  drawBoard();
}

drawBoard();

/* PONG */

const canvas = document.getElementById("pongCanvas");
const ctx = canvas.getContext("2d");

let pongMode = "pvp";
let pongInterval;

let leftPaddle, rightPaddle, ball;
let keys = {};

function setPongMode(mode) {
  pongMode = mode;
  document.getElementById("pongStatus").textContent =
    mode === "ai" ? "Player vs AI" : "Player vs Player";
}

function resetPongObjects() {
  leftPaddle = { x: 20, y: 150, w: 12, h: 90, speed: 7 };
  rightPaddle = { x: 668, y: 150, w: 12, h: 90, speed: 7 };
  ball = { x: 350, y: 200, size: 14, dx: 5, dy: 4 };
}

function startPong() {
  clearInterval(pongInterval);
  resetPongObjects();
  pongInterval = setInterval(updatePong, 1000 / 60);
}

document.addEventListener("keydown", e => keys[e.key] = true);
document.addEventListener("keyup", e => keys[e.key] = false);

function updatePong() {
  movePaddles();
  moveBall();
  drawPong();
}

function movePaddles() {
  if (keys["w"] && leftPaddle.y > 0) leftPaddle.y -= leftPaddle.speed;
  if (keys["s"] && leftPaddle.y + leftPaddle.h < canvas.height) leftPaddle.y += leftPaddle.speed;

  if (pongMode === "pvp") {
    if (keys["ArrowUp"] && rightPaddle.y > 0) rightPaddle.y -= rightPaddle.speed;
    if (keys["ArrowDown"] && rightPaddle.y + rightPaddle.h < canvas.height) rightPaddle.y += rightPaddle.speed;
  } else {
    if (ball.y > rightPaddle.y + rightPaddle.h / 2) rightPaddle.y += 5;
    if (ball.y < rightPaddle.y + rightPaddle.h / 2) rightPaddle.y -= 5;
  }
}

function moveBall() {
  ball.x += ball.dx;
  ball.y += ball.dy;

  if (ball.y <= 0 || ball.y + ball.size >= canvas.height) {
    ball.dy *= -1;
  }

  if (
    ball.x <= leftPaddle.x + leftPaddle.w &&
    ball.y + ball.size >= leftPaddle.y &&
    ball.y <= leftPaddle.y + leftPaddle.h
  ) {
    ball.dx *= -1;
  }

  if (
    ball.x + ball.size >= rightPaddle.x &&
    ball.y + ball.size >= rightPaddle.y &&
    ball.y <= rightPaddle.y + rightPaddle.h
  ) {
    ball.dx *= -1;
  }

  if (ball.x < 0 || ball.x > canvas.width) {
    resetPongObjects();
  }
}

function drawPong() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "white";

  ctx.fillRect(leftPaddle.x, leftPaddle.y, leftPaddle.w, leftPaddle.h);
  ctx.fillRect(rightPaddle.x, rightPaddle.y, rightPaddle.w, rightPaddle.h);

  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.size, 0, Math.PI * 2);
  ctx.fill();
}

resetPongObjects();
drawPong();