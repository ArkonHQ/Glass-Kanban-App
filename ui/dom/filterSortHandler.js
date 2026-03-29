


import App from "../../app.js";
import { renderBoard } from "../components/Board/render.js";

let searchTimeout = null;
let shouldFocusSearch = false;

export function syncFilterSortUI() {
  let currentFilter = null;
  if (App.filters.priority) {
    currentFilter = `priority:${App.filters.priority}`;
  } else if (App.filters.status) {
    currentFilter = `status:${App.filters.status}`;
  }

  const sortArray = App.sorts.current;
  let currentSort = sortArray.length > 0 ? sortArray[0] : null;

  document.querySelectorAll('.filter-option').forEach(opt => {
    if (opt.dataset.filter === currentFilter) {
      opt.classList.add('selected');
    } else {
      opt.classList.remove('selected');
    }
  });

  document.querySelectorAll('.sort-option').forEach(opt => {
    if (opt.dataset.sort === currentSort) {
      opt.classList.add('selected');
    } else {
      opt.classList.remove('selected');
    }
  });

  const searchInput = document.querySelector('#searchInputBoard');
  if (searchInput && searchInput.value !== (App.filters.search || '')) {
    searchInput.value = App.filters.search || '';
  }

  if (shouldFocusSearch) {
    const searchInput = document.querySelector('#searchInputBoard');
    if (searchInput) {
      searchInput.focus();
      const len = searchInput.value.length;
      searchInput.setSelectionRange(len, len);
    }
    shouldFocusSearch = false;
  }
}

export function initFilterSort() {
  document.addEventListener('click', (e) => {
    const filterOption = e.target.closest('.filter-option');
    if (filterOption) {
      e.preventDefault();
      const filterValue = filterOption.dataset.filter;
      if (filterValue) {
        if (searchTimeout) clearTimeout(searchTimeout);
        App.setFilter(filterValue);
        renderBoard();
      }
    }

    const sortOption = e.target.closest('.sort-option');
    if (sortOption) {
      e.preventDefault();
      const sortValue = sortOption.dataset.sort;
      if (sortValue) {
        if (searchTimeout) clearTimeout(searchTimeout);
        App.setSort(sortValue);
        renderBoard();
      }
    }

    const clearFiltersBtn = e.target.closest('#clearFiltersBtn');
    if (clearFiltersBtn) {
      e.preventDefault();
      if (searchTimeout) clearTimeout(searchTimeout);
      App.filters.clear();
      const searchInput = document.querySelector('#searchInputBoard');
      if (searchInput) searchInput.value = '';
      renderBoard();
    }

    const resetSortBtn = e.target.closest('#resetSortBtn');
    if (resetSortBtn) {
      e.preventDefault();
      if (searchTimeout) clearTimeout(searchTimeout);
      App.sorts.clear();
      renderBoard();
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'searchInputBoard') {
      const newValue = e.target.value;
      

      if (searchTimeout) clearTimeout(searchTimeout);

      searchTimeout = setTimeout(() => {
        App.setFilter('search:' + newValue);
        shouldFocusSearch = true; 
        renderBoard();
        searchTimeout = null;
      }, 30);
    }
  });
}