const board = document.querySelector("#board");
const message = document.querySelector("#status");
const levelText = document.querySelector("#level");
const applyButton = document.querySelector("#apply");
const scoreText = document.querySelector("#score");
const timeText = document.querySelector("#time");
const results = document.querySelector("#results");
const resultText = document.querySelector("#result-text");

let size = 3;
let answerIndex = -1;
let level = 1;
let minGap = 12;
let score = 0;
let waitingForNext = false;

const roundSeconds = 30;
let deadline = 0;
let timerId = null;
let isPlaying = false;

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function renderBoard() {
  waitingForNext = false;
  board.replaceChildren();
  board.style.gridTemplateColumns = "repeat(" + size + ", 1fr)";

  answerIndex = randomInt(0, size * size - 1);
  const hue = randomInt(0, 359);
  const lightness = randomInt(42, 58);
  const gap = minGap + randomInt(0, 4);
  const direction = randomInt(0, 1) === 0 ? -1 : 1;
  const oddLightness = lightness + gap * direction;

  for (let index = 0; index < size * size; index++) {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "tile";
    tile.setAttribute("aria-label", "色塊 " + (index + 1));

    const tileLightness = index === answerIndex ? oddLightness : lightness;
    tile.style.backgroundColor = "hsl(" + hue + " 58% " + tileLightness + "%)";

    tile.addEventListener("click", function () {
      checkAnswer(index);
    });

    board.append(tile);
  }
}

function checkAnswer(index) {
  if (!isPlaying) return;
  if (Date.now() >= deadline) {
    updateTimer();
    return;
  }

  if (waitingForNext) {
    renderBoard();
    message.textContent = "新題目已準備好。";
    return;
  }

  if (index === answerIndex) {
    score++;
    scoreText.textContent = score;
    level++;
    applyDifficulty();
    renderBoard();
    message.textContent = "答對！進入下一關。";
    return;
  }

  waitingForNext = true;
  board.children[answerIndex].classList.add("answer");
  message.textContent = "答錯了。白框是答案，再點棋盤換題。";
}

function endGame(reason) {
  isPlaying = false;
  clearInterval(timerId);
  timerId = null;
  resultText.textContent = reason + "，共通過 " + score + " 關。";
  results.showModal();
}

function updateTimer() {
  const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  timeText.textContent = seconds;
  if (seconds === 0) endGame("時間到");
}

function startTimer() {
  clearInterval(timerId);
  deadline = Date.now() + roundSeconds * 1000;
  updateTimer();
  timerId = setInterval(updateTimer, 100);
}

function applyDifficulty() {
  size = 3;
  let lastLevelForSize = 1;
  while (level > lastLevelForSize) {
    size++;
    lastLevelForSize += size - 2;
  }
  minGap = Math.max(3, 12 - (size - 3) * 1.5);
  levelText.textContent = level;
}

function startGame() {
  level = 1;
  applyDifficulty();
  score = 0;
  scoreText.textContent = score;
  isPlaying = true;
  renderBoard();
  message.textContent = "選出亮度不同的那一格。";
  startTimer();
}

applyButton.addEventListener("click", startGame);
renderBoard();
message.textContent = "按開始，看看 30 秒能通過幾關。";