import { renderSchedule } from "./pages/Schedule.js";
import { addWeeks, subWeeks, addMonths, subMonths } from 'https://cdn.skypack.dev/date-fns';
import App from "../app.js";

let currentMode = 'weekly';
let currentDate = new Date();
let appInstance = null;
let searchTerm = '';


function deleteTask(id) {
  if (!appInstance) return null;
  
  console.log('Deleting task:', id);
  
  appInstance.deleteTask(id);
  
  
  return id;
}

export function initScheduleManager(app) {
  appInstance = app;
  updateScheduleView();
  attachEventDelegation();
  attachSearchListener();
}

function attachSearchListener() {
  const searchInput = document.querySelector('#schedule-container .search-box input');
  if (!searchInput) return;

  searchInput.addEventListener('input', (e) => {
    searchTerm = e.target.value.toLowerCase();
    updateScheduleView();
  });
}

function attachEventDelegation() {
  const container = document.querySelector('#schedule-container');
  if (!container) return;

  if (container._listener) {
    container.removeEventListener('click', container._listener);
  }

  container._listener = (e) => handleContainerClick(e);
  container.addEventListener('click', container._listener);
}

function handleContainerClick(e) {
  const viewBtn = e.target.closest('.view-btn');
  if (viewBtn && viewBtn.dataset.view) {
    currentMode = viewBtn.dataset.view === 'week' ? 'weekly' : 'monthly';
    updateScheduleView();
    return;
  }

  // Add task button (week view)
  const addBtn = e.target.closest('.add-task-btn');
  if (addBtn && addBtn.dataset.date) {
    openTaskModal(addBtn.dataset.date);
    return;
  }

  // Add task button (month view)
  const addMonthBtn = e.target.closest('.add-month-btn');
  if (addMonthBtn && addMonthBtn.dataset.date) {

    openTaskModal(addMonthBtn.dataset.date);
    return;
  }

  // Edit task
  const editIcon = e.target.closest('[data-action="edit"]');
  if (editIcon && editIcon.dataset.id) {
    openTaskModal(null, editIcon.dataset.id);
    return;
  }

  // Delete task
  const deleteIcon = e.target.closest('[data-action="delete"]');
  if (deleteIcon && deleteIcon.dataset.id) {
    if (confirm('Delete this task?')) {
      console.log('Delete button clicked for ID:', deleteIcon.dataset.id);
      deleteTask(deleteIcon.dataset.id);
    }
    return;
  }

  

  // Navigation buttons
  const prevBtn = e.target.closest('#prevBtn');
  const nextBtn = e.target.closest('#nextBtn');
  const todayBtn = e.target.closest('#todayBtn');

  if (prevBtn) {
    if (currentMode === 'weekly') {
      currentDate = subWeeks(currentDate, 1);
    } else {
      currentDate = subMonths(currentDate, 1);
    }
    updateScheduleView();
  }

  if (nextBtn) {
    if (currentMode === 'weekly') {
      currentDate = addWeeks(currentDate, 1);
    } else {
      currentDate = addMonths(currentDate, 1);
    }
    updateScheduleView();
  }

  if (todayBtn) {
    currentDate = new Date();
    updateScheduleView();
  }
}

function updateScheduleView() {
  const container = document.querySelector('#schedule-container');
  if (!container) return;

  // IMPORTANT: Get tasks directly from the app, don't try to manipulate them
  let tasks = [];
  
  // Use the app's rawTasks getter - this should reflect the current state after deletion
  if (appInstance && appInstance.rawTasks) {
    tasks = appInstance.rawTasks
    console.log('Tasks from app:', tasks.length);
  }
  
  // Apply search filter if needed
  if (searchTerm) {
    tasks = tasks.filter(t => t.title && t.title.toLowerCase().includes(searchTerm));
  }

  // Pass the tasks to renderSchedule
  const html = renderSchedule({
    ...appInstance,
    tasks: tasks  // Pass the current tasks
  }, currentMode, currentDate);
  
  container.innerHTML = html;
  setupSortable();
  attachSearchListener();
}

