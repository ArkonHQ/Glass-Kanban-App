import TaskFeatures from "../../../features/tasks/tasks.js";
import { escapeHtml } from '../../../utils/helper.js';
import { renderTaskCardHtml } from './cardRerender.js';

const COLUMNS_CONFIG = [
  {
    status: 'doing',
    cssClass: 'column-in-Progress',
    icon: 'fa-solid fa-spinner',
    displayName: 'Doing',
    countClass: 'doing-count',
  },
  {
    status: 'done',
    cssClass: 'column-Done',
    icon: 'fa-regular fa-circle-check',
    displayName: 'Done',
    countClass: 'done-count',
  },
  {
    status: 'hold',
    cssClass: 'column-Hold',
    icon: 'fa-regular fa-pause-circle',
    displayName: 'Hold',
    countClass: 'hold-count',
  },
];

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

  const columnsData = TaskFeatures.columns;

  const columnsHtml = COLUMNS_CONFIG.map(config => {
    const tasks = columnsData[config.status] || [];
    return renderColumn(config, tasks);
  }).join('');

  container.innerHTML = columnsHtml;
}