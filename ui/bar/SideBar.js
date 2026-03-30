import { loadSidebarState, saveSidebarState } from '../../services/storageServices.js'

const SIDEBAR_KEY = 'sidebarCollapsed';

export function initSidebar() {
  const sideBar = document.querySelector('#sidebar')
  const toggleBtn = document.querySelector('#sidebarToggle')

  if (!sideBar) return

  const saved = localStorage.getItem(SIDEBAR_KEY);
  const isExpanded = saved === 'true' ? true : (saved === 'false' ? false : true); // Default to expanded
  
  if (isExpanded) {
    sideBar.classList.add('expanded')
  } else {
    sideBar.classList.remove('expanded')
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      sideBar.classList.toggle('expanded')
      const isExpended = sideBar.classList.contains('expanded')
      localStorage.setItem(SIDEBAR_KEY, isExpended)
    })
  }
}