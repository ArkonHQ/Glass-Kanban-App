import { renderBoard } from "../components/Board/render.js";
import { archiveRender, initArchiveEvents } from "../pages/ArchivePage.js";
import App from "../../app.js";
import { renderAnalytics } from "../pages/Analytics.js";
import { initScheduleManager } from "../pages/Schedule.js";
import { renderProfile } from "../pages/Profile.js";
import { initProfileManager } from "../ProfileManeger.js";

// Key for localStorage
const CURRENT_VIEW_KEY = 'kanban_current_view';

function saveCurrentView(view) {
  localStorage.setItem(CURRENT_VIEW_KEY, view);
}

function loadCurrentView() {
  return localStorage.getItem(CURRENT_VIEW_KEY);
}

export function initNavigation() {
  const sidebarItems = document.querySelectorAll('.sidebar-item[data-page]');
  const boardContainer = document.querySelector('#board-container');
  const archiveContainer = document.querySelector('#archive-container');
  const analyticsContainer = document.querySelector('#analytics-container');
  const scheduleContainer = document.querySelector('#schedule-container');
  const profileContainer = document.querySelector('#profileView');
  const pageContent = document.querySelector('#page-content');

  if (!boardContainer && !archiveContainer && !analyticsContainer && !scheduleContainer && !profileContainer) {
    console.warn('Containers not found for navigation');
    return;
  }

  // Store original display values
  const boardDisplay = 'flex';
  const archiveDisplay = 'block';
  const analyticsDisplay = 'block';
  const scheduleDisplay = 'block';
  const profileDisplay = 'block'
  /**
   * Switches the visible view and updates the active sidebar item.
   * @param {string} view - 'board', 'archive', 'analytics', or 'schedule'
   * @param {Element} activeItem - The clicked sidebar item to mark as active
   * @param {boolean} skipSave - Skip saving to localStorage (for initial load)
   */
  function switchView(view, activeItem, skipSave = false) {
    // Update active class on sidebar items
    if (activeItem) {
      sidebarItems.forEach(item => item.classList.remove('active'));
      activeItem.classList.add('active');
    }

    // Hide all containers
    if (boardContainer) boardContainer.style.display = 'none';
    if (archiveContainer) archiveContainer.style.display = 'none';
    if (analyticsContainer) analyticsContainer.style.display = 'none';
    if (scheduleContainer) scheduleContainer.style.display = 'none';
    if (profileContainer) profileContainer.style.display ='none'

    // Show selected view
    if (view === 'board') {
      if (boardContainer) {
        boardContainer.style.display = boardDisplay;
        if (typeof renderBoard === 'function') {
          renderBoard();
        }
      }
    } else if (view === 'archive') {
      if (archiveContainer) {
        archiveContainer.style.display = archiveDisplay;
        if (typeof archiveRender === 'function') {
          archiveRender();
        }
        if (typeof initArchiveEvents === 'function') {
          initArchiveEvents();
        }
      }
    } else if (view === 'analytics') {
      if (analyticsContainer) {
        analyticsContainer.style.display = analyticsDisplay;
        if (typeof renderAnalytics === 'function') {
          renderAnalytics();
        }
      }
    } else if (view === 'schedule') {
      if (scheduleContainer) {
        scheduleContainer.style.display = scheduleDisplay;
        if (typeof initScheduleManager === 'function') {
          initScheduleManager(App);
        }
      }
    } else if (view === 'profile') {
  console.log('✅ Profile case entered');
  
  // Hide all other containers
  if (pageContent) pageContent.style.display = 'none';
  if (boardContainer) boardContainer.style.display = 'none';
  if (archiveContainer) archiveContainer.style.display = 'none';
  if (analyticsContainer) analyticsContainer.style.display = 'none';
  if (scheduleContainer) scheduleContainer.style.display = 'none';
  
  // Show profile container
  if (profileContainer) {
    profileContainer.style.display = 'block';
    profileContainer.innerHTML = renderProfile(App);
    initProfileManager(); // This will attach events
  }
}
  


    // Save the current view state (unless it's initial load and we're restoring)
    if (!skipSave) {
      saveCurrentView(view);
    }
  }
  
  // Attach click handlers to sidebar items
  sidebarItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const view = item.dataset.page;
      if (view && (view === 'board' || view === 'archive' || view === 'analytics' || view === 'schedule'|| view === 'profile')) {
        switchView(view, item);
      }
    });
  });
  
  // Load saved view on page load
  const savedView = loadCurrentView();
  if (savedView) {
    const savedItem = Array.from(sidebarItems).find(item => item.dataset.page === savedView);
    if (savedItem) {
      switchView(savedView, savedItem, true); // skipSave = true because we're loading from storage
    } else {
      // Default to board if saved view doesn't exist
      const boardItem = Array.from(sidebarItems).find(item => item.dataset.page === 'board');
      if (boardItem) {
        switchView('board', boardItem, true);
      }
    }
  } else {
    // Default to board if no saved view
    const boardItem = Array.from(sidebarItems).find(item => item.dataset.page === 'board');
    if (boardItem) {
      switchView('board', boardItem, true);
    }
  }
}
