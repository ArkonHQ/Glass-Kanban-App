import App from "../../app.js";

let currentMode = 'basic';
let trendChart = null;
let burndownChart = null;

const analyticsContainer = document.querySelector('#analytics-container');
const analyticsGrid = document.querySelector('#analyticsGrid');

export function renderAnalytics() {
  if (!analyticsContainer || !analyticsGrid) return;
  
  // Show analytics container
  analyticsContainer.style.display = 'block';
  
  // Setup mode toggle
  setupModeToggle();
  
  // Render based on current mode
  if (currentMode === 'basic') {
    renderBasic();
  } else {
    renderAdvanced();
  }
}

function setupModeToggle() {
  const buttons = document.querySelectorAll('#modeToggle .segment');
  
  buttons.forEach(btn => {
    btn.removeEventListener('click', handleModeClick);
    btn.addEventListener('click', handleModeClick);
  });
}

function handleModeClick(e) {
  const btn = e.currentTarget;
  const buttons = document.querySelectorAll('#modeToggle .segment');
  
  if (btn.classList.contains('active')) return;
  
  // Update UI
  buttons.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  
  // Update mode and re-render
  currentMode = btn.dataset.mode;
  
  if (currentMode === 'basic') {
    renderBasic();
  } else {
    renderAdvanced();
  }
  
  showToast(`${currentMode === 'basic' ? 'Basic' : 'Advanced Pro'} mode activated`);
}

