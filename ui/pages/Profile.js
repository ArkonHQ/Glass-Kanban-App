
import { escapeHtml } from "../../utils/helper.js"; 
import App from "../../app.js";

function formatDate (isoString) {
  if (!isoString) return 'N/A'
  const date = new Date (isoString)
  return date.toLocaleDateString('en-US', {year: 'numeric', month:'short', day:'numeric'})
}

function getGreeting () {
  const hour = new Date ().getHours ()
  if (hour < 12) return 'Good morning'
  if (hour > 18) return 'Good afternoon'
  return 'Good evening'
}

export function renderProfile (app) {
  const profile = app.profile
  const tasks = app.rawTask || []
  
  const total = tasks.length
  const completed = tasks.filter (t => t.status === 'done').length
  const pending = tasks.filter (t => t.status !== 'done' && t.status !== 'archived' && t.status !== 'scheduled').length
  const completion = total ? Math.round ((completed / total) * 100) : 0

  const createdTasks = tasks.filter (t.createdAt)
  let joinDate = 'Today'
  if (createdTasks.length){
  const earliest = createdTasks.reduce ((a,b) => new Date (a.createdAt) < new Date (b.createdAt) ? a : b)
  joinDate = formatDate(earliest.createdAt)
} 

const activeTasks = tasks.filter (t => t.updatedAt)
const lastActive = 'Never'
if (activeTasks.length) {
  const latest = activeTasks.reduce ((a,b) => new Date (a.updatedAt) < new Date (b.updatedAt) ? a : b)
  lastActive = formatDate(latest.updatedAt)
}

const avatarInitial = profile.name.charAt(0).toUpperCase ()
const greeting = getGreeting ()
const firstName = profile.name.splt(' ')[0]

 return `
 <div class="profile-view">
      <div class="profile-grid">
        <!-- Avatar & Clock Card -->
        <div class="glass-card">
          <div class="avatar-section">
            <div class="avatar">${escapeHtml(avatarInitial)}</div>
            <div class="profile-name" id="profileNameDisplay">${escapeHtml(profile.name)}</div>
            <div class="greeting">${greeting}, ${escapeHtml(firstName)}</div>
          </div>
          <div class="clock" id="liveClock"></div>
          <div class="date" id="liveDate"></div>
        </div>
        
        <!-- Glass Settings Card -->
        <div class="glass-card">
          <h3><i class="fas fa-sliders-h"></i> Glass Settings</h3>
          <div class="slider-container">
            <div class="slider-label">
              <span>Intensity</span>
              <span id="glassValue">${profile.glassPercentage}px</span>
            </div>
            <input type="range" id="glassSlider" min="10" max="80" step="1" value="${profile.glassPercentage}">
          </div>
          <div class="theme-toggle-item" style="background: rgba(255,255,255,0.05); margin: 1rem 0; justify-content: space-between;">
            <span>Theme</span>
            <div class="theme-switch" id="themeSwitchInProfile"></div>
          </div>
        </div>
        
        <!-- Task Analytics Card -->
        <div class="glass-card">
          <h3><i class="fas fa-chart-simple"></i> Task Analytics</h3>
          <div class="stat-row">
            <span class="stat-label"><i class="fas fa-tasks"></i> Total tasks</span>
            <span class="stat-value">${total}</span>
          </div>
          <div class="stat-row">
            <span class="stat-label"><i class="fas fa-check-circle" style="color: var(--status-done);"></i> Completed</span>
            <span class="stat-value">${completed}</span>
          </div>
          <div class="stat-row">
            <span class="stat-label"><i class="fas fa-hourglass-half" style="color: var(--medium-color);"></i> Pending</span>
            <span class="stat-value">${pending}</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${completion}%;"></div>
          </div>
          <div class="stat-row">
            <span class="stat-label"><i class="fas fa-calendar-alt"></i> Join date</span>
            <span class="stat-value">${joinDate}</span>
          </div>
          <div class="stat-row">
            <span class="stat-label"><i class="fas fa-clock"></i> Last active</span>
            <span class="stat-value">${lastActive}</span>
          </div>
        </div>
        
        <!-- About Me Card -->
        <div class="glass-card">
          <h3><i class="fas fa-edit"></i> About Me</h3>
          <input type="text" id="profileNameInput" class="edit-field" placeholder="Your name" value="${escapeHtml(profile.name)}">
          <textarea id="profileBioInput" class="edit-field" rows="2" placeholder="Short bio">${escapeHtml(profile.bio)}</textarea>
          <button id="saveProfileBtn" class="save-btn"><i class="fas fa-save"></i> Save changes</button>
        </div>
      </div>
    </div>`
}