import { renderBoard } from "../components/Board/render.js";
import { archiveRender, initArchiveEvents } from "../pages/ArchivePage.js";
import App from "../../app.js";
import { saveSidebarStatee, loadSidebarState } from "../../services/storageServices.js";

export function initNavigation() {
  const sidebarItems = document.querySelectorAll('.sidebar-item[data-page]');
  const boardContainer = document.querySelector('.columns');
  const archiveContainer = document.querySelector('.page-content');

  // If both containers are missing, warn and exit
  if (!boardContainer && !archiveContainer) {
    console.warn('Containers not found for navigation');
    return;
  }

  // Store original display values (if containers exist)
  const boardOriginalDisplay = boardContainer ? getComputedStyle(boardContainer).display : '';
  const archiveOriginalDisplay = archiveContainer ? getComputedStyle(archiveContainer).display : '';

  /**
   * Switches the visible view and updates the active sidebar item.
   * @param {string} view - 'board' or 'archive'
   * @param {Element} activeItem - The clicked sidebar item to mark as active
   */
  function switchView(view, activeItem) {
    // Update active class on sidebar items
    if (activeItem) {
      sidebarItems.forEach(item => item.classList.remove('active'));
      activeItem.classList.add('active');
    }

    // Toggle container visibility and call the appropriate render function
    if (view === 'board') {
      if (archiveContainer) archiveContainer.style.display = 'none';
      if (boardContainer) boardContainer.style.display = boardOriginalDisplay;
      if (typeof renderBoard === 'function') renderBoard();
      saveSidebarStatee ()
    } else if (view === 'archive') {
      if (boardContainer) boardContainer.style.display = 'none';
      if (archiveContainer) archiveContainer.style.display = archiveOriginalDisplay;
      if (typeof archiveRender === 'function') archiveRender();
      saveSidebarStatee ()
    }
  }

  // Attach click handlers to sidebar items
  sidebarItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const view = item.dataset.page;
      if (view) {
        switchView(view, item);
      }
    });
  });

  initArchiveEvents();
}