  import {loadSidebarState, saveSidebarState} from '../../services/storageServices.js'



export function initSidebar () {
  
const sideBar = document.querySelector('#sidebar')
const toggleBtn = document.querySelector('#sidebarToggle')

  if (!sideBar && !toggleBtn) return 

  const saved = loadSidebarState ()
  if (saved === true) {
    sideBar.classList.add('expanded')
  } else {
    sideBar.classList.remove('expanded')
  }


  toggleBtn.addEventListener ('click', () => {
  sideBar.classList.toggle('expanded')
  const isExpended = sideBar.classList.contains('expanded')
  saveSidebarState(isExpended)
  })
}