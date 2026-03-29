import { renderBoard } from "./ui/components/Board/render.js"
import { setupEventDelegation } from "./ui/dom/eventHandler.js"
import { setupModalHandler } from "./ui/dom/modalHandler.js"
import { showAddTaskForm as formHtml } from "./ui/components/Board/addTaskForm.js"
import { initKeyboardShortcuts } from "./ui/dom/keyboardShortcuts.js"
import { showModal, hideModal, setFormValues  } from "./ui/components/Board/modalUI.js"
import { initDatePicker } from "./ui/components/datePicker.js"
import { initDropdowns } from "./ui/dom/dropDownManger.js"
import { initFilterSort } from "./ui/dom/filterSortHandler.js"
import { setupPriorityStatusHandler } from "./ui/dom/priorityStatusHanler.js"
import { clear } from "./services/storageServices.js"
import App from "./app.js"
import { initSidebar } from "./ui/bar/SideBar.js"
import { initNavigation } from "./ui/navigation/navigation.js"



document.addEventListener('DOMContentLoaded', () => {
  App.loadFromStorage ()
  renderBoard();
  setupPriorityStatusHandler()
  setupEventDelegation();
  initDropdowns ()
  initSidebar ()

  
  const modal = document.querySelector('.theMiddleOfTheScreen')
  if (modal) {
    modal.innerHTML = formHtml()
    initDatePicker(modal)
    setupModalHandler ()
    initFilterSort()
    
    const tx = document.querySelector('.input-glass');
    tx.addEventListener('input', function () {
      this.style.height = 'auto';
      this.style.height = (this.scrollHeight) + 'px';
      
    });
  }

  const searchInput = document.querySelector('.search-box')
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value || '';
      App.setFilter('search:' + query);
      renderBoard();
    });
  }

  const addTaskBtn = document.querySelector('.plus-button')
  if (addTaskBtn) {
    addTaskBtn.addEventListener('click', () => {
      const status = addTaskBtn.dataset.status || 'doing'
      setFormValues(status)
      showModal ()
    });
  }
  initNavigation ()
  initKeyboardShortcuts();
});

