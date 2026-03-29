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
  store: TasksStore,
  _view: 'board',

 addTask (taskData) {
    const now = new Date ().toISOString () 
    const newTask = TasksStore.add({
      ...taskData,
      id: Date.now(),
      status: taskData.status || 'doing',
      priority: taskData.priority || 'low',
      description: taskData.description || '',
      createdAt: now,
      lastUpdated: now,
    })
    this.saveToStorage()
    return newTask
  },

  getCurrentView () {
    return this._view
  },
  setView () {
    this._view = view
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

   duplicate(taskId) {
    const original = this.rawTasks.find(t => t.id === taskId)
    if (!original) return null

    const newTask = {
      ...original,
      id: crypto.randomUUID(),
      title: original.title + '(copy)',
      createdAt: new Date ().toISOString,
      lastUpdated: new Date().toISOString(),
    }
    delete (newTask.id)
    this.saveToStorage ()
    return this.addTask(newTask)
  },
  

  saveToStorage () {
    return storage.save(this.state)
    
  },

setFilter (filterString) {
  const [type, value] = filterString.split(':')
  const cleanValue = value !== undefined ? value : ''

  if (type === 'priority') {
    this.filters.setStatus(null);
  } else if (type === 'status') {
    this.filters.setPriority(null);
  }
  
  const filterActions = {
    priority: this.filters.setPriority.bind(this.filters),
    status: this.filters.setStatus.bind(this.filters),
    search: this.filters.setSearch.bind(this.filters),
  }

  if (filterActions[type]){
    filterActions[type](cleanValue)
  } else {
    console.warn(`Unknown filter type: ${type}`)
  }
  return filterActions
},

  setSort (sortString) {
   this.sorts.setSort(sortString)
    return this
  },

  loadFromStorage() {
  const savedState = storage.load();
  if (!savedState) return false;

  if (savedState.tasks) {
    this.tasks.replaceAll(savedState.tasks);
  }

  return true;
  },

  setView (view) {
    this._view = view
  },
_archiveSelected: new Set(),

selectedTask(id) {
  this._archiveSelected.add(id)
},
deselectTask(id) {
  this._archiveSelected.delete(id)
},
get selectedArchive() {
  return this._archiveSelected
},
clearSelectedArchive() {
  this._archiveSelected.clear()
},

getArchivedTask() {
  return this.rawTasks.filter(t => t.status === 'archive')
},

archiveTask(id) {
  const task = this.rawTasks.find(t => t.id === id)
  if (task && task.status !== 'archive') {
    const updated = this.tasks.updateTask(id, {
      status: 'archive',
      lastUpdated: new Date().toISOString()
    })
    this.saveToStorage()
    return updated
  }
  return null
},

restoreTask(id) {
  const task = this.rawTasks.find(t => t.id === id)
  if (task && task.status === 'archive') {
    const updated = this.tasks.updateTask(id, {
      status: 'doing',
      lastUpdated: new Date().toISOString()
    })
    this._archiveSelected.delete(id)
    this.saveToStorage()
    return updated
  }
  return null
},

restoreSelectedArchive() {
  const ids = Array.from(this._archiveSelected)
  ids.forEach(id => {
    const task = this.rawTasks.find(t => t.id === id)
    if (task && task.status === 'archive') {
      this.tasks.updateTask(id, {
        status: 'doing',
        lastUpdated: new Date().toISOString()
      })
    }
  })
  this._archiveSelected.clear()
  this.saveToStorage()
},

deleteSelectedArchive() {
  const ids = Array.from(this._archiveSelected)
  ids.forEach(id => {
    this.tasks.deleteTask(id)
  })
  this._archiveSelected.clear()
  this.saveToStorage()
},

deleteTask(id) {
  this._archiveSelected.delete(id)   
  return this.tasks.deleteTask(id)
},

  // ================= //
    // Derived DATA //
  // ================= //

  get columns (){
    return this.tasks.columns
  },

  get filteredTasks() {
    const filtered = this.filters.apply(this.rawTasks);
    return this.sorts.apply(filtered);
  },
  
  get rawTasks() {
    return this.tasks.raw
  },

  get state () {
    return {
      tasks: this.tasks.raw,
      filters:this.filters.active,
      sorts: this.sorts.current,
      dragDrop: {
        isDragging: this.dragDrop.isDragging,
        draggedItem: this.dragDrop.draggedItem,
        dropTarget: this.dragDrop.dropTarget 
      },
      view: this._view
    };
  },

}
export default App