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
import { initThemeMenagar, themeToggle, getCurrentTheme } from "./ui/ThemeMenagar.js"; // fixed spelling

document.addEventListener('DOMContentLoaded', () => {
  // 1. Load saved state
  App.loadFromStorage();

  // 2. Initialize theme manager (fixed spelling)
  initThemeMenagar();

  // 3. Initialize global UI components
  initSidebar();
  initDropdowns();
  initKeyboardShortcuts();

  // 4. Initialize global event handlers (delete, status, priority, etc.)
  setupEventDelegation();
  setupPriorityStatusHandler();

  // 5. Initialize modal (shared across pages)
  const modal = document.querySelector('.theMiddleOfTheScreen');
  if (modal) {
    modal.innerHTML = formHtml();
    initDatePicker(modal);
    setupModalHandler();

    // Auto-resize textarea
    const tx = document.querySelector('.input-glass');
    if (tx) {
      tx.addEventListener('input', function () {
        this.style.height = 'auto';
        this.style.height = this.scrollHeight + 'px';
      });
    }
  }

  // 6. Initialize filter/sort (global, not modal-specific)
  initFilterSort();

  // 7. Attach global listeners using event delegation (safer for dynamic views)
  attachGlobalListeners();

  // 8. Initialize navigation LAST – this will render the correct view
  initNavigation();
  const themeToggleSidebar = document.getElementById('themeToggleSidebar');
const themeToggleCompact = document.getElementById('themeToggleCompact');
if (themeToggleSidebar) themeToggleSidebar.addEventListener('click', () => toggleTheme());
if (themeToggleCompact) themeToggleCompact.addEventListener('click', () => toggleTheme());
});

/**
 * Attach global listeners that work across all pages using event delegation.
 * These listeners check the current view before acting to avoid interfering with other pages.
 */
function attachGlobalListeners() {
  // Search input – only apply to board view (schedule has its own search)
  document.addEventListener('input', (e) => {
    const searchInput = e.target.closest('.search-box input');
    if (!searchInput) return;

    // Determine current view (you may need to expose currentView from navigation)
    // For now, check if board container is visible or use App.state.view if you store it
    const boardContainer = document.querySelector('#board-container');
    const isBoardVisible = boardContainer && boardContainer.style.display !== 'none';
    
    if (isBoardVisible) {
      const query = searchInput.value || '';
      App.setFilter('search:' + query);
      renderBoard(); // re-render board with filter
    }
    // Schedule page handles its own search via its manager
  });

  // Add task button – only works on board view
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