import { showAddTaskForm as formHtml } from "./ui/components/Board/addTaskForm.js";
import { renderBoard } from "./ui/components/Board/render.js";
import { setupEventDelegation } from "./ui/dom/eventHandler.js";
import { showAddTaskForm } from "./ui/components/Board/addTaskModal.js";
import { setupModalHandler } from "./ui/dom/modalHandler.js";

document.addEventListener('DOMContentLoaded', () =>{
  renderBoard ()
  setupEventDelegation ()
  setupModalHandler ()

  const addTaskBtn = document.querySelector('.plus-button')
    if (addTaskBtn) {
      addTaskBtn.addEventListener('click', () => {
        const status = addTaskBtn.dataset.status || 'doing'
        showAddTaskForm (status)
      })
    }
})