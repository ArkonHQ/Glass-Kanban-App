import App from "../../app.js";
import { escapeHtml, formatAgoInfo } from "../../utils/helper.js";

let archiveSearch = '';
let archivePriority = null;
let searchTimeout = null;
let shouldFocusSearch = false;

const archiveContainer = document.querySelector('#archive-container');

export function archiveRender() {
  if (!archiveContainer) return;

  let archivedTasks = App.getArchivedTask();

  if (archivePriority) {
    archivedTasks = archivedTasks.filter(task => task.priority === archivePriority);
  }
  if (archiveSearch) {
    const lower = archiveSearch.toLowerCase();
    archivedTasks = archivedTasks.filter(task =>
      task.title?.toLowerCase().includes(lower) ||
      task.description?.toLowerCase().includes(lower)
    );
  }

  const html = `
    <div class="app-header">
      <div class="header-glass">
        <div class="search-box">
          <i class="fas fa-search"></i>
          <input type="text" id="archiveSearchInput" placeholder="Search archived tasks..." value="${escapeHtml(archiveSearch)}">
        </div>
      </div>
    </div>
    <div class="archive-header">
      <div class="archive-title">
        <h1><i class="fas fa-archive"></i> Archive</h1>
        <p>Restore or permanently delete archived tasks</p>
      </div>
    </div>
    <div class="batch-actions">
      <button id="restoreSelectedBtn" class="action-btn restore-btn"><i class="fas fa-arrow-rotate-left"></i><span>Restore selected</span></button>
      <button id="deleteSelectedBtn" class="action-btn delete-btn"><i class="fas fa-trash-can"></i><span>Delete selected</span></button>
    </div>
    <div class="archive-controls" style="margin-bottom: 1.5rem;">
      <div class="custom-dropdown" id="archivePriorityDropdown">
        <div class="dropdown-trigger"><i class="fas fa-filter"></i><span id="selectedPriorityLabel">${getPriorityLabel(archivePriority)}</span><i class="fas fa-chevron-down"></i></div>
        <div class="dropdown-menu">
          <div class="dropdown-item" data-priority="all"><i class="fas fa-tag"></i> All priorities</div>
          <div class="dropdown-item" data-priority="high"><i class="fas fa-bolt"></i> High</div>
          <div class="dropdown-item" data-priority="medium"><i class="fas fa-chart-line"></i> Medium</div>
          <div class="dropdown-item" data-priority="low"><i class="fas fa-leaf"></i> Low</div>
        </div>
      </div>
    </div>
    ${archiveList(archivedTasks)}
  `;

  archiveContainer.innerHTML = html;
  attachArchiveEvents();
  if (shouldFocusSearch) {
    const searchInput = archiveContainer.querySelector('#archiveSearchInput');
    if (searchInput) searchInput.focus();
    shouldFocusSearch = false;
  }
}

function getPriorityLabel(priority) {
  if (!priority) return 'All priorities';
  return priority.charAt(0).toUpperCase() + priority.slice(1);
}

function archiveList(tasks) {
  if (!tasks.length) {
    return `<div class="empty-archive-tasks"><i class="fas fa-archive"></i><p>No archived tasks yet...</p></div>`;
  }
  return `<div class="archive-list">${tasks.map(task => archiveItem(task)).join('')}</div>`;
}

function archiveItem(task) {
  const isChecked = App.selectedArchive.has(task.id);
  const priorityClass = `priority-${task.priority}`;
  return `
    <div class="archive-card">
      <input type="checkbox" class="archive-checkbox" data-id="${task.id}" ${isChecked ? 'checked' : ''}>
      <div class="archive-title">${escapeHtml(task.title)}</div>
      <div class="archive-desc">${escapeHtml(task.description || 'No description')}</div>
      <div class="archive-meta">
        <span class="priority-badge ${priorityClass}">${task.priority}</span>
        <span class="archive-date"><i class="far fa-calendar-alt"></i> ${formatAgoInfo(task.createdAt).agoText}</span>
      </div>
      <div class="card-actions">
        <button class="icon-btn restore" data-id="${task.id}"><i class="fas fa-arrow-rotate-left"></i> Restore</button>
        <button class="icon-btn delete" data-id="${task.id}"><i class="fas fa-trash-can"></i> Delete</button>
      </div>
    </div>
  `;
}

function attachArchiveEvents() {
  if (!archiveContainer) return;

  // Remove old listeners to avoid duplicates
  const oldHandler = archiveContainer._clickHandler;
  if (oldHandler) archiveContainer.removeEventListener('click', oldHandler);
  const oldInputHandler = archiveContainer._inputHandler;
  if (oldInputHandler) archiveContainer.removeEventListener('input', oldInputHandler);

  const clickHandler = (e) => {
    const restoreBtn = e.target.closest('.restore');
    if (restoreBtn) {
      const id = parseInt(restoreBtn.dataset.id);
      App.restoreTask(id);
      archiveRender();
      return;
    }
    const deleteBtn = e.target.closest('.delete');
    if (deleteBtn) {
      const id = parseInt(deleteBtn.dataset.id);
      App.deleteTask(id);
      archiveRender();
      return;
    }
    if (e.target.id === 'restoreSelectedBtn') {
      App.restoreSelectedArchive();
      archiveRender();
      return;
    }
    if (e.target.id === 'deleteSelectedBtn') {
      App.deleteSelectedArchive();
      archiveRender();
      return;
    }
    const checkbox = e.target.closest('.archive-checkbox');
    if (checkbox) {
      const id = parseInt(checkbox.dataset.id);
      if (checkbox.checked) App.selectedTask(id);
      else App.deselectTask(id);
      return;
    }
    const trigger = e.target.closest('#archivePriorityDropdown .dropdown-trigger');
    if (trigger) {
      e.stopPropagation();
      const menu = archiveContainer.querySelector('#archivePriorityDropdown .dropdown-menu');
      if (menu) menu.classList.toggle('open');
      return;
    }
    const dropdownItem = e.target.closest('.dropdown-item');
    if (dropdownItem && dropdownItem.dataset.priority) {
      e.stopPropagation();
      const priority = dropdownItem.dataset.priority;
      archivePriority = priority === 'all' ? null : priority;
      archiveRender();
      const menu = archiveContainer.querySelector('#archivePriorityDropdown .dropdown-menu');
      if (menu) menu.classList.remove('open');
    }
  };

  const inputHandler = (e) => {
    if (e.target.id === 'archiveSearchInput') {
      if (searchTimeout) clearTimeout(searchTimeout);
      archiveSearch = e.target.value;
      searchTimeout = setTimeout(() => {
        shouldFocusSearch = true;
        archiveRender();
      }, 300);
    }
  };

  archiveContainer._clickHandler = clickHandler;
  archiveContainer._inputHandler = inputHandler;
  archiveContainer.addEventListener('click', clickHandler);
  archiveContainer.addEventListener('input', inputHandler);
}

export function initArchiveEvents() {
  attachArchiveEvents();
}