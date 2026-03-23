import TasksStore from "../../core/store/taskStore"

const TaskFeatures = {
  get raw () {
    return TasksStore.getAll ()
  }, 
  
  get columns () {
    const tasks = this.raw
    return {
      done: tasks.filter (t => t.status === 'done'),
      doing: tasks.filter (t => t.status === 'doing'),
      hold: tasks.filter (t => t.status === 'hold')
    }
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
      status: taskData.status || 'doing'
    })
    return newTask
  },

  updateTask (id, updates) {
    return TasksStore.update(id, updates)
  },

  deleteTask (id) {
    return TasksStore.delete(id)
  },

  moveTask (taskId, targetStatus, targetIndex) {
    const tasks = this.raw
    const oldIndex = tasks.findIndex(t => t.id === taskId)
    if (oldIndex === -1) return null

    const [movedTask] = tasks.splice(oldIndex, 1)
    movedTask.status = targetStatus

    const targetGroup = tasks.filter (t => t.status === targetStatus)
    const targetGroupLength = targetGroup.length

    let insertIndex
    if (targetIndex < targetGroupLength){
      const taskAtposition = targetGroup[targetIndex]
      insertIndex = tasks.findIndex(t => t.id === taskAtposition.id)
    }
    else if (targetGroupLength > 0) {
      const lastTask = targetGroup[targetGroupLength - 1]
      insertIndex = tasks.findIndex(t => t.id === lastTask.id) +1
    }
    else {
      insertIndex = 0
    }
    tasks.splice(insertIndex, 0 , movedTask)
    TasksStore.replaceAll(tasks)
    return tasks
  },

}

export default TaskFeatures