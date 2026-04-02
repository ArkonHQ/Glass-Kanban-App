import App from '../../../app.js';
import { escapeHtml, formatDueInfo, getStatusDisplay, getStatusIconColor, getPriorityDisplay, getPriorityIconColor } from '../../../utils/helper.js';


export function renderTaskCardHtml(task) {
  const escapedTitle = escapeHtml(task.title);
  const escapedDueDate = escapeHtml(task.dueDate || '');
  const dueInfo = formatDueInfo(task.dueDate);
  const dueColor = dueInfo.dueColor;
  const escapedDueText = escapeHtml(dueInfo.dueText);

  const statusDisplay = getStatusDisplay(task.status);
  const escapedStatusDisplay = escapeHtml(statusDisplay);
  const statusIconColor = getStatusIconColor(task.status);
  const escapedStatus = escapeHtml(task.status);

  const priorityDisplay = getPriorityDisplay(task.priority);
  const escapedPriorityDisplay = escapeHtml(priorityDisplay);
  const priorityColor = getPriorityIconColor(task.priority);
  const escapedDescription = escapeHtml(task.description || "...") 
  const escapedPriority = escapeHtml(task.priority || 'medium');
  const escapedPriorityLower = escapeHtml((task.priority || 'medium').toLowerCase());

  return ` <div class="card" data-id="${(task.id)}" data-status="${escapedStatus}" data-priority="${escapedPriorityLower}">
  <div class="options-btn" title="options">
    <i class="fa-solid fa-ellipsis-vertical"></i>
  </div>
  <div class="options-dropdown">
    <div class="dropdown-item" data-action="edit">
      <i class="fa-regular fa-pen-to-square"></i>
      <span>Edit</span>
    </div>
    <div class="dropdown-item" data-action="duplicate">
      <i class="fa-regular fa-copy"></i>
      <span>Duplicate</span>
    </div>
    <div class="dropdown-item" data-action="archive">
      <i class="fas fa-archive"></i>
      <span>Archive</span>
    </div>
    <div class="dropdown-item" data-action="details">
      <i class="fa-regular fa-eye"></i>
      <span>Open Details</span>
    </div>
  </div>
  <div class="delBtn" title="delete" data-action="delete">
    <i class="fa-regular fa-circle-xmark"></i>
  </div>
  <div class="title-display">
    ${escapedTitle}
  </div>
  <div class="card-description">
    ${escapedDescription}
  </div>
  <div class="due-info">
    <i class="fa-regular fa-calendar" style="color: ${dueColor}"></i>
    <span class="due-date" style="color: ${dueColor}">Due ${escapedDueDate}</span>
    <span class="remaining ${dueInfo.dueClass || ''}" style="color: ${dueColor}">${escapedDueText}</span>
  </div>
  <div class="card-actions">
    <div class="action-wrapper" tabindex="0">
      <button class="action-btn status-btn" data-status="${escapedStatus}">
        <i class="fa-regular fa-clock" style="color: ${statusIconColor}"></i>
        <span>${escapedStatusDisplay}</span>
        <i class="fa-solid fa-chevron-down" style="font-size: 0.8rem; opacity: 0.7;"></i>
      </button>
      <div class="status-dropdown">
        <div class="dropdown-item status-item" data-action="status" data-value="done">
          <i class="fa-regular fa-circle-check"></i>
          <span>Done</span>
        </div>
        <div class="dropdown-item status-item" data-action="status" data-value="doing">
          <i class="fa-regular fa-clock"></i>
          <span>Doing</span>
        </div>
        <div class="dropdown-item status-item" data-action="status" data-value="hold">
          <i class="fa-regular fa-pause-circle"></i>
          <span>Hold</span>
        </div>
      </div>
    </div>
    <div class="action-wrapper" tabindex="0">
      <button class="action-btn priority-btn" data-priority="${escapedPriorityLower}">
        <i class="fa-solid fa-flag" style="color: ${priorityColor}"></i>
        <span>${escapedPriorityDisplay}</span>
        <i class="fa-solid fa-chevron-down" style="font-size: 0.8rem; opacity: 0.7;"></i>
      </button>
      <div class="priority-dropdown">
        <div class="dropdown-item priority-item" data-action="priority" data-value="low">
          <i class="fa-solid fa-flag"></i>
          <span>Low</span>
        </div>
        <div class="dropdown-item priority-item" data-action="priority" data-value="medium">
          <i class="fa-solid fa-flag"></i>
          <span>Medium</span>
        </div>
        <div class="dropdown-item priority-item" data-action="priority" data-value="high">
          <i class="fa-solid fa-flag"></i>
          <span>High</span>
        </div>
      </div>
    </div>
  </div>
</div>`
}


export function createTaskCard(task) {
  const html = renderTaskCardHtml(task);
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = html;
  return tempDiv.firstElementChild;
}