const TasksStore = {
  _tasks: [],

  getAll () {
    return {...this._tasks};
  },

  getById (id){
    const task = this._tasks.find (i => i.id === id)
    return task ? {...task} : null
  },

  add(taskData) {
    const newTask = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now ().toString(),
      ...taskData
    }
    this._tasks.push (newTask)
    return {...newTask}
  },

  update (id, updates) {
    const index = this._tasks.findIndex (f => f.id === id)
    if (index === -1) return null

    updatedTask = {...this._tasks[index], ...updates};
    this._tasks[index] = updatedTask
    return {...updatedTask}
  },

  delete (id) {
    const index = this._tasks.findIndex (d => d.id === id)
    if(index === -1) return null

    const [deletedTask] = this._tasks.splice(index,1)
    return {...deletedTask}
  },

  replaceAll (tasks) {
    this._tasks = {...tasks}
    return this
  },

  clear () {
    this._tasks = []
    return this
  },
  
}

export default TasksStore