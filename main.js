import { renderBoard } from "./ui/components/Board/render.js"
import { setupEventDelegation } from "./ui/dom/eventHandler.js"
import { setupModalHandler } from "./ui/dom/modalHandler.js"
import { showAddTaskForm as formHtml } from "./ui/components/Board/addTaskForm.js"
import { initKeyboardShortcuts } from "./ui/dom/keyboardShortcuts.js"
import { showModal, hideModal, setFormValues  } from "./ui/components/Board/modalUI.js"
import { initDatePicker } from "./ui/components/datePicker.js"
import { initDropdowns } from "./ui/dom/dropDownManger.js"
import { initFilterSort } from "./ui/dom/filterSortHandler.js"

document.addEventListener('DOMContentLoaded', () => {
  renderBoard();
  setupEventDelegation();
  initDropdowns ()

  const modal = document.querySelector('.theMiddleOfTheScreen')
  if (modal) {
    modal.innerHTML = formHtml()
    initDatePicker(modal)
    setupModalHandler ()
    initFilterSort()
  }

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