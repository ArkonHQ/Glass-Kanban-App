import DragDropState from './features/dragDropState/dragDropState.js'
import TaskFeatures from './features/tasks/tasks.js'

const App = {
  tasks: TaskFeatures,
  dragDrop:DragDropState,

  addTask(taskData) {
    return this.tasks.addTask(taskData)
  },

  updateTask (id, updates) {
    return this.tasks.updateTask(id, updates)
  },

  deleteTask (id) {
    return this.tasks.deleteTask(id)
  },

  moveTask(taskId, targetIndex, targetStatus){
    return this.tasks.moveTask(taskId, targetIndex, targetStatus)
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