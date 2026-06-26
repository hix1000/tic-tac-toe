# tic-tac-toe
Tic-tac-toe with 1 v 1

test click on button
- expected behavior: mark square, swap player, win condition

test makeMove
- code
``` js
    _playerX.makeMove(_board, _playerO, 0, 1);
    console.log(_board.find(0, 1).getValue());
```
- expected result: `X`
PASS


test win condition

- top, middle, bottom rows, left, middle, right columns, both diagonals match symbols
- expected behavior: buttons disabled, player wins message displays correctly

test checkWin
- code 
``` js
    _board.checkWin()
```
- top, middle, bottom rows, left, middle, right columns, both diagonals match symbols
- expected result: `true`
PASS

test Cell getters
- code
``` js
    let foo = new Cell(1, 2, "X", _board);
    console.log(`X position: ${foo.getX()}, Y position: ${foo.getY()}, state: ${foo.getValue()}`);
```
- expected result: `X position: 1, Y position: 2, state: X`
PASS

test Cell.mark, Board.find
- code
``` js
    let foo = new Cell(1, 2, "O", _board);
    foo.mark("X");
    console.log(_board.find(1, 2).getValue());
```
- expected result: `X`
PASS

test Player.symbol
- code
``` js
    console.log(_playerX.symbol());
```
- expected result: `X`
PASS