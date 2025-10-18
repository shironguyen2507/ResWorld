/*** CONSTANT ***/
const cols = 10;
const rows = 20;
const block_size = 30;
const color_mapping = [
  "red",
  "orange",
  "green",
  "purple",
  "blue",
  "cyan",
  "yellow",
  "white",
];
const brick_layout = [
  [
    [
      [1, 7, 7],
      [1, 1, 1],
      [7, 7, 7],
    ],
    [
      [7, 1, 1],
      [7, 1, 7],
      [7, 1, 7],
    ],
    [
      [7, 7, 7],
      [1, 1, 1],
      [7, 7, 1],
    ],
    [
      [7, 1, 7],
      [7, 1, 7],
      [1, 1, 7],
    ],
  ],
  [
    [
      [7, 1, 7],
      [7, 1, 7],
      [7, 1, 1],
    ],
    [
      [7, 7, 7],
      [1, 1, 1],
      [1, 7, 7],
    ],
    [
      [1, 1, 7],
      [7, 1, 7],
      [7, 1, 7],
    ],
    [
      [7, 7, 1],
      [1, 1, 1],
      [7, 7, 7],
    ],
  ],
  [
    [
      [1, 7, 7],
      [1, 1, 7],
      [7, 1, 7],
    ],
    [
      [7, 1, 1],
      [1, 1, 7],
      [7, 7, 7],
    ],
    [
      [7, 1, 7],
      [7, 1, 1],
      [7, 7, 1],
    ],
    [
      [7, 7, 7],
      [7, 1, 1],
      [1, 1, 7],
    ],
  ],
  [
    [
      [7, 1, 7],
      [1, 1, 7],
      [1, 7, 7],
    ],
    [
      [1, 1, 7],
      [7, 1, 1],
      [7, 7, 7],
    ],
    [
      [7, 7, 1],
      [7, 1, 1],
      [7, 1, 7],
    ],
    [
      [7, 7, 7],
      [1, 1, 7],
      [7, 1, 1],
    ],
  ],
  [
    [
      [7, 7, 7, 7],
      [1, 1, 1, 1],
      [7, 7, 7, 7],
      [7, 7, 7, 7],
    ],
    [
      [7, 7, 1, 7],
      [7, 7, 1, 7],
      [7, 7, 1, 7],
      [7, 7, 1, 7],
    ],
    [
      [7, 7, 7, 7],
      [7, 7, 7, 7],
      [1, 1, 1, 1],
      [7, 7, 7, 7],
    ],
    [
      [7, 1, 7, 7],
      [7, 1, 7, 7],
      [7, 1, 7, 7],
      [7, 1, 7, 7],
    ],
  ],
  [
    [
      [7, 7, 7, 7],
      [7, 1, 1, 7],
      [7, 1, 1, 7],
      [7, 7, 7, 7],
    ],
    [
      [7, 7, 7, 7],
      [7, 1, 1, 7],
      [7, 1, 1, 7],
      [7, 7, 7, 7],
    ],
    [
      [7, 7, 7, 7],
      [7, 1, 1, 7],
      [7, 1, 1, 7],
      [7, 7, 7, 7],
    ],
    [
      [7, 7, 7, 7],
      [7, 1, 1, 7],
      [7, 1, 1, 7],
      [7, 7, 7, 7],
    ],
  ],
  [
    [
      [7, 1, 7],
      [1, 1, 1],
      [7, 7, 7],
    ],
    [
      [7, 1, 7],
      [7, 1, 1],
      [7, 1, 7],
    ],
    [
      [7, 7, 7],
      [1, 1, 1],
      [7, 1, 7],
    ],
    [
      [7, 1, 7],
      [1, 1, 7],
      [7, 1, 7],
    ],
  ],
];
const white_color_id = 7;
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
ctx.canvas.width = cols * block_size;
ctx.canvas.height = rows * block_size;

class Board {
  constructor(ctx) {
    this.ctx = ctx;
    this.grid = this.generateWhiteBoard();
    this.score = 0; // Điểm số ban đầu
  }
  generateWhiteBoard() {
    return Array.from({ length: rows }, () => Array(cols).fill(white_color_id));
  }
  drawCell(xAxis, yAxis, colorID) {
    // colorID = 0 -> red, 1 -> orange, ...
    this.ctx.fillStyle =
      color_mapping[colorID] || color_mapping[white_color_id];
    this.ctx.fillRect(
      xAxis * block_size,
      yAxis * block_size,
      block_size,
      block_size
    ); // xAxis = 1, yAxis = 1
    this.ctx.fillStyle = "black";
    this.ctx.strokeRect(
      xAxis * block_size,
      yAxis * block_size,
      block_size,
      block_size
    ); // border ô vuông
  }
  drawBoard() {
    for (let row = 0; row < this.grid.length; row++) {
      for (let col = 0; col < this.grid[0].length; col++) {
        this.drawCell(col, row, this.grid[row][col]);
      }
    }
  }
  handleCompleteRows() {
    const latestGrid = board.grid.filter((row) => {
      return row.some((col) => col === white_color_id);
    });
    const newScore = rows - latestGrid.length;
    // Cập nhật điểm số nếu có hàng đầy
    const newRows = Array.from({ length: newScore }, () =>
      Array(cols).fill(white_color_id)
    );
    if (newScore) {
      board.grid = [...newRows, ...latestGrid]; // Vẽ lại bảng sau khi cập nhật
      this.handleScore(newScore * 10); // Giả sử mỗi hàng đầy được 10 điểm
      console.log(latestGrid);
    }
  }
  handleScore(newScore) {
    this.score += newScore; // Cập nhật điểm số
    document.getElementById("score").innerHTML = this.score; // Cập nhật điểm số trên giao diện
  }
}

