import { renderBoard } from "./ui/components/Board/render.js";
import { setupEventDelegation } from "./ui/dom/eventHandler.js";
import { setupModalHandler } from "./ui/dom/modalHandler.js";
import { showAddTaskForm as formHtml } from "./ui/components/Board/addTaskForm.js";
import { initKeyboardShortcuts } from "./ui/dom/keyboardShortcuts.js";
import { showModal, hideModal, setFormValues } from "./ui/components/Board/modalUI.js";
import { initDatePicker } from "./ui/components/datePicker.js";
import { initDropdowns } from "./ui/dom/dropDownManger.js";
import { initFilterSort } from "./ui/dom/filterSortHandler.js";
import { setupPriorityStatusHandler } from "./ui/dom/priorityStatusHandler.js";
import App from "./app.js";
import { initSidebar } from "./ui/bar/SideBar.js";
import { initNavigation } from "./ui/navigation/navigation.js";
import { initThemeMenagar, getCurrentTheme, themeToggle } from "./ui/ThemeMenagar.js"

document.addEventListener('DOMContentLoaded', () => {
 
 
  App.loadFromStorage();
  renderBoard ()
  setupPriorityStatusHandler()
  initThemeMenagar();
  initSidebar();
  initDropdowns();
  initKeyboardShortcuts();
  setupEventDelegation();
  const modal = document.querySelector('.theMiddleOfTheScreen');
  if (modal) {
    modal.innerHTML = formHtml();
    initDatePicker(modal);
    setupModalHandler();

    document.querySelectorAll('.input-glass').forEach(textarea => {
    const autoResize = () => {
      textarea.style.height = 'auto';
      textarea.style.height = textarea.scrollHeight + 'px';
    };
    
    textarea.addEventListener('input', autoResize);
    autoResize(); // Initial resize
  });
}
  initFilterSort()
  attachGlobalListeners()
  initNavigation()

const themeToggleSidebar = document.getElementById('themeToggleSidebar');
const themeToggleCompact = document.getElementById('themeToggleCompact');

if (themeToggleSidebar) {
  themeToggleSidebar.addEventListener('click', () => themeToggle());
}
if (themeToggleCompact) {
  themeToggleCompact.addEventListener('click', () => themeToggle());
}
});

function attachGlobalListeners() {
  document.addEventListener('input', (e) => {
    const searchInput = e.target.closest('.search-box input');
    if (!searchInput) return;
    const boardContainer = document.querySelector('#board-container');
    const isBoardVisible = boardContainer && boardContainer.style.display !== 'none';
    
    if (isBoardVisible) {
      const query = searchInput.value || '';
      App.setFilter('search:' + query);
      renderBoard()
    }
  });


  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.plus-button');
    if (!addBtn) return;

    const boardContainer = document.querySelector('#board-container');
    const isBoardVisible = boardContainer && boardContainer.style.display !== 'none';
    
    if (isBoardVisible) {
      const status = addBtn.dataset.status || 'doing';
      setFormValues(status);
      showModal();
    }
  });
}