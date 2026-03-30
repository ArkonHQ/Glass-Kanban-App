import { renderBoard } from './components/Board/render.js';
import { renderAnalytics } from './pages/Analytics.js';
import { renderSchedule } from './pages/Schedule.js';
import { archiveRender } from './pages/ArchivePage.js';
import { renderProfile } from './pages/Profile.js';

const views = {
  board: renderBoard,
  analytics: renderAnalytics,
  schedule: renderSchedule,
  archive: archiveRender,
  profile: renderProfile
};

export function render(app, currentView = 'board') {
  const container = document.getElementById('page-content');
  if (!container) return;
  
  const viewFn = views[currentView];
  if (viewFn) {
    container.innerHTML = viewFn(app);
  } else {
    container.innerHTML = '<div>Page not found</div>';
  }
}