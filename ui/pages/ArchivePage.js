// ui/pages/ArchivePage.js
import App from "../../app.js"
import { escapeHtml, formatAgoInfo } from "../../utils/helper.js"

let archiveSearch = ''
let archivePriority = null
let searchTimeout = null
let shouldFocusSearch = false

const container = document.querySelector('.page-content')

export function archiveRender() {
  if (!container) return

  let archivedTasks = App.getArchivedTask()

  // Apply local filters
  if (archivePriority) {
    archivedTasks = archivedTasks.filter(task => task.priority === archivePriority)
  }
  if (archiveSearch) {
    const lowerQuery = archiveSearch.toLowerCase()
    archivedTasks = archivedTasks.filter(task =>
      task.title?.toLowerCase().includes(lowerQuery) ||
      task.description?.toLowerCase().includes(lowerQuery)
    )
  }

  const html = `
    <div class="app-header">
      <div class="header-glass">
        <div class="search-box">
          <i class="fas fa-search"></i>
          <input type="text" id="archiveSearchInput" placeholder="Search archived tasks..." value="${escapeHtml(archiveSearch)}">
        </div>
      </div>
    </div>

    <div class="archive-header">
      <div class="archive-title">
        <h1><i class="fas fa-archive"></i> Archive</h1>
        <p>Restore or permanently delete archived tasks</p>
      </div>
    </div>
    
   <div class="batch-actions">
  <button id="restoreSelectedBtn" class="action-btn restore-btn">
    <i class="fas fa-arrow-rotate-left"></i>
    <span>Restore selected</span>
  </button>
  <button id="deleteSelectedBtn" class="action-btn delete-btn">
    <i class="fas fa-trash-can"></i>
    <span>Delete selected</span>
  </button>
</div>

    <div class="archive-controls" style="margin-bottom: 1.5rem;">
      <div class="custom-dropdown" id="archivePriorityDropdown">
        <div class="dropdown-trigger">
          <i class="fas fa-filter"></i>
          <span id="selectedPriorityLabel">${getPriorityLabel(archivePriority)}</span>
          <i class="fas fa-chevron-down"></i>
        </div>
        <div class="dropdown-menu">
          <div class="dropdown-item" data-priority="all"><i class="fas fa-tag"></i> All priorities</div>
          <div class="dropdown-item" data-priority="high"><i class="fas fa-bolt"></i> High</div>
          <div class="dropdown-item" data-priority="medium"><i class="fas fa-chart-line"></i> Medium</div>
          <div class="dropdown-item" data-priority="low"><i class="fas fa-leaf"></i> Low</div>
        </div>
      </div>
    </div>

    ${archiveList(archivedTasks)}

  `

  container.innerHTML = html

  // Mark selected priority in dropdown
  const dropdownItems = container.querySelectorAll('.dropdown-item')
  dropdownItems.forEach(item => {
    const priority = item.dataset.priority
    if ((priority === 'all' && !archivePriority) || (priority === archivePriority)) {
      item.classList.add('selected')
    } else {
      item.classList.remove('selected')
    }
  })

  // If the search input should regain focus, do it now
  if (shouldFocusSearch) {
    const searchInput = container.querySelector('#archiveSearchInput')
    if (searchInput) {
      searchInput.focus()
      // Place cursor at the end of the text
      const len = searchInput.value.length
      searchInput.setSelectionRange(len, len)
    }
    shouldFocusSearch = false
  }
}

function getPriorityLabel(priority) {
  if (!priority) return 'All priorities'
  return priority.charAt(0).toUpperCase() + priority.slice(1)
}

function archiveList(tasks) {
  if (!tasks.length) {
    return `<div class="empty-archive-tasks"><i class="fas fa-archive"></i><p>No archived tasks yet...</p></div>`
  }
  return `<div class="archive-list">${tasks.map(task => archiveItem(task)).join('')}</div>`
}

