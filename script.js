const board = document.querySelector("#board");
let size = 3;

function renderBoard() {
  board.replaceChildren();
  board.style.gridTemplateColumns = "repeat(" + size + ", 1fr)";

  for (let index = 0; index < size * size; index++) {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "tile";
    tile.setAttribute("aria-label", "色塊 " + (index + 1));
    tile.style.backgroundColor = "#4d9b88";
    board.append(tile);
  }
}

renderBoard();
