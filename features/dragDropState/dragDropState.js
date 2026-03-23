

const DragDropState = {
  _draggedItem: null,
  _sourceColumn: null,
  _targetColumn: null,
  _targetIndex: -1,
  _isDragging: false,

 
  startDrag (index, task, columnSource) {
    this._targetIndex = index
    this._draggedItem = {...task}
    this._targetColumn = columnSource
    this._sourceColumn = columnSource
    this._isDragging = true

    return this
  },

  dragOver (column, hoverIndex) {
    if(!this._isDragging) return this

    this._targetColumn = column
    this._targetIndex = hoverIndex

    return this
  },

  drop () {
    if (!this._isDragging) return null
    const result = {
    task:this._draggedItem,
    sourceColumn: this._sourceColumn,
    targetColumn: this._targetColumn,
    index: this._targetIndex,

    columnChanged: this._sourceColumn !== this._targetColumn,
    positionChanged: this._sourceColumn === this._targetColumn && this._dragIndex !== -1
    }

    this._endDrag ()

    return result
  },

  cancelDrag () {
    this._endDrag ()
      return this
    
  },

  _endDrag () {
    this._draggedItem = null
    this._isDragging = false
    this._sourceColumn = null
    this._targetColumn = null
    this._targetIndex = -1
  },

  get IsDragging  () {
    return this._isDragging
  },

  get draggedItem () {
    return this._draggedItem? {...this._draggedItem} : null
  },

  get dropTarget () {
    if (!this._isDragging) return null
    return {
      column: this._targetColumn,
      index: this._targetIndex
    }
  },

  get targetColumn () {return this._targetColumn},
  get sourceColumn () {return this._sourceColumn},
  get targetIndex () {return this._targetIndex},
  get draggedItem () {return this._draggedItem},
  get isDragging () {return this._isDragging},

  shouldIndicator(index, column) {

    return this._isDragging &&
    this._targetColumn === column &&
    this._targetIndex === index
  },

  clear () {
    this._endDrag () 
    return this
  }

}



export default DragDropState;