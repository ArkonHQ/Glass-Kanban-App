import App from "../../../app.js";
import { COLUMNS_CONFIG } from "../../../utils/constants.js";
import { escapeHtml } from '../../../utils/helper.js';
import { renderTaskCardHtml } from './cardRerender.js';
import { initFilterSort } from "../../dom/filterSortHandler.js";
import { syncFilterSortUI } from "../../dom/filterSortHandler.js";
import { render } from "../../render.js";

function renderColumn(config, tasks) {
  const cardsHtml = tasks.map(renderTaskCardHtml).join('');
  return `
  
    <div class="column ${config.cssClass}" data-status="${config.status}">
      <div class="column-header">
        <div class="header-left">
          <i class="${config.icon}"></i>
          <h2>${escapeHtml(config.displayName)}</h2>
        </div>
        <div class="column-count-badge">
          <span class="column-count ${config.countClass}">${tasks.length}</span>
        </div>
      </div>
      <div class="task-list" data-status="${config.status}">
        ${cardsHtml}
      </div>
    </div>
  `;
}

export function renderHeader() {
  return `
    <div class="app-header">
      <div class="header-glass">
        <div class="search-box">
          <i class="fa-solid fa-search"></i>
          <input type="text" id="searchInputBoard" placeholder="Search tasks...">
        </div>
        <div class="header-divider"></div>

        <div class="dropdown-container filter-dropdown">
          <button class="header-btn filter-btn" id="filterToggleBtn">
            <i class="fa-solid fa-filter"></i>
            <span>Filter</span>
          </button>
          <div class="glass-dropdown" id="filterDropdown">
            <div class="dropdown-header">
              <i class="fa-solid fa-filter"></i>
              <span>Filter tasks</span>
            </div>
            <div class="filter-group">
              <div class="filter-group-title">Priority</div>
              <div class="filter-option priority-low" data-filter="priority:low">
                <i class="fa-solid fa-flag"></i><span class="label">Low</span><span class="check-indicator"></span>
              </div>
              <div class="filter-option priority-medium" data-filter="priority:medium">
                <i class="fa-solid fa-flag"></i><span class="label">Medium</span><span class="check-indicator"></span>
              </div>
              <div class="filter-option priority-high" data-filter="priority:high">
                <i class="fa-solid fa-flag"></i><span class="label">High</span><span class="check-indicator"></span>
              </div>
            </div>
            <div class="filter-group">
              <div class="filter-group-title">Status</div>
              <div class="filter-option status-done" data-filter="status:done">
                <i class="fa-solid fa-circle-check"></i><span class="label">Done</span><span class="check-indicator"></span>
              </div>
              <div class="filter-option status-doing" data-filter="status:doing">
                <i class="fa-solid fa-spinner"></i><span class="label">In progress</span><span class="check-indicator"></span>
              </div>
              <div class="filter-option status-hold" data-filter="status:hold">
                <i class="fa-solid fa-pause"></i><span class="label">Hold</span><span class="check-indicator"></span>
              </div>
            </div>
            <div class="dropdown-divider"></div>
            <div class="dropdown-footer">
              <button class="glass-ghost-btn" id="clearFiltersBtn">Clear</button>
            </div>
          </div>
        </div>

        <div class="dropdown-container sort-dropdown">
          <button class="header-btn sort-btn" id="sortToggleBtn">
            <i class="fa-solid fa-arrow-up-wide-short"></i>
            <span>Sort</span>
          </button>
          <div class="glass-dropdown" id="sortDropdown">
            <div class="dropdown-header">
              <i class="fa-solid fa-arrow-up-wide-short"></i>
              <span>Sort by</span>
            </div>
            <div class="sort-option" data-sort="dueDate:asc">
              <i class="fa-regular fa-calendar"></i><span class="label">Due date (earliest)</span><span class="radio-indicator"></span>
            </div>
            <div class="sort-option" data-sort="dueDate:desc">
              <i class="fa-regular fa-calendar"></i><span class="label">Due date (latest)</span><span class="radio-indicator"></span>
            </div>
            <div class="sort-option" data-sort="priority:highToLow">
              <i class="fa-solid fa-arrow-down-wide-short"></i><span class="label">Priority (high → low)</span><span class="radio-indicator"></span>
            </div>
            <div class="sort-option" data-sort="priority:lowToHigh">
              <i class="fa-solid fa-arrow-up-wide-short"></i><span class="label">Priority (low → high)</span><span class="radio-indicator"></span>
            </div>
            <div class="sort-option" data-sort="title:asc">
              <i class="fa-solid fa-font"></i><span class="label">Title (A-Z)</span><span class="radio-indicator"></span>
            </div>
            <div class="dropdown-divider"></div>
            <div class="dropdown-footer">
              <button class="glass-ghost-btn" id="resetSortBtn">Reset</button>
            </div>
          </div>
        </div>

        <button class="plus-button" data-action="add-task" data-status="doing">
          <i class="fa-solid fa-plus"></i>
          <span>Add Task</span>
        </button>
      </div>
    </div>
  `;
}

export function renderBoard() {
  const container = document.querySelector('#board-container');
  if (!container) return;

  const allTasks = (App.filteredTasks|| App.rawTasks). filter(t => t.status !== 'scheduled')

  const grouped = {};
  for (const task of allTasks) {
    const status = task.status;
    if (!grouped[status]) grouped[status] = [];
    grouped[status].push(task);
  }

  const columnsHtml = COLUMNS_CONFIG.map(config => {
    const tasksForColumn = grouped[config.status] || [];
    return renderColumn(config, tasksForColumn);
  }).join('');

  container.innerHTML = renderHeader() + columnsHtml;
  syncFilterSortUI ()
}

function toggelTheme () {
  const theme = document.documentElement.getAttribute('data-theme') || 'dark'
  const newTheme  = theme === 'dark' ? 'ligh' : 'dark'
  document.documentElement.setAttribute('data-them', newTheme)
  localStorage.setItem ('glass-theme', newTheme)
  showToast (theme === 'dark' ? '☀️ Light mode' : '🌙 Dark mode')
}

function showToast (msg, duration = 1800) {
  let toast = document.querySelector('#toastMsg')
  if (!toast) {
    toast = document.querySelector('div')
    toast.id = 'toastMsg'
    toast.className = 'mac-toast'
    document.body.appendChild (toast)
  }
}