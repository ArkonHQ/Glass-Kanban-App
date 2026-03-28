import TaskFeatures from "../../features/tasks/tasks.js";
import App from "../../app.js";
import { renderBoard } from "../components/Board/render.js";
import FilterState from "../../features/filters/filterState.js";
import SortState from "../../features/sort/sortState.js";

export function initFilterSort() {
  document.addEventListener('click', (e) => {
    const filterOption = e.target.closest('.filter-option');
    if (filterOption) {
      e.preventDefault();
      const filterValue = filterOption.dataset.filter;
      if (filterValue) {
        App.setFilter(filterValue);
        renderBoard();

        document.querySelectorAll('.filter-option').forEach(opt => opt.classList.remove('selected'));
        filterOption.classList.add('selected');

        const dropdown = document.querySelector('#filterDropdown');
        if (dropdown) dropdown.classList.remove('show');
      }
    const clearBtn = document.querySelector('#clearFiltersBtn')
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
      e.preventDefault()
      App.filters.clear()
      const searchInput = document.querySelector('search-box')
      if (searchInput) searchInput.value = ''
      renderBoard()
      document.querySelectorAll('.filter-option').forEach(opt => opt.classList.remove ('selected'))
      })
    }
    }

    const sortOption = e.target.closest('.sort-option');
    if (sortOption) {
      e.preventDefault();
      const sortValue = sortOption.dataset.sort;
      if (sortValue) {
        App.setSort(sortValue);
        renderBoard();

        document.querySelectorAll('.sort-option').forEach(opt => opt.classList.remove('selected'));
        sortOption.classList.add('selected');

        const dropdown = document.querySelector('#sortDropdown');
        if (dropdown) dropdown.classList.remove('show');
      }
      const resetBtn = document.querySelector('#resetSortBtn')
      if (resetBtn) {
        resetBtn.addEventListener('click', (e) => {
          e.preventDefault()
          App.sorts.clear()
          renderBoard()
          document.querySelectorAll('.sort-option').forEach(opt => opt.classList.remove('selected'))
        })
      }
    }
  });
}