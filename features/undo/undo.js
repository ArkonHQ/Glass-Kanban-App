

const UndoState = {
  _undoHistory: [],
  _redoHistory: [],
  _currentState: null,

  
  saveState (appState) {
    const copy = JSON.parse(JSON.stringify(appState))

    this._undoHistory.push(copy)
    this._redoHistory = []
    console.log('State saved. Undo size',this._undoHistory.length)
    return this
  },

  undo () {
    if (this._undoHistory.length === 0) return null

    const current = this._undoHistory.pop ()

    this._redoHistory.push (current)

    const previous = this._undoHistory[this._redoHistory.length -1]

    return previous || null
  },

  redo () {
    if (this._redoHistory.length === 0) return null

    const next = this._redoHistory.pop ()
    this._redoHistory.push(next)

    return next
  },

  canUndo () {
    return this._undoHistory.length > 1
  },

  canRedo () {
    return this._redoHistory.length > 0
  },

  clear () {
    this._redoHistory = []
    this._undoHistory = []
    this._currentState = null
    return this
  },

  get size () {
    return this._undoHistory.length
  },

  get history() {
    return {
      undo: [...this._undoHistory],
      redo: [...this._redoHistory]
    }
  }

}

export default UndoState