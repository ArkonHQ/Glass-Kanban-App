import { format, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, getDate, getMonth, addWeeks, subWeeks, addMonths, subMonths } from 'https://cdn.skypack.dev/date-fns'
import { escapeHtml } from '../../utils/helper.js'

let currentMode = 'weekly' 
let currentDate = new Date() 
let appInstance = null 
let searchTerm = '' 

function formatYMD(date) {
  return format(date, 'yyyy-MM-dd')
}

function formatDisplay(date) {
  return format(date, 'MMM d')
}

function renderTaskCard(task) {
  const priorityClass = `priority-${task.priority}`
  const statusClass = `status-${task.status}`
  const statusIcon = task.status === 'done' ? 'fa-check-circle' : 
                     (task.status === 'doing' ? 'fa-sync-alt' : 'fa-pause-circle')
  const borderColor = task.priority === 'high' ? '#ff8a8a' : 
                     (task.priority === 'medium' ? '#ffd966' : '#63e6be') 

  return `<div class="schedule-card" data-id="${task.id}" style="border-left-color: ${borderColor}">
      <div class="card-title">${escapeHtml(task.title)}</div>
      <div class="card-meta">
        <span class="card-badge ${priorityClass}"><i class="fas fa-flag"></i> ${task.priority}</span>
        <span class="card-badge ${statusClass}"><i class="fas ${statusIcon}"></i> ${task.status}</span>
      </div>
      <div class="card-actions">
        <i class="fas fa-pen" data-action="edit" data-id="${task.id}"></i>
        <i class="fas fa-trash-can" data-action="delete" data-id="${task.id}"></i>
      </div>
    </div>`
}

function renderWeekly(tasks) {
  const start = startOfWeek(currentDate, { weekStartsOn: 1 }) 
  const end = endOfWeek(currentDate, { weekStartsOn: 1 }) 
  const days = eachDayOfInterval({ start, end }) 
  const todayStr = formatYMD(new Date()) 

  return `<div class="week-view">
    ${days.map(day => {
      const dayStr = formatYMD(day) 
      const isToday = dayStr === todayStr 
      const dayTasks = tasks.filter(t => t.dueDate === dayStr) 
      
      return `
        <div class="day-col ${isToday ? 'day-today' : ''}" data-date="${dayStr}">
          <div class="day-header">
            <div class="day-name">${format(day, 'EEE')}</div>
            <div class="day-date">${formatDisplay(day)}</div>
          </div>
          <div class="task-list" data-date="${dayStr}">
            ${dayTasks.map(renderTaskCard).join('')}
          </div>
          <div class="add-task-btn" data-date="${dayStr}">
            <i class="fas fa-plus"></i> Add task
          </div>
        </div>
      ` 
    }).join('')}
  </div>` 
}

function renderMonthly(tasks) {
  const year = currentDate.getFullYear() 
  const month = currentDate.getMonth() 
  
  const firstDayOfMonth = new Date(year, month, 1) 
  const start = startOfWeek(firstDayOfMonth, { weekStartsOn: 1 }) 
  const lastDayOfMonth = new Date(year, month + 1, 0) 
  const end = endOfWeek(lastDayOfMonth, { weekStartsOn: 1 }) 
  const calendarDays = eachDayOfInterval({ start, end }) 
  const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] 

  return `<div class="month-view">
      <div class="month-grid">
        ${weekdays.map(day => `<div class="month-day-header">${day}</div>`).join('')}
        ${calendarDays.map(day => {
          const dateStr = formatYMD(day) 
          const dayTasks = tasks.filter(t => t.dueDate === dateStr) 
          const isCurrentMonth = getMonth(day) === month 
  
          return `
            <div class="month-day-cell" data-date="${dateStr}">
              <div class="month-day-number" style="opacity: ${isCurrentMonth ? 1 : 0.4}">
                ${getDate(day)}
              </div>
              <div class="task-list" data-date="${dateStr}">
                ${dayTasks.map(renderTaskCard).join('')}
              </div>
              <div class="add-month-btn" data-date="${dateStr}">
                <i class="fas fa-plus"></i>
              </div>
            </div>
          ` 
        }).join('')}
      </div>
    </div>` 
}