class Brick {
  constructor(id) {
    this.id = id;
    this.layout = brick_layout[id];
    this.activeIndex = 0; // index của layout
    this.colPos = 3; // vị trí cột của ô vuông đầu tiên
    this.rowPos = -2; // vị trí hàng của ô vuông đầu tiên
  }
  draw() {
    for (let row = 0; row < this.layout[this.activeIndex].length; row++) {
      for (let col = 0; col < this.layout[this.activeIndex][0].length; col++) {
        if (this.layout[this.activeIndex][row][col] !== white_color_id) {
          board.drawCell(col + this.colPos, row + this.rowPos, this.id);
        }
      }
    }
  }
  clear() {
    for (let row = 0; row < this.layout[this.activeIndex].length; row++) {
      for (let col = 0; col < this.layout[this.activeIndex][0].length; col++) {
        if (this.layout[this.activeIndex][row][col] !== white_color_id) {
          board.drawCell(col + this.colPos, row + this.rowPos, white_color_id);
        }
      }
    }
  }
  moveLeft() {
    if (isGameOver || isPaused) return;
    if (
      !this.checkCollision(
        this.rowPos,
        this.colPos - 1,
        this.layout[this.activeIndex]
      )
    ) {
      this.clear();
      this.colPos--;
      this.draw();
    }
  }
  moveRight() {
    if (isGameOver || isPaused) return;
    if (
      !this.checkCollision(
        this.rowPos,
        this.colPos + 1,
        this.layout[this.activeIndex]
      )
    ) {
      this.clear();
      this.colPos++;
      this.draw();
    }
  }
  moveDown() {
    if (isGameOver || isPaused) return;
    if (
      !this.checkCollision(
        this.rowPos + 1,
        this.colPos,
        this.layout[this.activeIndex]
      )
    ) {
      this.clear();
      this.rowPos++;
      this.draw();
      return;
    }
    this.handleLanded();
    if (!isGameOver) generateNewBrick();
  }
  rotate() {
    if (isGameOver || isPaused) return;
    if (
      !this.checkCollision(
        this.rowPos,
        this.colPos,
        this.layout[(this.activeIndex + 1) % 4]
      )
    ) {
      this.clear();
      this.activeIndex = (this.activeIndex + 1) % 4; // Chuyển sang layout tiếp theo
      this.draw();
    }
  }
  checkCollision(nextRow, nextCol, nextLayout) {
    //if (nextCol < 0) return true; // Vượt quá bên trái

    for (let row = 0; row < nextLayout.length; row++) {
      for (let col = 0; col < nextLayout[0].length; col++) {
        if (nextLayout[row][col] !== white_color_id && nextRow >= 0) {
          if (
            col + nextCol < 0 ||
            col + nextCol >= cols ||
            row + nextRow >= rows ||
            board.grid[row + nextRow][col + nextCol] !== white_color_id
          )
            return true; // Vượt quá bên phải
        }
      }
    }
    return false; // Không có va chạm
  }
  handleLanded() {
    let isGameOver = false;
    for (let row = 0; row < this.layout[this.activeIndex].length; row++) {
      for (let col = 0; col < this.layout[this.activeIndex][0].length; col++) {
        if (this.layout[this.activeIndex][row][col] !== white_color_id) {
          const boardRow = row + this.rowPos;
          const boardCol = col + this.colPos;
          // Nếu có ô nào nằm ngoài bảng (trên cùng)
          if (boardRow < 0) {
            isGameOver = true;
          } else {
            board.grid[boardRow][boardCol] = this.id;
          }
        }
      }
    }
    if (isGameOver) {
      gameOver();
      return;
    }
    board.handleCompleteRows(); // Kiểm tra và xử lý hàng đầy
    this.clear(); // Xóa gạch cũ
    board.drawBoard(); // Vẽ lại bảng
  }
}

function generateNewBrick() {
  if (isGameOver || isPaused) return;
  brick = new Brick(Math.floor(Math.random() * 10) % brick_layout.length);
  // Nếu viên gạch mới vừa sinh ra đã va chạm thì game over
  if (
    brick.checkCollision(
      brick.rowPos,
      brick.colPos,
      brick.layout[brick.activeIndex]
    )
  ) {
    gameOver();
  } else {
    brick.draw();
  }
}
//board = new Board(ctx);
//board.drawBoard();
//generateNewBrick();
//brick.draw();
//brick.rotate(); // Xoay gạch
//brick.moveLeft(); // Di chuyển sang trái
//brick.moveRight(); // Di chuyển sang phải
//brick.moveDown(); // Di chuyển xuống dưới

