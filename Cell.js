export class Cell {

  node = document.createElement('div')
  explosive = false
  revealed = false
  flagged = false
  surroundingBombs = 0

  constructor(index, row, column) {
    this.index = index
    this.row = row
    this.column = column
  }

  reveal(mineSweeper) {
    this.node.classList.add('revealed')
    this.revealed = true

    if (this.surroundingBombs === 0 && !this.explosive) {
      this.getSurroundingCells(mineSweeper).forEach(cell => {
        if (cell.explosive || cell.revealed) return
        cell.reveal(mineSweeper)
      })
    }
  }

  flag() {
    this.flagged = !this.flagged
    this.node.classList.toggle('flagged')
  }

  getSurroundingCells(mineSweeper) {
    const cells = mineSweeper.cells.toSpliced(this.index, 1)
    return cells.filter(cell => Math.abs(cell.row - this.row) <= 1 && Math.abs(cell.column - this.column) <= 1)
  }

  putBomb() {
    this.node.classList.add('bomb')
    this.explosive = true
  }

  putIndicator(mineSweeper) {
    this.surroundingBombs = this.getSurroundingCells(mineSweeper).reduce((acc, cell) => {
      return acc + (cell.explosive ? 1 : 0)
    }, 0)

    if (this.surroundingBombs === 8) alert('IMPOSSIBLE')

    this.node.textContent = this.surroundingBombs === 0 ? "" : this.surroundingBombs
  }
}