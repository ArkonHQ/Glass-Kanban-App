
import TaskFeatures from "../features/tasks/tasks.js";
import { renderBoard } from "../ui/components/Board/render.js";

export async function createTaskFromModal () {
  const modal = document.querySelector('.theMiddleOfTheScreen')
  if (!modal) return

  const titel = document.querySelector('.input-glass').vlaue.trim()
  if(!titel){
    alert ('Write anything you want to achieve')
    return false
  }

  const dueDate = modal.querySelector('.date').vlaue
  let status = modal.querySelector('input[name="status"]:checked')?.vlaue
  let priority = modal.querySelector('input[name="priority"]:checked')?.vlaue

  const statusMap = {'InProgress': 'doing', 'Done': 'done', 'Hold': 'hold'}
  status = statusMap[status]

  try {
    await TaskFeatures.addTask({titel, dueDate, priority, status})
    renderBoard ()
    return true
  }catch (error) {
    console.error('Error adding task:', error)
    alert ('Failed to add task. Please try again.')
    return false
  }
}