//setInterval(() => {
//brick.moveDown(); // Tự động di chuyển xuống dưới mỗi giây
//}, 1000); // 1000ms = 1 giây

document.addEventListener("keydown", (event) => {
  // Ngăn cuộn trang khi nhấn các phím mũi tên
  if (
    event.code === "ArrowLeft" ||
    event.code === "ArrowRight" ||
    event.code === "ArrowDown" ||
    event.code === "ArrowUp"
  ) {
    event.preventDefault();
  }
  switch (event.code) {
    case "ArrowLeft":
      brick.moveLeft();
      break;
    case "ArrowRight":
      brick.moveRight();
      break;
    case "ArrowDown":
      brick.moveDown();
      break;
    case "ArrowUp":
      brick.rotate();
      break;
    default:
      break;
  }
});
console.table(board.grid);

// ...existing code...
let isPaused = false;
let isGameOver = false;
let gameInterval = null;

// Hàm khởi động hoặc reset game
function startGame() {
  isGameOver = false; // Đặt lại trạng thái game over
  // Xóa interval cũ nếu có
  if (gameInterval) clearInterval(gameInterval);

  // Reset board và điểm số
  board = new Board(ctx);
  board.drawBoard();
  document.getElementById("score").innerHTML = 0;

  // Tạo brick mới và vẽ
  generateNewBrick();
  brick.draw();

  // Bắt đầu cho brick rơi xuống
  gameInterval = setInterval(() => {
    brick.moveDown();
  }, 1000);

  // Đổi nút Start thành Restart
  const startBtn = document.getElementById("start-button");
  startBtn.textContent = "Restart";
}

// Gán sự kiện cho nút Start/Restart
document.getElementById("start-button").addEventListener("click", startGame);

// Hàm tạm dừng game
function pauseGame() {
  if (gameInterval) {
    clearInterval(gameInterval);
    gameInterval = null;
    // Hiển thị popup
    isPaused = true;
    document.getElementById("pause-popup").style.display = "flex";
  }
}

// Hàm kết thúc game và lưu điểm số
function gameOver() {
  isGameOver = true;
  if (gameInterval) clearInterval(gameInterval);
  gameInterval = null;
  document.getElementById("gameover-popup").style.display = "flex";

  // Gửi điểm số về server
  const playerEmail =
    document.getElementById("player-email")?.value || "test@example.com"; // Thay bằng cách lấy email thực tế
  fetch("save_score.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: playerEmail,
      score: board.score,
      game: "Tetris",
    }),
  })
    .then((res) => res.text())
    .then((msg) => {
      console.log("Server response:", msg);
      // Có thể hiển thị thông báo cho người chơi nếu muốn
    })
    .catch((err) => {
      console.error("Error saving score:", err);
    });
}
// Xử lý nút Restart trong popup Game Over
document.getElementById("gameover-restart-btn").onclick = function () {
  document.getElementById("gameover-popup").style.display = "none";
  startGame();
};

// Xử lý nút Resume và Restart trong popup Pause
document.getElementById("resume-btn").onclick = function () {
  isPaused = false;
  document.getElementById("pause-popup").style.display = "none";
  gameInterval = setInterval(() => {
    brick.moveDown();
  }, 1000);
};
document.getElementById("restart-btn").onclick = function () {
  isPaused = false;
  document.getElementById("pause-popup").style.display = "none";
  startGame();
};
// Gán sự kiện cho nút Pause
document.getElementById("pause-button").addEventListener("click", pauseGame);

// Cho phép nhấn phím Space để bắt đầu hoặc restart game
document.addEventListener("keydown", function (event) {
  const pausePopup = document.getElementById("pause-popup");
  const gameoverPopup = document.getElementById("gameover-popup");

  // Ưu tiên xử lý khi popup pause đang mở
  if (pausePopup.style.display === "flex") {
    if (event.code === "Enter") {
      event.preventDefault();
      document.getElementById("resume-btn").click();
      return;
    }
    if (event.code === "Space") {
      event.preventDefault();
      document.getElementById("restart-btn").click();
      return;
    }
  }

  // Ưu tiên xử lý khi popup game over đang mở
  if (gameoverPopup.style.display === "flex") {
    if (event.code === "Space") {
      event.preventDefault();
      gameoverPopup.style.display = "none";
      startGame();
      return;
    }
  }

  // Nếu đang pause mà KHÔNG phải popup pause/game over thì chặn thao tác
  if (isPaused) {
    event.preventDefault();
    return;
  }

  if (event.code === "Space") {
    event.preventDefault();
    startGame();
  }
  if (event.code === "Enter") {
    event.preventDefault();
    pauseGame();
  }
});