function initDragAndDrop() {
  if (typeof Sortable === 'undefined') {
    console.warn('SortableJS not loaded') 
    return 
  }

  const existingLists = document.querySelectorAll('#schedule-container .task-list') 
  existingLists.forEach(list => {
    if (list.sortable) {
      list.sortable.destroy() 
      delete list.sortable 
    }
  }) 

  setTimeout(() => {
    const taskLists = document.querySelectorAll('#schedule-container .task-list') 
    
    taskLists.forEach(list => {
      // Create new Sortable instance
      const sortable = new Sortable(list, {
        group: {
          name: 'scheduleTasks',
          pull: true,
          revertClone: false,
          put: true
        },
        animation: 150,
        ghostClass: 'sortable-ghost',
        dragClass: 'sortable-drag',
        draggable: '.schedule-card',
        forceFallback: false,
        fallbackOnBody: false,
        preventOnFilter: false,
        
        onStart: function() {

          clearDragHighlights() 
        },
        
        onMove: function(evt) {

          clearDragHighlights() 
          
          const targetCol = evt.to.closest('.day-col, .month-day-cell') 
          if (targetCol) {
            targetCol.classList.add('drag-target-active') 
          }
          
          return true 
        },
        
        onEnd: function(evt) {

          clearDragHighlights() 
          
          if (evt.from !== evt.to) {
            const taskId = parseInt(evt.item.getAttribute('data-id')) 
            const newDate = evt.to.getAttribute('data-date') 
            
            if (taskId && newDate && !isNaN(taskId)) {

              const task = appInstance.rawTasks.find(t => t.id === taskId) 
              
              if (task && task.dueDate !== newDate) {

                appInstance.updateTask(taskId, { dueDate: newDate }) 
                
                setTimeout(() => {
                  if (typeof updateScheduleView === 'function') {
                    updateScheduleView() 
                  }
                }, 50) 
              }
            }
          }
        }
      }) 
      
      list.sortable = sortable 
    }) 
  }, 10) 

  function clearDragHighlights() {
    document.querySelectorAll('.drag-target-active, .drag-over').forEach(el => {
      el.classList.remove('drag-target-active', 'drag-over') 
    }) 
  }
}

const style = document.createElement('style') 
style.textContent = `

` 
document.head.appendChild(style) 
function openTaskModal(date, taskId = null) {
  const modal = document.getElementById('eventModal') 
  const titleInput = document.getElementById('eventTitle') 
  const dateInput = document.getElementById('eventDate') 
  const prioritySelect = document.getElementById('eventPriority') 
  const statusSelect = document.getElementById('eventStatus') 

  if (!modal) return 

  const saveBtn = document.getElementById('saveEvent') 
  const cancelBtn = document.getElementById('cancelModal') 
  
  const newSaveHandler = () => {
    const newTitle = titleInput.value.trim() 
    const newDate = dateInput.value 
    const newPriority = prioritySelect.value 
    const newStatus = statusSelect ? statusSelect.value : 'doing' 

    if (newTitle) {
      if (taskId) {
        appInstance.updateTask(taskId, {
          title: newTitle,
          dueDate: newDate,
          priority: newPriority,
          status: newStatus,
          lastUpdated: new Date().toISOString()
        }) 
      } else {
        appInstance.addTask({
          title: newTitle,
          dueDate: newDate,
          priority: newPriority,
          status: newStatus,
          description: ''
        }) 
      }
      updateScheduleView() 
      import('../components/Board/render.js').then(({ renderBoard }) => {
        if (typeof renderBoard === 'function') renderBoard() 
      }) 
    }
    modal.classList.remove('active') 
  } 

  const cancelHandler = () => {
    modal.classList.remove('active') 
  } 

  const oldSave = saveBtn._handler 
  const oldCancel = cancelBtn._handler 
  if (oldSave) saveBtn.removeEventListener('click', oldSave) 
  if (oldCancel) cancelBtn.removeEventListener('click', oldCancel) 
  
  saveBtn._handler = newSaveHandler 
  cancelBtn._handler = cancelHandler 
  
  saveBtn.addEventListener('click', newSaveHandler) 
  cancelBtn.addEventListener('click', cancelHandler) 

  if (taskId) {
    const task = appInstance.rawTasks.find(t => t.id === taskId) 
    if (task) {
      titleInput.value = task.title 
      dateInput.value = task.dueDate || '' 
      prioritySelect.value = task.priority || 'medium' 
      if (statusSelect) statusSelect.value = task.status || 'doing' 
    }
  } else {
    titleInput.value = '' 
    dateInput.value = date 
    prioritySelect.value = 'medium' 
    if (statusSelect) statusSelect.value = 'doing' 
  }

  modal.classList.add('active') 
  
  modal.onclick = (e) => {
    if (e.target === modal) modal.classList.remove('active') 
  } 
}

function attachSearchListener() {
  const searchInput = document.querySelector('#scheduleSearchInput') 
  if (!searchInput) return 

  if (searchInput._searchHandler) {
    searchInput.removeEventListener('input', searchInput._searchHandler) 
  }

  let searchTimeout = null 
  
  searchInput._searchHandler = (e) => {
    if (searchTimeout) clearTimeout(searchTimeout) 
    searchTimeout = setTimeout(() => {
      searchTerm = e.target.value 
      updateScheduleView() 
    }, 300) 
  } 
  
  searchInput.addEventListener('input', searchInput._searchHandler) 
}

