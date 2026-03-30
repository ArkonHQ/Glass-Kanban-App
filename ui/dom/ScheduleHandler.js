// ScheduleController.js
import { renderSchedule } from "./pages/Schedule.js";
import { addWeeks, subWeeks, addMonths, subMonths } from 'https://cdn.skypack.dev/date-fns';

let appInstance = null;
let currentMode = 'weekly';
let currentDate = new Date();
let isInitialized = false;

export function initScheduleController(app) {
  appInstance = app;
  
  if (isInitialized) return;
  isInitialized = true;
  
  // Initial render
  refreshSchedule();
  
  // Set up event delegation on the container
  const container = document.querySelector('#schedule-container');
  if (container) {
    container.addEventListener('click', handleContainerClick);
  }
}

function handleContainerClick(e) {
  // View toggle buttons
  const viewBtn = e.target.closest('.view-btn');
  if (viewBtn && viewBtn.dataset.view) {
    e.preventDefault();
    currentMode = viewBtn.dataset.view;
    refreshSchedule();
    return;
  }
  
  // Add task buttons (week view)
  const addBtn = e.target.closest('.add-task-btn');
  if (addBtn && addBtn.dataset.date) {
    e.preventDefault();
    openTaskModal(addBtn.dataset.date);
    return;
  }
  
  // Add task buttons (month view)
  const addMonthBtn = e.target.closest('.add-month-btn');
  if (addMonthBtn && addMonthBtn.dataset.date) {
    e.preventDefault();
    openTaskModal(addMonthBtn.dataset.date);
    return;
  }
  
  // Edit buttons
  const editBtn = e.target.closest('[data-action="edit"]');
  if (editBtn && editBtn.dataset.id) {
    e.preventDefault();
    openTaskModal(null, editBtn.dataset.id);
    return;
  }
  
  // Delete buttons
  const deleteBtn = e.target.closest('[data-action="delete"]');
  if (deleteBtn && deleteBtn.dataset.id) {
    e.preventDefault();
    if (confirm('Delete this task?')) {
      appInstance.deleteTask(deleteBtn.dataset.id);
      refreshSchedule();
    }
    return;
  }
  
  // Navigation buttons
  const prevBtn = e.target.closest('#prevBtn');
  const nextBtn = e.target.closest('#nextBtn');
  const todayBtn = e.target.closest('#todayBtn');
  
  if (prevBtn) {
    e.preventDefault();
    if (currentMode === 'weekly') {
      currentDate = subWeeks(currentDate, 1);
    } else {
      currentDate = subMonths(currentDate, 1);
    }
    refreshSchedule();
    return;
  }
  
  if (nextBtn) {
    e.preventDefault();
    if (currentMode === 'weekly') {
      currentDate = addWeeks(currentDate, 1);
    } else {
      currentDate = addMonths(currentDate, 1);
    }
    refreshSchedule();
    return;
  }
  
  if (todayBtn) {
    e.preventDefault();
    currentDate = new Date();
    refreshSchedule();
    return;
  }
}

function refreshSchedule() {
  const container = document.querySelector('#schedule-container');
  if (!container) return;
  
  const html = renderSchedule(appInstance, currentMode, currentDate);
  container.innerHTML = html;
  
  // Re-initialize drag and drop if needed
  setupDragAndDrop();
}

function setupDragAndDrop() {
  // Check if Sortable is available
  if (typeof Sortable === 'undefined') return;
  
  const taskLists = document.querySelectorAll('.task-list');
  taskLists.forEach(list => {
    // Destroy existing Sortable instance if any
    if (list.sortable) {
      list.sortable.destroy();
    }
    
    // Create new Sortable instance
    list.sortable = new Sortable(list, {
      group: { name: 'tasks', pull: true, revertClone: false },
      animation: 200,
      ghostClass: 'ghost',
      onEnd: (evt) => {
        const card = evt.item;
        const taskId = card.dataset.id;
        const newDate = evt.to.dataset.date;
        const task = appInstance.tasks.find(t => t.id === taskId);
        
        if (task && task.dueDate !== newDate) {
          appInstance.updateTask(taskId, { dueDate: newDate });
          refreshSchedule();
        }
      }
    });
  });
}

function openTaskModal(date, taskId = null) {
  if (taskId) {
    // Edit existing task
    const task = appInstance.tasks.find(t => t.id === taskId);
    if (!task) return;
    
    const newTitle = prompt('Edit task title:', task.title);
    if (newTitle && newTitle.trim()) {
      appInstance.updateTask(taskId, { title: newTitle.trim() });
      refreshSchedule();
    }
  } else if (date) {
    // Add new task
    const newTitle = prompt('Add new task:', '');
    if (newTitle && newTitle.trim()) {
      appInstance.addTask({
        title: newTitle.trim(),
        dueDate: date,
        priority: 'medium',
        status: 'doing'
      });
      refreshSchedule();
    }
  }
}

// Export for external use
export function refreshScheduleView() {
  refreshSchedule();
}

export function getCurrentMode() {
  return currentMode;
}

export function getCurrentDate() {
  return currentDate;
}