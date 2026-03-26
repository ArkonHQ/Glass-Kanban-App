import App from "../../../app.js";
import { COLUMNS_CONFIG } from "../../../utils/constants.js";
import { escapeHtml } from '../../../utils/helper.js';
import { renderTaskCardHtml } from './cardRerender.js';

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

export function renderBoard() {
  const container = document.querySelector('#board-container');
  if (!container) return;

  const allTasks = App.filteredTasks;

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

  container.innerHTML = columnsHtml;
}