function renderBasic() {
  if (!analyticsGrid) return;
  
  // Get data from App
  const allTasks = [...App.columns.doing, ...App.columns.hold, ...App.columns.done];
  const total = allTasks.length;
  const doneCount = App.columns.done.length;
  const doingCount = App.columns.doing.length;
  const holdCount = App.columns.hold.length;
  const completionRate = total ? Math.round((doneCount / total) * 100) : 0;
  
  // Priority counts
  const low = allTasks.filter(t => t.priority === 'low').length;
  const medium = allTasks.filter(t => t.priority === 'medium').length;
  const high = allTasks.filter(t => t.priority === 'high').length;
  
  // Date calculations
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  
  const overdue = allTasks.filter(t => {
    if (!t.dueDate || t.status === 'done') return false;
    const dueDate = new Date(t.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate < now;
  }).length;
  
  const dueSoon = allTasks.filter(t => {
    if (!t.dueDate || t.status === 'done') return false;
    const dueDate = new Date(t.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    const diffDays = Math.ceil((dueDate - now) / 86400000);
    return diffDays >= 0 && diffDays <= 3;
  }).length;
  
  const { days, counts } = getWeeklyCompletion();
  
  analyticsGrid.innerHTML = `
    <div class="stat-card">
      <div class="stat-header"><i class="fas fa-chart-pie"></i> Overview</div>
      <div class="stat-number" data-animate-number>${total}</div>
      <div class="stat-sub">Total Tasks</div>
      <div class="progress-bar-bg">
        <div class="progress-bar-fill fill-low" style="width: ${completionRate}%;"></div>
      </div>
      <div class="stat-sub">Completion: ${completionRate}%</div>
    </div>
    
    <div class="stat-card">
      <div class="stat-header"><i class="fas fa-tasks"></i> Status</div>
      <div style="display: flex; justify-content: space-around; text-align: center;">
        <div>
          <i class="fas fa-check-circle" style="color: var(--status-done); font-size: 2rem;"></i>
          <div class="stat-number" data-animate-number>${doneCount}</div>
          <div class="stat-sub">Done</div>
        </div>
        <div>
          <i class="fas fa-sync-alt" style="color: var(--status-doing); font-size: 2rem;"></i>
          <div class="stat-number" data-animate-number>${doingCount}</div>
          <div class="stat-sub">Doing</div>
        </div>
        <div>
          <i class="fas fa-pause-circle" style="color: var(--status-hold); font-size: 2rem;"></i>
          <div class="stat-number" data-animate-number>${holdCount}</div>
          <div class="stat-sub">Hold</div>
        </div>
      </div>
    </div>
    
    <div class="stat-card">
      <div class="stat-header"><i class="fas fa-flag"></i> Priority</div>
      <div class="stat-sub">High</div>
      <div class="progress-bar-bg">
        <div class="progress-bar-fill fill-high" style="width: ${total ? (high / total) * 100 : 0}%;"></div>
      </div>
      <div class="stat-sub">Medium</div>
      <div class="progress-bar-bg">
        <div class="progress-bar-fill fill-medium" style="width: ${total ? (medium / total) * 100 : 0}%;"></div>
      </div>
      <div class="stat-sub">Low</div>
      <div class="progress-bar-bg">
        <div class="progress-bar-fill fill-low" style="width: ${total ? (low / total) * 100 : 0}%;"></div>
      </div>
    </div>
    
    <div class="stat-card">
      <div class="stat-header"><i class="fas fa-clock"></i> Deadlines</div>
      <div class="stat-number" data-animate-number>${overdue}</div>
      <div class="stat-sub">Overdue tasks</div>
      <div class="stat-number" data-animate-number>${dueSoon}</div>
      <div class="stat-sub">Due within 3 days</div>
    </div>
    
    <div class="stat-card">
      <div class="stat-header"><i class="fas fa-chart-line"></i> Weekly Activity</div>
      <div class="chart-container">
        <canvas id="trendCanvasBasic" width="400" height="150"></canvas>
      </div>
      <div class="trend-labels">${days.map(d => `<span>${d}</span>`).join('')}</div>
    </div>
  `;
  
  animateNumbers();
  createTrendChart('trendCanvasBasic', days, counts);
}

function renderAdvanced() {
  if (!analyticsGrid) return;
  
  // Get data
  const allTasks = [...App.columns.doing, ...App.columns.hold, ...App.columns.done];
  const total = allTasks.length;
  const doneCount = App.columns.done.length;
  const doingCount = App.columns.doing.length;
  const holdCount = App.columns.hold.length;
  const completionRate = total ? Math.round((doneCount / total) * 100) : 0;
  
  // Priority counts
  const highCount = allTasks.filter(t => t.priority === 'high').length;
  const mediumCount = allTasks.filter(t => t.priority === 'medium').length;
  const lowCount = allTasks.filter(t => t.priority === 'low').length;
  
  // Date setup
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  
  const overdueCount = allTasks.filter(t => {
    if (!t.dueDate || t.status === 'done') return false;
    const dueDate = new Date(t.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate < now;
  }).length;
  
  // Productivity Score
  const productivityScore = total ? 
    Math.max(0, Math.min(100, Math.floor((doneCount / total) * 80 - (overdueCount / (total + 1)) * 20 + 20))) : 0;
  
  // Focus Factor
  const focusFactor = total ? 
    Math.round((doneCount / total) * (1 - (overdueCount / (total + 0.1))) * 100) : 0;
  
  // Cycle Time
  const cycleTimes = App.columns.done.map(t => {
    const created = new Date(t.createdAt);
    const completed = new Date(t.lastUpdated);
    return (completed - created) / 86400000;
  });
  const avgCycleTime = cycleTimes.length ? 
    (cycleTimes.reduce((a, b) => a + b, 0) / cycleTimes.length).toFixed(1) : '—';
  
  // Priority × Status Matrix
  const matrix = { 
    low: { done: 0, doing: 0, hold: 0 }, 
    medium: { done: 0, doing: 0, hold: 0 }, 
    high: { done: 0, doing: 0, hold: 0 } 
  };
  
  allTasks.forEach(t => {
    if (matrix[t.priority]) {
      matrix[t.priority][t.status]++;
    }
  });
  
  // Weekly data
  const { days, counts } = getWeeklyCompletion();
  
  // Pending tasks average age
  const pending = allTasks.filter(t => t.status !== 'done');
  const avgAgeDays = pending.length ? 
    (pending.reduce((sum, t) => sum + ((new Date() - new Date(t.createdAt)) / 86400000), 0) / pending.length).toFixed(1) : 0;
  
  // At-risk tasks
  const atRiskCount = allTasks.filter(t => {
    if (!t.dueDate || t.status === 'done') return false;
    const dueDate = new Date(t.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    const diffDays = Math.ceil((dueDate - now) / 86400000);
    return diffDays >= 0 && diffDays <= 2;
  }).length;
  
  // Burndown data
  const burndownData = getBurndownData();
  
  analyticsGrid.innerHTML = `
    <div class="stat-card">
      <div class="stat-header"><i class="fas fa-bolt"></i> Productivity Score</div>
      <div class="radial-progress">
        <div class="radial-item">
          <canvas id="radialProductivity" width="120" height="120"></canvas>
          <div class="radial-value">${productivityScore}</div>
          <div class="stat-sub">Productivity</div>
        </div>
        <div class="radial-item">
          <canvas id="radialFocus" width="120" height="120"></canvas>
          <div class="radial-value">${focusFactor}</div>
          <div class="stat-sub">Focus Factor</div>
        </div>
      </div>
    </div>
    
    <div class="stat-card">
      <div class="stat-header"><i class="fas fa-table-cells-large"></i> Priority × Status</div>
      <div class="matrix-grid">
        ${Object.entries(matrix).map(([prio, vals]) => `
          <div class="matrix-cell">
            <div class="matrix-prio">
              <i class="fas ${prio === 'high' ? 'fa-bolt' : prio === 'medium' ? 'fa-chart-line' : 'fa-leaf'}" 
                 style="color: ${prio === 'high' ? 'var(--high-color)' : prio === 'medium' ? 'var(--medium-color)' : 'var(--low-color)'}">
              </i> ${prio.toUpperCase()}
            </div>
            <div class="matrix-stats">
              <span><i class="fas fa-check-circle"></i> ${vals.done}</span>
              <span><i class="fas fa-sync-alt"></i> ${vals.doing}</span>
              <span><i class="fas fa-pause-circle"></i> ${vals.hold}</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
    
    <div class="stat-card">
      <div class="stat-header"><i class="fas fa-chart-line"></i> Completion Trend</div>
      <div class="chart-container">
        <canvas id="trendCanvasAdvanced" width="400" height="180"></canvas>
      </div>
      <div class="trend-labels">${days.map(d => `<span>${d}</span>`).join('')}</div>
    </div>
    
    <div class="stat-card">
      <div class="stat-header"><i class="fas fa-chart-gantt"></i> Burndown Chart</div>
      <div class="chart-container">
        <canvas id="burndownCanvas" width="400" height="180"></canvas>
      </div>
      <div class="trend-labels">${burndownData.days.map(d => `<span>${d}</span>`).join('')}</div>
    </div>
    
    <div class="stat-card">
      <div class="stat-header"><i class="fas fa-hourglass-half"></i> Cycle Time & Aging</div>
      <div class="stat-number" data-animate-number>${avgCycleTime}</div>
      <div class="stat-sub">Avg days to complete</div>
      <div class="stat-number" data-animate-number>${avgAgeDays}</div>
      <div class="stat-sub">Avg days pending</div>
      <div class="progress-bar-bg">
        <div class="progress-bar-fill fill-low" style="width: ${completionRate}%;"></div>
      </div>
      <div class="stat-sub">Completion: ${completionRate}%</div>
    </div>
    
    <div class="stat-card">
      <div class="stat-header"><i class="fas fa-triangle-exclamation"></i> Risk & Blockers</div>
      <div class="risk-badge">
        <i class="fas fa-clock"></i> Overdue: ${overdueCount}
      </div>
      <div class="risk-badge">
        <i class="fas fa-exclamation-triangle"></i> At-risk: ${atRiskCount}
      </div>
      <div class="stat-number" data-animate-number>${holdCount}</div>
      <div class="stat-sub">Blocked / On Hold</div>
    </div>
    
    <div class="stat-card">
      <div class="stat-header"><i class="fas fa-chart-pie"></i> Priority Distribution</div>
      <div class="stat-sub">High (${Math.round((highCount / total) * 100)}%)</div>
      <div class="progress-bar-bg">
        <div class="progress-bar-fill fill-high" style="width: ${total ? (highCount / total) * 100 : 0}%;"></div>
      </div>
      <div class="stat-sub">Medium (${Math.round((mediumCount / total) * 100)}%)</div>
      <div class="progress-bar-bg">
        <div class="progress-bar-fill fill-medium" style="width: ${total ? (mediumCount / total) * 100 : 0}%;"></div>
      </div>
      <div class="stat-sub">Low (${Math.round((lowCount / total) * 100)}%)</div>
      <div class="progress-bar-bg">
        <div class="progress-bar-fill fill-low" style="width: ${total ? (lowCount / total) * 100 : 0}%;"></div>
      </div>
    </div>
  `;
  
  animateNumbers();
  createRadialCharts(productivityScore, focusFactor);
  createTrendChart('trendCanvasAdvanced', days, counts);
  createBurndownChart(burndownData);
}

function getWeeklyCompletion() {
  const days = [];
  const counts = [];
  
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    d.setHours(0, 0, 0, 0);
    days.push(`${d.getMonth() + 1}/${d.getDate()}`);
    
    const count = App.columns.done.filter(task => {
      const lastUpdated = new Date(task.lastUpdated);
      lastUpdated.setHours(0, 0, 0, 0);
      return lastUpdated.getTime() === d.getTime();
    }).length;
    
    counts.push(count);
  }
  
  return { days, counts };
}

function getBurndownData() {
  const days = [];
  const actual = [];
  const ideal = [];
  
  const allRemaining = [...App.columns.doing, ...App.columns.hold];
  const totalRemaining = allRemaining.length;
  
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    d.setHours(0, 0, 0, 0);
    days.push(`${d.getMonth() + 1}/${d.getDate()}`);
    
    const completedUpToDay = App.columns.done.filter(task => {
      const completedDate = new Date(task.lastUpdated);
      completedDate.setHours(0, 0, 0, 0);
      return completedDate <= d;
    }).length;
    
    actual.push(totalRemaining - completedUpToDay);
    const progress = i / 6;
    ideal.push(Math.max(0, Math.round(totalRemaining * (1 - progress))));
  }
  
  return { days, actual, ideal };
}

function createTrendChart(canvasId, labels, data) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  if (trendChart) trendChart.destroy();
  
  trendChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'Tasks completed',
        data: data,
        borderColor: '#63e6be',
        backgroundColor: 'rgba(99, 230, 190, 0.1)',
        borderWidth: 3,
        pointRadius: 4,
        pointBackgroundColor: '#63e6be',
        pointBorderColor: 'white',
        pointBorderWidth: 1,
        tension: 0.3,
        fill: true
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { display: false },
        tooltip: { mode: 'index', intersect: false }
      },
      scales: {
        y: { 
          beginAtZero: true, 
          grid: { color: 'rgba(255,255,255,0.1)' }, 
          ticks: { color: 'var(--text-dim)', stepSize: 1 }
        },
        x: { ticks: { color: 'var(--text-dim)' } }
      }
    }
  });
}

function createRadialCharts(productivity, focus) {
  const ctxProd = document.getElementById('radialProductivity')?.getContext('2d');
  if (ctxProd) {
    new Chart(ctxProd, {
      type: 'doughnut',
      data: {
        datasets: [{
          data: [productivity, 100 - productivity],
          backgroundColor: ['#63e6be', 'rgba(255,255,255,0.15)'],
          borderWidth: 0,
          cutout: '70%'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: { tooltip: { enabled: false }, legend: { display: false } }
      }
    });
  }
  
  const ctxFocus = document.getElementById('radialFocus')?.getContext('2d');
  if (ctxFocus) {
    new Chart(ctxFocus, {
      type: 'doughnut',
      data: {
        datasets: [{
          data: [focus, 100 - focus],
          backgroundColor: ['#a0d8ff', 'rgba(255,255,255,0.15)'],
          borderWidth: 0,
          cutout: '70%'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: { tooltip: { enabled: false }, legend: { display: false } }
      }
    });
  }
}

function createBurndownChart(data) {
  const canvas = document.getElementById('burndownCanvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  if (burndownChart) burndownChart.destroy();
  
  burndownChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.days,
      datasets: [
        {
          label: 'Ideal',
          data: data.ideal,
          borderColor: 'rgba(255,255,255,0.3)',
          backgroundColor: 'transparent',
          borderWidth: 2,
          borderDash: [5, 5],
          pointRadius: 0,
          tension: 0
        },
        {
          label: 'Actual Remaining',
          data: data.actual,
          borderColor: '#ff8a8a',
          backgroundColor: 'rgba(255, 138, 138, 0.1)',
          borderWidth: 3,
          pointRadius: 4,
          pointBackgroundColor: '#ff8a8a',
          pointBorderColor: 'white',
          pointBorderWidth: 1,
          tension: 0.3,
          fill: true
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { 
          position: 'top',
          labels: { color: 'var(--text-dim)', font: { size: 10 } }
        },
        tooltip: { mode: 'index', intersect: false }
      },
      scales: {
        y: { 
          beginAtZero: true, 
          grid: { color: 'rgba(255,255,255,0.1)' }, 
          ticks: { color: 'var(--text-dim)' }
        },
        x: { ticks: { color: 'var(--text-dim)' } }
      }
    }
  });
}

function animateNumbers() {
  document.querySelectorAll('.stat-number').forEach(el => {
    const target = parseFloat(el.dataset.target || el.textContent);
    if (isNaN(target)) return;
    
    let current = 0;
    const duration = 1000;
    const stepTime = 16;
    const increment = target / (duration / stepTime);
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current);
    }, stepTime);
  });
}

 export function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  
  toast.textContent = message;
  toast.style.opacity = '1';
  
  setTimeout(() => {
    toast.style.opacity = '0';
  }, 2000);
}
