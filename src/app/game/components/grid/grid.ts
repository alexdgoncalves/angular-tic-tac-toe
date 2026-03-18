import { Component, Input } from '@angular/core';

type arrayWinner = Array<number | null>

@Component({
  selector: 'app-grid',
  standalone: true,
  templateUrl: './grid.html',
})

export class Grid {
  readonly initialBoard = Array(9).fill('');
  readonly boardsWinner = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
  ]
  @Input() board: string[] = [...this.initialBoard];
  currentPlayer: string = 'o';
  winnerPlayer = '';

  fillCell(index: number) {
    if (this.winnerPlayer != '') return
    const move = this.currentPlayer === 'x' ? 'o' : 'x'
    this.board[index] = move
    this.currentPlayer = move
    const boardCurrentPlayer = this.board.map((value, index) => {
      return value == move ? index : null
    }).filter(val => val != null)

    const winner = this.boardsWinner.some(casewin => {
      const equal = casewin.every(el => boardCurrentPlayer.includes(el))
      return equal
    })
    if (winner) {
      this.winnerPlayer = move
    }
  }

  resetGame() {
    this.board = [...this.initialBoard]
    this.winnerPlayer = ''
    this.currentPlayer = 'o'
  }
}