function attachScheduleEvents() {
  const container = document.querySelector('#schedule-container') 
  if (!container) return 

  if (container._scheduleHandler) {
    container.removeEventListener('click', container._scheduleHandler) 
  }

  container._scheduleHandler = (e) => {
    const globalAddBtn = e.target.closest('#addGlobalBtn') 
    if (globalAddBtn) {
      const todayStr = formatYMD(new Date()) 
      openTaskModal(todayStr) 
      return 
    }

    const viewBtn = e.target.closest('.view-btn') 
    if (viewBtn && viewBtn.dataset.view) {
      currentMode = viewBtn.dataset.view === 'week' ? 'weekly' : 'monthly' 
      updateScheduleView() 
      return 
    }

    const addBtn = e.target.closest('.add-task-btn') 
    if (addBtn && addBtn.dataset.date) {
      openTaskModal(addBtn.dataset.date) 
      return 
    }

    const addMonthBtn = e.target.closest('.add-month-btn') 
    if (addMonthBtn && addMonthBtn.dataset.date) {
      openTaskModal(addMonthBtn.dataset.date) 
      return 
    }

    const editIcon = e.target.closest('[data-action="edit"]') 
    if (editIcon && editIcon.dataset.id) {
      openTaskModal(null, parseInt(editIcon.dataset.id)) 
      return 
    }

    const deleteIcon = e.target.closest('[data-action="delete"]') 
    if (deleteIcon && deleteIcon.dataset.id) {
      if (confirm('Delete this task?')) {
        appInstance.deleteTask(parseInt(deleteIcon.dataset.id)) 
        updateScheduleView() 
        import('../components/Board/render.js').then(({ renderBoard }) => {
          if (typeof renderBoard === 'function') renderBoard() 
        }) 
      }
      return 
    }

    const prevBtn = e.target.closest('#prevBtn') 
    const nextBtn = e.target.closest('#nextBtn') 
    const todayBtn = e.target.closest('#todayBtn') 

    if (prevBtn) {
      currentDate = currentMode === 'weekly' ? subWeeks(currentDate, 1) : subMonths(currentDate, 1) 
      updateScheduleView() 
    }
    if (nextBtn) {
      currentDate = currentMode === 'weekly' ? addWeeks(currentDate, 1) : addMonths(currentDate, 1) 
      updateScheduleView() 
    }
    if (todayBtn) {
      currentDate = new Date() 
      updateScheduleView() 
    }
  } 

  container.addEventListener('click', container._scheduleHandler) 
}

function updateScheduleView() {
  const container = document.querySelector('#schedule-container') 
  if (!container || !appInstance) return 

  let tasks = appInstance.rawTasks || [] 
  
  if (searchTerm) {
    tasks = tasks.filter(t => 
      t.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.description?.toLowerCase().includes(searchTerm.toLowerCase())
    ) 
  }
  
  const weekHtml = renderWeekly(tasks) 
  const monthHtml = renderMonthly(tasks) 
  
  let dateRangeText = '' 
  if (currentMode === 'weekly') {
    const start = startOfWeek(currentDate, { weekStartsOn: 1 }) 
    const end = endOfWeek(currentDate, { weekStartsOn: 1 }) 
    dateRangeText = `${formatDisplay(start)} - ${formatDisplay(end)}` 
  } else {
    dateRangeText = format(currentDate, 'MMMM yyyy') 
  }

  container.innerHTML = `
    <div class="app-header">
      <div class="header-glass">
        <div class="search-box">
          <i class="fas fa-search"></i>
          <input type="text" id="scheduleSearchInput" placeholder="Search tasks..." value="${escapeHtml(searchTerm)}">
        </div>
        <div class="action-buttons">
          <div class="plus-button" id="addGlobalBtn"><i class="fas fa-plus"></i> New Event</div>
        </div>
      </div>
    </div>
    <div class="schedule-view">
      <div class="view-controls">
        <div class="view-toggle">
          <button class="view-btn ${currentMode === 'weekly' ? 'active' : ''}" data-view="week">Week</button>
          <button class="view-btn ${currentMode === 'monthly' ? 'active' : ''}" data-view="month">Month</button>
        </div>
        <div class="week-nav">
          <button id="prevBtn"><i class="fas fa-chevron-left"></i></button>
          <span class="week-range" id="dateRange">${dateRangeText}</span>
          <button id="nextBtn"><i class="fas fa-chevron-right"></i></button>
          <button id="todayBtn">Today</button>
        </div>
      </div>
      <div id="weekView" style="display: ${currentMode === 'weekly' ? 'block' : 'none'}">
        ${weekHtml}
      </div>
      <div id="monthView" style="display: ${currentMode === 'monthly' ? 'block' : 'none'}">
        ${monthHtml}
      </div>
    </div>
  ` 
  
  attachScheduleEvents() 
  attachSearchListener() 
  initDragAndDrop() 
}

export function renderSchedule(app, mode, date) {
  appInstance = app 
  if (mode) currentMode = mode 
  if (date) currentDate = date 
  updateScheduleView() 
  return '' 
}

export function initScheduleManager(app) {
  appInstance = app 
  updateScheduleView() 
}