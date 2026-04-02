import App from "../../app.js";
import { escapeHtml, formatDueInfo } from "../../utils/helper.js";
import { initDatePicker } from "../components/datePicker.js";
import { renderBoard } from "../components/Board/render.js";
import { showToast } from "../pages/Analytics.js";
let currentTaskId = null;
let isOpen = false;

export function openEditPanel(taskId) {
  currentTaskId = taskId;
  isOpen = true;
  render();
  attachEvents();
  document.body.style.overflow = 'hidden';
  
const textarea = document.querySelector('#editTaskDesc');
if (textarea) {
  function adjustHeight() {
    textarea.style.height = 'auto';
    textarea.style.height = textarea.scrollHeight + 'px';
  }
  adjustHeight();
  textarea.addEventListener('input', adjustHeight);
  setTimeout(adjustHeight, 100);
}
}

function closeEditPanel() {
  isOpen = false;
  const editPanel = document.getElementById('editTaskPanel');
  const overlay = document.getElementById('overlay');
  if (editPanel) editPanel.classList.remove('open');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
  currentTaskId = null;
}

function render() {
  const editPanel = document.getElementById('editTaskPanel');
  const overlay = document.getElementById('overlay');
  if (!editPanel) return;

  if (!isOpen) {
    editPanel.classList.remove('open');
    if (overlay) overlay.classList.remove('active');
    return;
  }

  const task = App.rawTasks.find(t => t.id === currentTaskId);
  if (!task) {
    closeEditPanel();
    return;
  }

  const { dueText, dueColor } = formatDueInfo(task.dueDate);
  const escapedDueText = escapeHtml(dueText || "No due date");
  const escapedDueDate = escapeHtml(task.dueDate || '');

  const html = `
    <div class="editpanel-content">
      <div class="editpanel-title"></div>
      <div class="editpanel-detail-grid">
        <div class="editpanel-detail-item">
          <div class="editpanel-detail-label"><i class="fas fa-heading"></i> Title</div>
          <input type="text" id="editTaskTitle" class="editpanel-glass-input" value="${escapeHtml(task.title)}" placeholder="Task title">
        </div>
        <div class="editpanel-detail-item description">
          <div class="editpanel-detail-label"><i class="fas fa-align-left"></i> Description</div>
          <textarea id="editTaskDesc" class="editpanel-glass-textarea" placeholder="Task description...">${escapeHtml(task.description || '')}</textarea>
        </div>
        <div class="editpanel-detail-item">
          <div class="editpanel-detail-label"><i class="fas fa-calendar-alt" style="color: ${dueColor}"></i>${escapedDueText}: ${escapedDueDate}</div>
          <div class="editpanel-date-picker-combo">
            <div class="editpanel-date-header"><i class="fas fa-calendar-day"></i> Select a date</div>
            <div class="editpanel-quick-presets">
              <div class="editpanel-preset-chip" data-days="0">Today</div>
              <div class="editpanel-preset-chip" data-days="1">Tomorrow</div>
              <div class="editpanel-preset-chip" data-days="7">Next week</div>
            </div>
            <div class="editpanel-date-group">
              <select id="editMonthSelect" class="editpanel-month-select">
                <option value="">Month</option>
                <option value="1">Jan</option>
                <option value="2">Feb</option>
                <option value="3">Mar</option>
                <option value="4">Apr</option>
                <option value="5">May</option>
                <option value="6">Jun</option>
                <option value="7">Jul</option>
                <option value="8">Aug</option>
                <option value="9">Sep</option>
                <option value="10">Oct</option>
                <option value="11">Nov</option>
                <option value="12">Dec</option>
              </select>
              <select id="editDaySelect" class="editpanel-day-select">
                <option value="">Day</option>
                ${[...Array(31)].map((_, i) => `<option value="${i+1}">${i+1}</option>`).join('')}
              </select>
              <select id="editYearSelect" class="editpanel-year-select">
                <option value="">Year</option>
                <option value="2026">2026</option>
                <option value="2027">2027</option>
                <option value="2028">2028</option>
                <option value="2029">2029</option>
                <option value="2030">2030</option>
                <option value="2031">2031</option>
                <option value="2032">2032</option>
                <option value="2033">2033</option>
                <option value="2034">2034</option>
                <option value="2035">2035</option>
                <option value="2036">2036</option>
                <option value="2037">2037</option>
                <option value="2038">2038</option>
                <option value="2039">2039</option>
                <option value="2040">2040</option>
              </select>
            </div>
          </div>
        </div>
        <div class="editpanel-detail-item">
          <div class="editpanel-detail-label"><i class="fas fa-flag"></i> Priority</div>
          <div class="editpanel-priority-selector">
            <input type="radio" name="edit-priority" id="edit-priority-low" value="low" ${task.priority === 'low' ? 'checked' : ''}>
            <label for="edit-priority-low" class="editpanel-priority-option"><i class="fas fa-leaf"></i> Low</label>
            <input type="radio" name="edit-priority" id="edit-priority-medium" value="medium" ${task.priority === 'medium' ? 'checked' : ''}>
            <label for="edit-priority-medium" class="editpanel-priority-option"><i class="fas fa-chart-line"></i> Medium</label>
            <input type="radio" name="edit-priority" id="edit-priority-high" value="high" ${task.priority === 'high' ? 'checked' : ''}>
            <label for="edit-priority-high" class="editpanel-priority-option"><i class="fas fa-bolt"></i> High</label>
            <div class="editpanel-priority-glider"></div>
          </div>
        </div>
        <div class="editpanel-detail-item">
          <div class="editpanel-detail-label"><i class="fas fa-circle"></i> Status</div>
          <div class="editpanel-status-selector">
            <input type="radio" name="edit-status" id="edit-status-done" value="done" ${task.status === 'done' ? 'checked' : ''}>
            <label for="edit-status-done" class="editpanel-status-option"><i class="fas fa-check-circle"></i> Done</label>
            <input type="radio" name="edit-status" id="edit-status-doing" value="doing" ${task.status === 'doing' ? 'checked' : ''}>
            <label for="edit-status-doing" class="editpanel-status-option"><i class="fas fa-spinner"></i> Doing</label>
            <input type="radio" name="edit-status" id="edit-status-hold" value="hold" ${task.status === 'hold' ? 'checked' : ''}>
            <label for="edit-status-hold" class="editpanel-status-option"><i class="fas fa-pause-circle"></i> Hold</label>
            <div class="editpanel-status-glider"></div>
          </div>
        </div>
      </div>
      <div class="editpanel-actions">
        <button id="saveEditBtn" class="editpanel-save-btn"><i class="fas fa-save"></i> Save Changes</button>
        <button id="cancelEditBtn" class="editpanel-cancel-btn"><i class="fas fa-times"></i> Cancel</button>
      </div>
      <div class="editpanel-delete-container">
        <button id="deleteTaskBtn" class="editpanel-delete-btn"><i class="fas fa-trash-alt"></i> Delete Task</button>
      </div>
    </div>
  `;

  const dynamicContent = editPanel.querySelector('#editDynamicContent');
  if (dynamicContent) dynamicContent.innerHTML = html;

  editPanel.classList.add('editpanel-panel');
  editPanel.classList.add('open');
  if (overlay) overlay.classList.add('active');
  editPanel.classList.remove('open');
  if (overlay) overlay.classList.remove('active');
  void editPanel.offsetHeight;
  requestAnimationFrame(() => {
    editPanel.classList.add('open');
    if (overlay) overlay.classList.add('active');
  });

  initDatePicker(editPanel);
  if (task.dueDate) {
    const dueDate = new Date(task.dueDate);
    const monthSelect = editPanel.querySelector('.editpanel-month-select');
    const daySelect = editPanel.querySelector('.editpanel-day-select');
    const yearSelect = editPanel.querySelector('.editpanel-year-select');
    if (monthSelect && daySelect && yearSelect) {
      monthSelect.value = dueDate.getMonth() + 1;
      yearSelect.value = dueDate.getFullYear();
      monthSelect.dispatchEvent(new Event('change'));

      setTimeout(() => {
        daySelect.value = dueDate.getDate();
      }, 0);
    }
  }
}

