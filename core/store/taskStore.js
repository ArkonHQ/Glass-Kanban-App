const TasksStore = {
  _tasks: [],

  getAll () {
    return [...this._tasks];
  },

  getById (id){
    const task = this._tasks.find (i => i.id === id)
    return task ? {...task} : null
  },

  add(taskData) {
    const newTask = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now ().toString(),
      ...taskData,
    }
    this._tasks.unshift  (newTask)
    return {...newTask}
  },

  update (id, updates) {
    const index = this._tasks.findIndex (f => f.id === id)
    if (index === -1) return null

    const updatedTask = {...this._tasks[index], ...updates};
    this._tasks[index] = updatedTask
    return {...updatedTask}
  },

  delete(id) {
    const index = this._tasks.findIndex(task => task.id === id);
    if (index === -1) return null;
    const [deletedTask] = this._tasks.splice(index, 1);
    return {...deletedTask};
  },

  duplicate(id) {
    const task = this._tasks.find(t => t.id === id);
    if (!task) return null;
    const newTask = { ...task, id: crypto.randomUUID(), title: `${task.title} (copy)` };
    this._tasks.push(newTask);
    return { ...newTask };
  },

  details(id) {
    const task = this._tasks.find(t => t.id === id);
    return task ? { ...task } : null;
  },

  replaceAll(tasks) {
    this._tasks = tasks.map(task => ({ ...task }));
    return this;
  },

  clear () {
    this._tasks = []
    return this
  },
  
}

export default TasksStore