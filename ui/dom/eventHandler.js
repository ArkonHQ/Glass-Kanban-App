import TaskFeatures from '../../features/tasks/tasks.js';
import { showAddTaskForm } from '../components/Board/addTaskModal.js';
import { renderBoard } from '../../ui/components/Board/render.js';
import { openSidePanel } from '../panel/sidePanel.js';
import { openEditPanel } from '../edit/EditPanel.js';
import App from '../../app.js';
import { setFormValues, showModal } from '../components/Board/modalUI.js';
import { archiveRender } from '../pages/ArchivePage.js';
import { render } from '../render.js';
import { showToast } from '../pages/Analytics.js';

const actions = {
  'add-task': (status) => {
    setFormValues(status, 'low')
    showModal();
  },
  delete: (id) => {
    App.deleteTask(id)
    renderBoard ()
    showToast(`You deleted the task`)
  },
  status: (id, newStatus) => {
    TaskFeatures.updateTask(id, {status :newStatus})
    showToast(`You change the status to: ${newStatus}`)
  },
  priority: (id, newPriority) => {
    TaskFeatures.updateTask(id, {priority: newPriority})
    showToast(`You change the priority to: ${newPriority}`)
  },
  'edit': (taskId) => {
    openEditPanel(taskId)
    renderBoard ()
  },
  'duplicate': (taskId) => {
    App.duplicate(taskId)
    renderBoard ()
    showToast(`You duplicated the task`)
  },
  'details': (taskId) =>{
  openSidePanel(taskId)
  },
  'archive': (id) => {
    App.archiveTask (id)
    renderBoard ()
    if (App.getCurrentView === 'archive') {
      import ('../pages/ArchivePage.js').then (({ archiveRender }) => {
        archiveRender ()
      })
      showToast(`You archived a task`)
    }
  }

}

export function setupEventDelegation() {
  const container = document.querySelector('.columns')
  if (!container) return 

  container.addEventListener('click', (e) => {
    const actionElement = e.target.closest ('[data-action]')
     if(!actionElement) return

     const actionName = actionElement.dataset.action
     const card = actionElement.closest ('.card')
     const taskId = card ? parseInt(card.dataset.id) : null
     const extraValue = actionElement.dataset.value

     const action = actions[actionName] 
     if (action) {
      if (extraValue !== undefined) {
        action (taskId, extraValue)
      }else if (taskId !== null) {
        action (taskId)
      }else if (actionName === 'add-task'){
        const status = actionElement.dataset.status
        action(status)
      }else{
        return;
      }
     }
  })

}