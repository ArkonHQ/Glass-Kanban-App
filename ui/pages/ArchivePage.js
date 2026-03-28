import App from "../../app.js"

import {
  escapeHtml,
  getStatusDisplay,
  getPriorityDisplay,
  formatDueInfo,
  formatAgoInfo,
} from "../../utils/helper.js"

const container = document.querySelector('.page-content')

export function archiveRender() {

  if (!container) return
  const archivedTasks = App.getArchivedTask ()


  const html = `
  ${archiveHeader()}
  ${archiveList (archivedTasks)}
  ${batchActions ()}
  ${filterControls ()}`
  
  container.innerHTML = html
}

function archiveHeader() {
  return `
  <div class="app-header">
      <div class="header-glass">
        <div class="search-box"><i class="fas fa-search"></i><input type="text" id="searchInput" placeholder="Search archived tasks..."></div>
      </div>
    </div>
  <div class="archive-header">
  <div class="archive-title">
    <h1><i class="fas fa-archive"></i> Archive</h1>
    <p>Restore or permanently delete archived tasks</p>
  </div>
</div>`
}


function archiveItem(task) {

  const isChecked = App.selectedArchive?.has(task.id) || false;
  const priorityClass = `priority-${task.priority}`;

  return `
    <div class="archive-card">
      <input type="checkbox" class="archive-checkbox" data-id="${task.id}" ${isChecked ? 'checked' : ''}>
      <div class="archive-title">${escapeHtml(task.title)}</div>
      <div class="archive-desc">${escapeHtml(task.description || 'No description')}</div>
      <div class="archive-meta">
        <span class="priority-badge ${priorityClass}">${task.priority}</span>
        <span class="archive-date"><i class="far fa-calendar-alt"></i> ${formatAgoInfo(task.createdAt)}</span>
      </div>
      <div class="card-actions">
        <button class="icon-btn restore" data-id="${task.id}"><i class="fas fa-arrow-rotate-left"></i> Restore</button>
        <button class="icon-btn delete" data-id="${task.id}"><i class="fas fa-trash-can"></i> Delete</button>
      </div>
    </div>
  `;
}

 function archiveList (tasks) {
  if (!tasks.length) {
    return `
    <div class="empty-archive-tasks">
    <h1>Archive</h1>
    <p>No archived tasks yet...</p></div>`
  }
  return `<div class= "archive-list">
    ${tasks.map(task =>archiveItem (task)).join('')}
    </div>`
 }

 function batchActions () {
  return `<div class="batch-actions">
      <button id="restoreSelectedBtn">Restore selected</button>
      <button id="deleteSelectedBtn">Delete selected</button>
    </div>`
 }
function filterControls() {
  return `
    <div class="archive-controls" style="margin-bottom: 1.5rem;">
      <div class="custom-dropdown" id="priorityDropdown">
        <div class="dropdown-trigger">
          <i class="fas fa-filter"></i>
          <span id="selectedPriorityLabel">All priorities</span>
          <i class="fas fa-chevron-down"></i>
        </div>
        <div class="dropdown-menu">
          <div class="dropdown-item selected" id="selectedAll" data-priority="all"><i class="fas fa-tag"></i> All priorities</div>
          <div class="dropdown-item" data-priority="high"><i class="fas fa-bolt"></i> High</div>
          <div class="dropdown-item" data-priority="medium"><i class="fas fa-chart-line"></i> Medium</div>
          <div class="dropdown-item" data-priority="low"><i class="fas fa-leaf"></i> Low</div>
        </div>
      </div>
    </div>
  `;
}

 export function initArchiveEvents () {
  if (!container) return
  container.addEventListener('click', (e) => {
    const restoreBtn = e.target.closest ('.restore')
    if (restoreBtn) {
      const id = restoreBtn.dataset.id
      App.restoreTask (id)
      showNotifications ('Task restored')
      archiveRender ()
      return
    }
    const deleteBtn = e.target.closest('.delete')
    if (deleteBtn) {
      const id = deleteBtn.dataset.id 
      App.deleteTask(id)
      showNotifications ('Task deleted')
      archiveRender ()
      return
    }
    if (e.target.id === 'restoreSelectedBtn') {
      App.restoreSelectedArchive ()
      archiveRender ()
      return
    }
    if (e.target.id === 'deleteSelectedBtn') {
      App.deleteSelectedArchive ()
      archiveRender ()
      return
    }
    const checkBox = e.target.closest ('.archive-checkbox') 
    if (checkBox) {
      const id = checkBox.dataset.id
      if (checkBox.checked) {
        App.selectedArchive(id)
      }else {
        App.deselectArchiveTask (id)
      }
      archiveRender ()
      return
    }
  }) 

  container.addEventListener ('click' ,(e) =>{
    const dropdownItem = e.target.closest ('.dropdown-item')
    if(dropdownItem && dropdownItem.dataset.priority) {
      const priority = dropdownItem.dataset.priority
      App.filters.setPriority(priority)
      archiveRender ()
    } 
  })

  container.addEventListener('input', (e) =>{
    if (e.target.id === 'searchInput') {
      App.filters.setSearch (e.target.value)
      archiveRender ()
    }
  })

  const dropdownTrigger = container.querySelector('.dropdown-trigger');
  if (dropdownTrigger) {
    dropdownTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const menu = container.querySelector('.dropdown-menu');
      menu.classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
      if (!container.contains(e.target)) {
        const menu = container.querySelector('.dropdown-menu');
        if (menu) menu.classList.remove('open');
      }
    });
  }
 }


 function showNotifications (msg) {console.log(msg)}