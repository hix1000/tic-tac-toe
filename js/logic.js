//#region Business logic
function Player(symbol) {
    this._symbol = symbol;
}

Player.prototype.symbol = function() {return this._symbol};
Player.prototype.makeMove = function(b, otherPlayer, x, y) {
    if (!b.gameOver) {
        let cell = b.find(x, y);
        cell.mark(this._symbol);
        updateBoardUI(otherPlayer, this, b);
        b.gameOver = b.checkWin();
        if ((b.board[0].indexOf("") === -1) && (b.board[1].indexOf("") === -1) && (b.board[2].indexOf("") === -1)) {
            b.gameOver = true;
            document.getElementById("status").textContent = "It's a draw!";
        }
        else if (b.gameOver) {
            //alert(`Player ${this.symbol} wins!`);
            document.getElementById("status").textContent = `Player ${this._symbol} wins!`;
            disableButtons(this, otherPlayer, b);
        } else {
            return;
        }
    }
};

function Board() {
    this.board = [
        ["", "", ""],
        ["", "", ""],
        ["", "", ""]
    ];
    this.currentPlayer = "X";
    this.gameOver = false;
};

function Cell(x, y, value, parentBoard) {
    this.x = x;
    this.y = y;
    this.value = value;
    this.parentBoard = parentBoard;
}

Cell.prototype.getX = function() {return this.x};
Cell.prototype.getY = function() {return this.y};
Cell.prototype.getValue = function() {return this.value};
Cell.prototype.mark = function(symbol) {
    this.value = symbol;
    this.parentBoard.board[this.x][this.y] = symbol;
};

Board.prototype.find = function(x, y) {
    return new Cell(x, y, this.board[x][y], this)
};

Board.prototype.checkWin = function() {
    let b = this.board;
    for (let i = 0; i < 3; i++) {
        if (b[i][0] && b[i][0] === b[i][1] && b[i][1] === b[i][2]) {
            return true;
        }
        if (b[0][i] && b[0][i] === b[1][i] && b[1][i] === b[2][i]) {
            return true;
        }
    }
    if (b[0][0] && b[0][0] === b[1][1] && b[1][1] === b[2][2]) {
        return true;
    }
    if (b[0][2] && b[0][2] === b[1][1] && b[1][1] === b[2][0]) {
        return true;
    }
    return false;
};
//#endregion

//#region UI logic
function updateBoardUI(player, otherPlayer, board) {
    document.getElementById("status").textContent = `Player ${player.symbol()}'s turn`;
    for (let y = 0; y < 3; y++) {
        for (let x = 0; x < 3; x++) { 
            // Update the UI for each cell
            switch (board.find(x, y).getValue()) {
                case "X":
                    document.querySelector(`#row${x}-col${y}`)
                    .innerHTML = "<div class=\"flex-container\"><p>X</p></div>";
                    break;
                case "O":
                    document.querySelector(`#row${x}-col${y}`)
                    .innerHTML = "<div class=\"flex-container\"><p>O</p></div>";
                    break;
                default:
                    document.querySelector(`#row${x}-col${y}`)
                    .innerHTML = `<button onclick="_player${player.symbol()}.makeMove(_board, _player${otherPlayer.symbol()}, ${x}, ${y})">Mark ${player.symbol()}</button>`;
                    break;
            }
        }
    }
}

function disableButtons(player, otherPlayer, board) {
    for (let y = 0; y < 3; y++) {
        for (let x = 0; x < 3; x++) {
            switch (board.find(x, y).getValue()) {
                case "":
                    document.querySelector(`#row${x}-col${y}`)
                    .innerHTML = `<button onclick="_player${player.symbol()}.makeMove(_board, _player${otherPlayer.symbol()}, ${x}, ${y})" disabled>Mark ${player.symbol()}</button>`;
                    break;
                default:
                    break;
            }
        }
    }
}
//global variables
let _playerX = new Player("X");
let _playerO = new Player("O");

let _board = new Board();

window.onload = function() {
    updateBoardUI(_playerX, _playerO, _board);
};
//#endregion