function attachEvents() {
  const editPanel = document.getElementById('editTaskPanel');
  if (!editPanel) return;

  const saveBtn = editPanel.querySelector('#saveEditBtn');
  const cancelBtn = editPanel.querySelector('#cancelEditBtn');
  const deleteBtn = editPanel.querySelector('#deleteTaskBtn');

  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      const title = editPanel.querySelector('#editTaskTitle').value.trim();
      if (!title) return;

      const description = editPanel.querySelector('#editTaskDesc').value;
      const selectedPriority = editPanel.querySelector('input[name="edit-priority"]:checked')?.value;
      const selectedStatus = editPanel.querySelector('input[name="edit-status"]:checked')?.value;

      const monthSelect = editPanel.querySelector('.editpanel-month-select');
      const daySelect = editPanel.querySelector('.editpanel-day-select');
      const yearSelect = editPanel.querySelector('.editpanel-year-select');
      let dueDate = null;
      if (monthSelect && daySelect && yearSelect) {
        const year = parseInt(yearSelect.value);
        const month = parseInt(monthSelect.value);
        const day = parseInt(daySelect.value);
        const testDate = new Date(year, month - 1, day);
        if (testDate.getFullYear() === year && testDate.getMonth() === month - 1 && testDate.getDate() === day) {
          dueDate = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        }
      }

      App.updateTask(currentTaskId, {
        title,
        description,
        status: selectedStatus,
        priority: selectedPriority,
        dueDate,
        lastUpdated: new Date()
      });
      showToast (`You have edited the task`)
      closeEditPanel();
      renderBoard();
    });
  }

  if (cancelBtn) {
    cancelBtn.addEventListener('click', closeEditPanel);
  }

  if (deleteBtn) {
    deleteBtn.addEventListener('click', () => {
      if (confirm('Delete this task?')) {
        App.deleteTask(currentTaskId);
        closeEditPanel();
        renderBoard();
      }
    });
  }

const overlay = document.querySelector('#overlay');

overlay?.addEventListener('click', () => {
  closeEditPanel ()
});

  const closeBtn = editPanel.querySelector('.editpanel-panel-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', closeEditPanel);
  }
}
