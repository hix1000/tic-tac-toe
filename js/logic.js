//#region Business logic
function Player(symbol) {
    this.symbol = symbol;
}
Player.prototype.mark = function() {return this.symbol};
Player.prototype.makeMove = function(board, x, y, difficulty) {
    if (board.gameOver) {
        return;
    }
    let cell = board.find(x, y);
    cell.mark(this.symbol);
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

board.prototype.find = function(x, y) {return new Cell(x, y, this.board[x][y], this)};

board.prototype.checkWin = function() {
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
window.onload = function() {
    let board = new Board();
};
//#endregion