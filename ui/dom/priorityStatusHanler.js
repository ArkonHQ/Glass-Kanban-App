import App from "../../app.js";
import { renderBoard } from "../components/Board/render.js";

export function setupPriorityStatusHandler () {
  const board = document.querySelector('#board-container')
  if (!board) return 

  board.addEventListener('click', (e) => {
    const statusItem = e.target.closest ('.status-item')
    if (statusItem) {
       
    const newStatus = statusItem.dataset.value  
    const card = e.target.closest('.card')
    if (!card) return 

    const taskId = parseInt(card.dataset.id)
    const currentTask = App.rawTasks.find(i => i.id === taskId)
    if (!currentTask) return

    if (currentTask.status === newStatus) return
    
    const targetColumnTasks = App.columns[newStatus] || []
    const targetIndex = targetColumnTasks.length

    App.moveTask(taskId, targetIndex, newStatus)
    renderBoard ()
    return
    }
  })
  
    board.addEventListener('click', (e) => {
    const priorityItem = e.target.closest('.priority-item')
    if(!priorityItem) return

    const newPriority = priorityItem.dataset.value
    const card = e.target.closest('.card')
    if (!card) return

    const taskId = parseInt(card.dataset.id)
    const currentTask = App.rawTasks.find (t => t.id === taskId)
    if (!currentTask) return 

    if (currentTask.priority === newPriority) return 

    App.updateTask(taskId, {priority: newPriority})
    renderBoard()
    return
  })




  
}

