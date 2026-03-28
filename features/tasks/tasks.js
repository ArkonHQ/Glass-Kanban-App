import TasksStore from "../../core/store/taskStore.js"

const TaskFeatures = {
  constructor () {
    this._currentFilter = null,
    this._currentSort = null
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
    if (!this._currentSort) return tasks;

    const [field, order] = this._currentSort.split(':');
    const direction = order === 'asc' ? 1 : -1;

    const comparators = {
      dueDate: (aVal, bVal, dir) => {
        const aTime = new Date(aVal || 0).getTime();
        const bTime = new Date(bVal || 0).getTime();
        return (aTime - bTime) * dir;
      },
      title: (aVal, bVal, dir) => aVal.localeCompare(bVal) * dir,
      priority: (aVal, bVal, dir) => {
        const priorityOrder = { low: 1, medium: 2, high: 3 };
        const aRank = priorityOrder[aVal] ?? 0;
        const bRank = priorityOrder[bVal] ?? 0;
        return (aRank - bRank) * dir;
      }
    };

    const comparator = comparators[field] || ((aVal, bVal, dir) => {
      if (aVal < bVal) return -1 * dir;
      if (aVal > bVal) return 1 * dir;
      return 0;
    });

    tasks.sort((a, b) => {
      let aVal = a[field];
      let bVal = b[field];
      if (aVal == null) aVal = '';
      if (bVal == null) bVal = '';
      return comparator(aVal, bVal, direction);
    });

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

  replaceAll(tasks) {
    TasksStore.replaceAll(tasks)
    return this
  },

  updateTask (id, updates) {
    return TasksStore.update(id, updates)
  },

  deleteTask (id) {
    return TasksStore.delete(id)
  },

  duplicate (taskId) {
    return TasksStore.duplicate(taskId)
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
    const tasks = TasksStore.getAll()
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
    const filtered = this._getFilteredTasks ()
    const tasks = this._getFilteredTasks (filtered)
    return {
      doing: tasks.filter(t => t.status === 'doing'),
      done: tasks.filter(t => t.status === 'done'),
      hold: tasks.filter(t => t.status === 'hold')
    };
  }
}

export default TaskFeatures