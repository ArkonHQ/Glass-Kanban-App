import TaskFeatures from "../../features/tasks/tasks.js";
import App from "../../app.js";
import { renderBoard } from "../components/Board/render.js";

export function initFilterSort() {
  document.addEventListener('click', (e) => {
    const filterOption = e.target.closest ('.filter-option')
    if (filterOption) {
      e.preventDefault ()
      const filterValue = filterOption.dataset.filter 
      if (filterValue){
        App.setFilter(filterValue)
        renderBoard ()
      
      
      document.querySelectorAll('.filter-option').forEach(opt => opt.classList.remove('active'))
      filterOption.classList.add('active')

      const dropdown = document.querySelector('#filterDropdown')
      if (dropdown) dropdown.classList.remove('show')
    }
  }

  const sortOption = e.target.closest ('.sort-option')
  if (sortOption) {
    e.preventDefault()
    const sortValue = sortOption.dataset.sort
    if (sortValue){
      App.setSort (sortValue)
      renderBoard ()

      document.querySelectorAll('.sort-option').forEach(opt => opt.classList.remove ('active'))
      sortOption.classList.add ('active')

      const dropdown  = document.querySelector('#sortDropdown')
      if (dropdown) dropdown.classList.remove ('show')
    } 
  }
  })
}