function archiveItem(task) {
  const isChecked = App.selectedArchive?.has(task.id) || false
  const priorityClass = `priority-${task.priority}`

  return `
    <div class="archive-card">
      <input type="checkbox" class="archive-checkbox" data-id="${task.id}" ${isChecked ? 'checked' : ''}>
      <div class="archive-title">${escapeHtml(task.title)}</div>
      <div class="archive-desc">${escapeHtml(task.description || 'No description')}</div>
      <div class="archive-meta">
        <span class="priority-badge ${priorityClass}">${task.priority}</span>
        <span class="archive-date"><i class="far fa-calendar-alt"></i> ${formatAgoInfo(task.createdAt).agoText}</span>
      </div>
      <div class="card-actions">
        <button class="icon-btn restore" data-id="${task.id}"><i class="fas fa-arrow-rotate-left"></i> Restore</button>
        <button class="icon-btn delete" data-id="${task.id}"><i class="fas fa-trash-can"></i> Delete</button>
      </div>
    </div>
  `
}

export function initArchiveEvents() {
  if (!container) return

  // Use event delegation for all interactive elements
  container.addEventListener('click', (e) => {
    // Restore single task
    const restoreBtn = e.target.closest('.restore')
    if (restoreBtn) {
      const id = restoreBtn.dataset.id
      App.restoreTask(id)
      App.saveToStorage()
      archiveRender()
      return
    }

    // Delete single task
    const deleteBtn = e.target.closest('.delete')
    if (deleteBtn) {
      const id = deleteBtn.dataset.id
      App.deleteTask(id)
      App.saveToStorage()
      archiveRender()
      return
    }

    // Batch restore
    if (e.target.id === 'restoreSelectedBtn') {
      App.restoreSelectedArchive()
      App.saveToStorage()
      archiveRender()
      return
    }

    // Batch delete
    if (e.target.id === 'deleteSelectedBtn') {
      App.deleteSelectedArchive()
      App.saveToStorage()
      archiveRender()
      return
    }

    // Checkbox selection
    const checkbox = e.target.closest('.archive-checkbox')
    if (checkbox) {
      const id = checkbox.dataset.id
      if (checkbox.checked) {
        App.selectedTask(id)
      } else {
        App.deselectTask(id)
      }
      // No need to re‑render for checkboxes; they'll keep state
      return
    }

    // Priority dropdown trigger (delegation)
    const trigger = e.target.closest('#archivePriorityDropdown .dropdown-trigger')
    if (trigger) {
      e.stopPropagation()
      const menu = container.querySelector('#archivePriorityDropdown .dropdown-menu')
      if (menu) {
        menu.classList.toggle('open')
        trigger.classList.toggle('open')
      }
      return
    }

    // Priority dropdown item
    const dropdownItem = e.target.closest('.dropdown-item')
    if (dropdownItem && dropdownItem.dataset.priority) {
      e.stopPropagation()
      const priority = dropdownItem.dataset.priority
      if (priority === 'all') {
        archivePriority = null
      } else {
        archivePriority = priority
      }
      // Cancel any pending search timeout to avoid race condition
      if (searchTimeout) clearTimeout(searchTimeout)
      archiveRender()
      // Close dropdown after selection
      const menu = container.querySelector('#archivePriorityDropdown .dropdown-menu')
      const triggerEl = container.querySelector('#archivePriorityDropdown .dropdown-trigger')
      if (menu) menu.classList.remove('open')
      if (triggerEl) triggerEl.classList.remove('open')
    }
  })

  // Debounced search input
  container.addEventListener('input', (e) => {
    if (e.target.id === 'archiveSearchInput') {
      const newValue = e.target.value
      archiveSearch = newValue

      if (searchTimeout) clearTimeout(searchTimeout)

      searchTimeout = setTimeout(() => {
        shouldFocusSearch = true
        archiveRender()
        searchTimeout = null
      }, 300)
    }
  })

  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!container.contains(e.target)) {
      const menu = container.querySelector('#archivePriorityDropdown .dropdown-menu')
      const trigger = container.querySelector('#archivePriorityDropdown .dropdown-trigger')
      if (menu) menu.classList.remove('open')
      if (trigger) trigger.classList.remove('open')
    }
  })
}