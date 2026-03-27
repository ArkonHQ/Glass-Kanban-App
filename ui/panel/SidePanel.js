import App from "../../app.js";
import { renderBoard } from "../components/Board/render.js";
import {
  escapeHtml,
  getStatusDisplay,
  getPriorityDisplay,
  formatDueInfo,
  formatAgoInfo,
} from "../../utils/helper.js";
import TasksStore from "../../core/store/taskStore.js";

let currentTaskId = null;
let isOpen = false;
let eventsAttached = false;


const panel = document.querySelector("#taskDetailPanel");
const overlay = document.querySelector("#overlay");

export function openSidePanel(taskId) {
  currentTaskId = taskId;
  isOpen = true;
  renderBoard();
  render();
  attachDynamicEvents();
  document.body.style.overflow = "hidden";
}

export function closeSidePanel() {
  isOpen = false;
  render(); 
  document.body.style.overflow = "";
}

function render() {
  const contentContainer = document.querySelector("#panelDynamicContent");
  if (!panel || !contentContainer) return;

  if (!isOpen) {
    panel.classList.remove("open");
    contentContainer.innerHTML = "";
    overlay?.classList.remove("active");
    return;
  }

  const task = App.rawTasks.find((t) => t.id === currentTaskId);
  if (!task) {
    closeSidePanel();
    return;
  }

  panel.classList.add("open");
  overlay?.classList.add("active");

  const escapedTitle = escapeHtml(task.title || "Untitled");
  const statusDisplay = getStatusDisplay(task.status);
  const priorityDisplay = getPriorityDisplay(task.priority);
  const escapedStatus = escapeHtml(statusDisplay);
  const escapedPriority = escapeHtml(priorityDisplay);

  const statusIcon =
    task.status?.toLowerCase() === "done"
      ? "fa-check-circle"
      : task.status?.toLowerCase() === "doing"
      ? "fa-spinner fa-pulse"
      : "fa-circle";
  const priorityIcon =
    task.priority?.toLowerCase() === "high"
      ? "fa-arrow-up"
      : task.priority?.toLowerCase() === "medium"
      ? "fa-equals"
      : "fa-arrow-down";

  let statusClass = "";
  let priorityClass = "";
  const statusRaw = task.status?.toLowerCase();
  if (statusRaw === "done") statusClass = "status-done";
  else if (statusRaw === "doing") statusClass = "status-doing";
  else if (statusRaw === "hold") statusClass = "status-hold";

  const priorityRaw = task.priority?.toLowerCase();
  if (priorityRaw === "high") priorityClass = "priority-high";
  else if (priorityRaw === "medium") priorityClass = "priority-medium";
  else if (priorityRaw === "low") priorityClass = "priority-low";

  const { dueText, dueColor } = formatDueInfo(task.dueDate);
  const escapedDueText = escapeHtml(dueText || "No due date");
  const escapedDueDate = escapeHtml(task.dueDate || "");

  const createdAtInfo = formatAgoInfo(task.createdAt);
  const lastUpdated = formatAgoInfo(task.lastUpdated);
  const escapedDescription = escapeHtml(task.description || "No description provided.");

  const html = `
<div class="sidepanel-panel-title">${escapedTitle}</div>

<div class="sidepanel-ps-row">
  <div class="sidepanel-ps-badge ${statusClass}">
    <i class="fas ${statusIcon}"></i>
    <span>${escapedStatus}</span>
  </div>
  <div class="sidepanel-ps-badge ${priorityClass}">
    <i class="fas ${priorityIcon}"></i>
    <span>${escapedPriority}</span>
  </div>
</div>

<div class="sidepanel-detail-grid">
  <div class="sidepanel-detail-item">
    <div class="sidepanel-detail-label"><i class="fas fa-calendar-alt"></i> Due Date</div>
    <div class="sidepanel-detail-content" style="color: ${dueColor}">${escapedDueText}:  ${escapedDueDate}</div>
  </div>

  <div class="sidepanel-meta-row">
    <div class="sidepanel-meta-chip">
      <span class="label"><i class="far fa-calendar-plus"></i> Created</span>
      <span class="value" style="color: ${createdAtInfo.agoColor}">${createdAtInfo.agoText}</span>
    </div>
    <div class="sidepanel-meta-chip">
      <span class="label"><i class="fas fa-sync-alt"></i> Last Updated</span>
      <span class="value" style="color: ${lastUpdated.agoColor}">${lastUpdated.agoText}</span>
    </div>
  </div>

  <div class="sidepanel-detail-item description">
    <div class="sidepanel-detail-label"><i class="fas fa-align-left"></i> Description</div>
    <div class="sidepanel-detail-content">${escapedDescription}</div>
  </div>
</div>

<div class="sidepanel-delete-container">
  <button id="deleteTaskBtn" class="sidepanel-delete-btn"><i class="fas fa-trash-alt"></i> Delete Task</button>
</div>
  `;

  contentContainer.innerHTML = html;
  panel.classList.remove("open");
  overlay?.classList.remove("active");
  void panel.offsetHeight;
  requestAnimationFrame(() => {
    panel.classList.add("open");
    overlay?.classList.add("active");
  });
}

function attachDynamicEvents() {
  const deleteBtn = document.querySelector("#deleteTaskBtn");
  if (deleteBtn) {
    // Remove any previous listener to avoid duplicates
    deleteBtn.removeEventListener("click", handleDelete);
    deleteBtn.addEventListener("click", handleDelete);
  }
}

async function handleDelete() {
  if (confirm("Are you sure you want to delete this task?")) {
    App.deleteTask(currentTaskId);
    closeSidePanel();
    renderBoard();
  }
}

// Static events attached once on module load
function initStaticEvents() {
  if (eventsAttached) return;
  eventsAttached = true;

  const closeBtn = document.querySelector("#taskDetailPanel .sidepanel-panel-close");
  if (closeBtn) {
    closeBtn.addEventListener("click", closeSidePanel);
  }

  if (overlay) {
    overlay.addEventListener("click", closeSidePanel);
  }
}

// Call once when module loads
initStaticEvents();