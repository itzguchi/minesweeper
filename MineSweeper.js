import { Cell } from "./Cell.js"

export class MineSweeper {

  grid = document.querySelector('section')
  cells = []
  safeCells = []
  gameOver = false

  constructor(gridSize = 5, difficulty = 1) {
    this.gridSize = gridSize
    this.difficulty = difficulty

    this.createGrid()
    this.putBombs()
    this.putIndicators()
    this.interact()
  }
  
  interact() {
    this.cells.forEach(cell => {
      cell.node.addEventListener('click', () => {
        if (this.gameOver) return

        cell.reveal(this)

        this.checkWin()
        if (cell.explosive) this.lose()
      })

      cell.node.addEventListener('contextmenu', e => {
        if (this.gameOver) return
        e.preventDefault()
        cell.flag()
      })
    })
  }

  lose() {
    this.cells.forEach(cell => cell.node.classList.add('revealed'))
    alert('loser')
    this.gameOver = true
  }

  checkWin() {
    if (this.safeCells.every(cell => cell.revealed)) {
      alert('You win !')
      this.gameOver = true
    }
  }

  createGrid() {

    const defineGrid = () => {
      this.grid.innerHTML = ""
      const cellSize = 75 / this.gridSize
      this.grid.style.gridTemplate = `repeat(${this.gridSize}, ${cellSize}vh) / repeat(${this.gridSize}, ${cellSize}vh)`
    }

    const defineCellStyle = ({ node }) => {
      node.style.fontSize = `${250 / this.gridSize}px`
      node.style.borderWidth = `${25 / this.gridSize}px`
      node.style.outlineWidth = `${25 / this.gridSize}px`
    }

    defineGrid()

    for (let i = 0; i < this.gridSize ** 2; i++) {
      const cell = new Cell(i, Math.floor(i / this.gridSize), i % this.gridSize)
      defineCellStyle(cell)

      this.cells.push(cell)
      this.grid.append(cell.node)
    }
  }

  putBombs() {

    let bombsCount = this.difficulty * this.gridSize
    this.safeCells = [...this.cells]

    while (bombsCount > 0) {

      const index = Math.floor(Math.random() * this.safeCells.length)
      const randomCell = this.safeCells[index]
      randomCell.putBomb()

      this.safeCells.splice(index, 1)
      bombsCount--
    }
  }

  putIndicators() {
    this.safeCells.forEach(safeCell => safeCell.putIndicator(this))
  }
}