function setupSortable() {
  if (typeof Sortable === 'undefined') {
    console.warn('SortableJS not loaded');
    return;
  }

  const taskLists = document.querySelectorAll('#schedule-container .task-list');
  
  taskLists.forEach(list => {
    if (list.sortable) list.sortable.destroy();

    new Sortable(list, {
      group: { name: 'tasks', pull: true, revertClone: false },
      animation: 200,
      ghostClass: 'ghost',
      onEnd: (evt) => {
        // Remove highlight from all containers
        document.querySelectorAll('.drag-over').forEach(el => {
          el.classList.remove('drag-over');
        });
        
        const taskId = evt.item.dataset.id;
        const newDate = evt.to.dataset.date;
        const task = appInstance.rawTasks?.find(t => t.id === taskId);
        
        if (task && task.dueDate !== newDate) {
          appInstance.updateTask(taskId, { dueDate: newDate });
          updateScheduleView();
        }
      },
      // Custom events for hover highlight
      onMove: (evt) => {
        // Remove highlight from all containers first
        document.querySelectorAll('.drag-over').forEach(el => {
          el.classList.remove('drag-over');
        });
        
        // Add highlight to the target container
        const targetList = evt.to;
        const targetContainer = targetList.closest('.day-col') || targetList.closest('.month-day-cell');
        if (targetContainer) {
          targetContainer.classList.add('drag-over');
        }
      }
    });
  });
}
function openTaskModal(date, taskId = null) {
  const modal = document.getElementById('eventModal');
  const titleInput = document.getElementById('eventTitle');
  const dateInput = document.getElementById('eventDate');
  const prioritySelect = document.getElementById('eventPriority');

  if (!modal) {
    console.error('Modal not found in DOM');
    return;
  }

  if (taskId) {
    // Edit mode
    const task = appInstance.tasks.find(t => t.id === taskId);
    if (!task) return;

    titleInput.value = task.title;
    dateInput.value = task.dueDate || '';
    prioritySelect.value = task.priority || 'medium';

    modal.classList.add('active');

    // Save button handler for edit
    const saveBtn = document.getElementById('saveEvent');
    const newSaveHandler = () => {
      const newTitle = titleInput.value.trim();
      const newDate = dateInput.value;
      const newPriority = prioritySelect.value;

      if (newTitle) {
        appInstance.updateTask(taskId, {
          title: newTitle,
          dueDate: newDate,
          priority: newPriority
        });
        updateScheduleView();
      }
      modal.classList.remove('active');
      saveBtn.removeEventListener('click', newSaveHandler);
    };
    saveBtn.removeEventListener('click', saveBtn._currentHandler);
    saveBtn._currentHandler = newSaveHandler;
    saveBtn.addEventListener('click', newSaveHandler);

  } else if (date) {
    titleInput.value = '';
    dateInput.value = date;
    prioritySelect.value = 'medium';

    modal.classList.add('active');

    const saveBtn = document.getElementById('saveEvent');
    const newSaveHandler = () => {
      const newTitle = titleInput.value.trim();
      const newDate = dateInput.value;
      const newPriority = prioritySelect.value;

      if (newTitle) {
        appInstance.addTask({
          title: newTitle,
          dueDate: newDate,
          priority: newPriority,
          status: 'scheduled',
          type: 'event'
        });
        console.log('Task added:', { title: newTitle, dueDate: newDate, priority: newPriority , status: 'scheduled'});
        updateScheduleView();
      }
      modal.classList.remove('active');
      saveBtn.removeEventListener('click', newSaveHandler);
    };
    saveBtn.removeEventListener('click', saveBtn._currentHandler);
    saveBtn._currentHandler = newSaveHandler;
    saveBtn.addEventListener('click', newSaveHandler);
  }

  // Cancel button handler
  const cancelBtn = document.getElementById('cancelModal');
  const cancelHandler = () => {
    modal.classList.remove('active');
  };
  cancelBtn.removeEventListener('click', cancelBtn._cancelHandler);
  cancelBtn._cancelHandler = cancelHandler;
  cancelBtn.addEventListener('click', cancelHandler);

  // Close modal when clicking outside
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });
}



export function refreshSchedule() {
  updateScheduleView();
}
export { currentDate, currentMode }