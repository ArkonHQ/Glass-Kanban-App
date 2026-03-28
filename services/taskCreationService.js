
import TaskFeatures from "../features/tasks/tasks.js";
import { renderBoard } from "../ui/components/Board/render.js";
import App from "../app.js";

export async function createTaskFromModal () {
  const modal = document.querySelector('.theMiddleOfTheScreen')
  if (!modal) return

  const title = document.querySelector('.input-glass').value.trim()
  if(!title){
    alert ('Write anything you want to achieve')
    return false
  }

  const dueDate = modal.querySelector('.date').value
  let status = modal.querySelector('input[name="status"]:checked')?.value
  let priority = modal.querySelector('input[name="priority"]:checked')?.value
const description = modal.querySelector('#description')?.value || '';
console.log('Description captured:', description);
  
  const statusMap = {'InProgress': 'doing', 'Done': 'done', 'Hold': 'hold'}
  status = statusMap[status] || 'doing  '

  try {
    await App.addTask({title, dueDate, priority, status, description})
    renderBoard ()
    return true
  }catch (error) {
    console.error('Error adding task:', error)
    alert ('Failed to add task. Please try again.')
    return false
  }
}