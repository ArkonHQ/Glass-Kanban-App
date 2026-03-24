import { renderBoard } from "./ui/components/Board/render.js"
import { setupEventDelegation } from "./ui/dom/eventHandler.js"
import { setupModalHandler } from "./ui/dom/modalHandler.js"
import { showAddTaskForm as formHtml } from "./ui/components/Board/addTaskForm.js"
import { initKeyboardShortcuts } from "./ui/dom/keyboardShortcuts.js"
import { showModal, hideModal, setFormValues  } from "./ui/components/Board/modalUI.js"

document.addEventListener('DOMContentLoaded', () => {
  renderBoard();
  setupEventDelegation();

  const modal = document.querySelector('.theMiddleOfTheScreen')
  if (modal) {
    modal.innerHTML = formHtml()
  }

  setupModalHandler()

  const addTaskBtn = document.querySelector('.plus-button')
  if (addTaskBtn) {
    addTaskBtn.addEventListener('click', () => {
      const status = addTaskBtn.dataset.status || 'doing'
      setFormValues(status)
      showModal ()
    });
  }


  initKeyboardShortcuts();
});