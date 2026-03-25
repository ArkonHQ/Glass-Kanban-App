import App from "../../app.js" 
import { renderBoard } from "../components/Board/render.js" 
import {
  escapeHtml,
  getStatusDisplay,
  getPriorityDisplay,
  formatDueInfo,
  formatAgoInfo,
} from "../../utils/helper.js" 
import TasksStore from "../../core/store/taskStore.js"

let currentTaskId = null 
let isOpen = false 

export function openSidePanel(taskId) {
  currentTaskId = taskId 
  isOpen = true 
  renderBoard()     
  render()            
  attachEvents()       
  document.body.style.overflow = 'hidden' 
}

export function closeSidePanel() {
  isOpen = false 
  render() 
  document.body.style.overflow = '' 
}

function render() {
  const panel = document.querySelector("#taskDetailPanel") 
  const contentContainer = document.querySelector("#panelDynamicContent") 

  if (!panel || !contentContainer) return 

  if (!isOpen) {
    panel.classList.remove("open") 
    contentContainer.innerHTML = "" 
    document.getElementById("overlay")?.classList.remove("active") 
    return 
  }

  const task = App.rawTasks.find(t => t.id === currentTaskId) 
  if (!task) {
    closeSidePanel() 
    return 
  }

  panel.classList.add("open") 
  document.getElementById("overlay")?.classList.add("active") 

  const escapedTitle = escapeHtml(task.title || "Untitled") 
  const statusDisplay = getStatusDisplay(task.status) 
  const priorityDisplay = getPriorityDisplay(task.priority) 
  const escapedStatus = escapeHtml(statusDisplay) 
  const escapedPriority = escapeHtml(priorityDisplay) 

  const statusIcon = task.status?.toLowerCase() === "done" ? "fa-check-circle" :
                     task.status?.toLowerCase() === "doing" ? "fa-spinner fa-pulse" : "fa-circle" 
  const priorityIcon = task.priority?.toLowerCase() === "high" ? "fa-arrow-up" :
                       task.priority?.toLowerCase() === "medium" ? "fa-equals" : "fa-arrow-down" 


  let statusClass = "" 
  let priorityClass = "" 
  const statusRaw = task.status?.toLowerCase() 
  if (statusRaw === "done") statusClass = "status-done" 
  else if (statusRaw === "doing") statusClass = "status-doing" 
  else if (statusRaw === "hold") statusClass = "status-hold" 

  const priorityRaw = task.priority?.toLowerCase() 
  if (priorityRaw === "high") priorityClass = "priority-high" 
  else if (priorityRaw === "medium") priorityClass = "priority-medium" 
  else if (priorityRaw === "low") priorityClass = "priority-low" 

  const { dueText, dueColor } = formatDueInfo(task.dueDate)
  const escapedDueText = escapeHtml(dueText || "No due date") 
  const escapedDueDate = escapeHtml(task.dueDate || '');

  const createdAtInfo = formatAgoInfo(task.createdAt)

  const lastUpdated = formatAgoInfo(task.lastUpdated) 

  const escapedDescription = escapeHtml(task.description || "No description provided.") 

  const html = `
    <div class="panel-title">${escapedTitle}</div>

    <div class="ps-row">
      <div class="ps-badge ${statusClass}">
        <i class="fas ${statusIcon}"></i>
        <span>${escapedStatus}</span>
      </div>
      <div class="ps-badge ${priorityClass}">
        <i class="fas ${priorityIcon}"></i>
        <span>${escapedPriority}</span>
      </div>
    </div>

    <div class="detail-grid">
      <div class="detail-item">
        <div class="detail-label"><i class="fas fa-calendar-alt"></i> Due Date</div>
        <div class="detail-content" style="color: ${dueColor}">${escapedDueText}:  ${escapedDueDate}</div>
      </div>

      <div class="meta-row">
        <div class="meta-chip">
          <span class="label"><i class="far fa-calendar-plus"></i> Created</span>
          <span class="value" style="color: ${createdAtInfo.agoColor}">${(createdAtInfo.agoText)}</span>
        </div>
        <div class="meta-chip">
          <span class="label"><i class="fas fa-sync-alt"></i> Last Updated</span>
          <span class="value" style="color: ${lastUpdated.agoColor}">${lastUpdated.agoText}</span>
        </div>
      </div>

      <div class="detail-item description">
        <div class="detail-label"><i class="fas fa-align-left"></i> Description</div>
        <div class="detail-content">${escapedDescription}</div>
      </div>
    </div>

    <div class="delete-container">
      <button id="deleteTaskBtn" class="delete-btn"><i class="fas fa-trash-alt"></i> Delete Task</button>
    </div>
  ` 

  contentContainer.innerHTML = html 
  panel.classList.remove("open") 
  if (overlay) overlay.classList.remove("active") 

  void panel.offsetHeight 

  requestAnimationFrame(() => {
    panel.classList.add("open") 
    overlay?.classList.add("active") 
  }) 
}

function attachEvents() {
  const closeBtn = document.querySelector("#taskDetailPanel .panel-close") 
  const deleteBtn = document.querySelector("#deleteTaskBtn") 
  const outside = document.querySelector('#overlay')
  
  if (outside) {
    outside.addEventListener('click', closeSidePanel)
  }
  if (closeBtn) {
    closeBtn.addEventListener("click", closeSidePanel) 
  }

  if (deleteBtn) {
    deleteBtn.addEventListener("click", async () => {
      if (confirm("Are you sure you want to delete this task?")) {
        App.deleteTask(currentTaskId) 
        closeSidePanel() 
        renderBoard() 
      }
    }) 
  }
}