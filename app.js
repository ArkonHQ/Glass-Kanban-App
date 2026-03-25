import DragDropState from './features/dragDropState/dragDropState.js'
import TaskFeatures from './features/tasks/tasks.js'
import * as storage from './services/storageServices.js'
import FilterState from './features/filters/filterState.js'
import SortState from './features/sort/sortState.js'
import TasksStore from './core/store/taskStore.js'

const App = {
  tasks: TaskFeatures,
  dragDrop:DragDropState,
  filters: FilterState,
  sorts: SortState,

 addTask (taskData) {
    const newTask = TasksStore.add({
      ...taskData,
      id: Date.now(),
      status: taskData.status || 'doing',
      priority: taskData.priority || 'low',
      description: taskData.description || '',
      createdAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString()
    })
    this.saveToStorage()
    return newTask
  },

  updateTask (id, updates) {
    const result = this.tasks.updateTask(id, updates)
    this.saveToStorage ()
    return result
  },

  deleteTask (id) {
    const result = this.tasks.deleteTask(id)
    this.saveToStorage()
    return result
  },

  moveTask(taskId, targetIndex, targetStatus){
    const result = this.tasks.moveTask(taskId, targetIndex, targetStatus)
    this.saveToStorage()
    return result
  },

  saveToStorage () {
    return storage.save(this.state)
  },

    setFilter (filterString) {
    const result = this._currentFilter = filterString
    this.saveToStorage()
    return result
  },

  setSort (sortString) {
    const result = this._currentSort = sortString
    this.saveToStorage () 
    return result
  },

  loadFromStorage () {
    const savedState = storage.load()
    if (!savedState) return false

    if (savedState.tasks) {
      this.tasks.replaceAll(savedState.tasks)
    }
    if (savedState.filter) {
      this.filters.replaceState(savedState.filters)
    }
    if (savedState.sorts) {
      this.sorts.replaceState(savedState.sorts)
    }
    return true
  },


// ================= //
  // Derived DATA //
// ================= //

  get columns (){
    return this.tasks.columns
  },
  
  get rawTasks() {
    return this.tasks.raw
  },

  get state () {
    return {
      tasks: this.tasks.raw,
      dragDrop: {
        isDragging: this.dragDrop.isDragging,
        draggedItem: this.dragDrop.draggedItem,
        dropTarget: this.dragDrop.dropTarget 
      },
    };
  },
} 

export default App