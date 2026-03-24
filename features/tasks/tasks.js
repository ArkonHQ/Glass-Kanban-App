import TasksStore from "../../core/store/taskStore.js"

const TaskFeatures = {
  constructor () {
    this._tasks = [],
    this._currentFilter = null,
    this._currentSort = null
  },

  setFilter (filterString) {
    this._currentFilter = filterString
  },

  setSort (sortString) {
    this._currentSort = sortString
  },

  _getFilteredTasks () {
    let tasks = [...this.raw]

    if (this._currentFilter) {
      const [field, value] = this._currentFilter.split (':')
      tasks = tasks.filter(task => task[field] === value)
    }
    return tasks
  },

  _getSortedTasks() {
  let tasks = [...this.raw];
  const priorityOrder = { 'low': 1, 'medium': 2, 'high': 3 };

  if (this._currentSort) {
    const [field, order] = this._currentSort.split(':');
    const sortOrder = order === 'asc' ? 1 : -1;

    tasks.sort((a, b) => {
      let aVal = a[field];
      let bVal = b[field];

      if (aVal === undefined || aVal === null) aVal = '';
      if (bVal === undefined || bVal === null) bVal = '';

      if (field === 'dueDate') {
        const aTime = new Date(aVal || 0).getTime();
        const bTime = new Date(bVal || 0).getTime();
        return (aTime - bTime) * sortOrder;
      }

      if (field === 'title') {
        const result = aVal.localeCompare(bVal);
        return result * sortOrder;
      }

      if (field === 'priority') {
        const aPriority = priorityOrder[aVal] ?? 0;
        const bPriority = priorityOrder[bVal] ?? 0;
        return (aPriority - bPriority) * sortOrder;
      }

      if (aVal < bVal) return -1 * sortOrder;
      if (aVal > bVal) return 1 * sortOrder;
      return 0;
    });
  }

  return tasks;
},

  get raw () {
    return TasksStore.getAll ()
  }, 

  get stats () {
    const tasks = this.raw
    return {
      total: tasks.length,
      done: tasks.filter (t => t.status === 'done'),
      doing: tasks.filter (t => t.status === 'doing'),
      hold: tasks.filter (t => t.status === 'hold'),
    }
  },

  addTask (taskData) {
    const newTask = TasksStore.add({
      ...taskData,
      id: Date.now(),
      status: taskData.status || 'doing',
      priority: taskData.priority || 'low'
    })
    return newTask
  },

  updateTask (id, updates) {
    return TasksStore.update(id, updates)
  },

  deleteTask (id) {
    return TasksStore.delete(id)
  },

  duplicate (id) {
    return TasksStore.duplicate(id)
  },

  details (id) {
    return TasksStore.details(id)
  },

  clearFilter() {
    this._currentFilter = null;
  },

  clearSort() {
    this._currentSort = null;
  },

  moveTask (taskId, targetIndex, targetStatus) {
    const tasks = this.raw
    const oldIndex = tasks.findIndex(t => t.id === taskId)
    if (oldIndex === -1) return null

    const [movedTask] = tasks.splice(oldIndex, 1)
    movedTask.status = targetStatus

    const targetGroup = tasks.filter(t => t.status === targetStatus)
    const targetGroupLength = targetGroup.length

    let insertIndex
    if (targetIndex < targetGroupLength) {
      const taskAtposition = targetGroup[targetIndex]
      insertIndex = tasks.findIndex(t => t.id === taskAtposition.id)
    } else if (targetGroupLength > 0) {
      const lastTask = targetGroup[targetGroupLength - 1]
      insertIndex = tasks.findIndex(t => t.id === lastTask.id) + 1
    } else {
      insertIndex = 0
    }

    tasks.splice(insertIndex, 0, movedTask)
    TasksStore.replaceAll(tasks)
    return tasks
  },

  get columns() {
    const tasks = this._getFilteredTasks ()
    return {
      doing: tasks.filter(t => t.status === 'doing'),
      done: tasks.filter(t => t.status === 'done'),
      hold: tasks.filter(t => t.status === 'hold')
    };
  }
}

export default TaskFeatures