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
    
    const filterActions = {
      priority: this.filters.setPriority.bind(this.filters),
      status: this.filters.setStatus.bind(this.filters),
      search: this.filters.setSearch.bind(this.filters),
    }

    if (filterActions[type]){
      filterActions[type] (cleanValue)
    }else{
      console.warn(`Unkown filter type: ${type}`)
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
    };
  },
}
export default App