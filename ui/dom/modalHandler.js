import TaskFeatures from "../../features/tasks/tasks.js";
import { renderBoard } from "../../ui/components/Board/render.js";

export function setupModalHandler () {
  const modal = document.querySelector('.theMiddleOfTheScreen')
  if (!modal) return

  const doneBtn = modal.querySelector('.done-btn')
  const cancelBtn = modal.querySelector('.cancel-btn')

  doneBtn.addEventListener('click', async () => {
    const title = modal.querySelector('.input-glass').value.trim()
    if (!title) {
      alert ('Write anything you want to acheive')
      return
    } 

    const dueDate = modal.querySelector('.date').value
    let status = modal.querySelector('input[name="status"]:checked').value
    let priority = modal.querySelector('input[name="priority"]:checked').value

    const statusMap = {
      'InProgress': 'doing',
      'Done': 'done',
      'Hold': 'hold'
    }
    status = statusMap[status] || 'doing'

    if (cancelBtn) {
      cancelBtn.addEventListener('click', () =>{
        modal.style.display = 'none'
      })

      modal.addEventListener('click', (e) =>{
        if (e.target === modal){
          modal.style.display = 'none'
        }
      })
    }
  })
}
