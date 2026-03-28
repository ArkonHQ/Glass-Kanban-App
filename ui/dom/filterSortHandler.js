// ui/dom/filterSortHandler.js
import App from "../../app.js";
import { renderBoard } from "../components/Board/render.js";

/**
 * Synchronizes the UI with the current filter and sort state in App.
 * Called after every board render to apply the 'selected' class
 * to the matching filter and sort options.
 */
export function syncFilterSortUI() {
  // Determine current active filter (priority OR status)
  let currentFilter = null;
  if (App.filters.priority) {
    currentFilter = `priority:${App.filters.priority}`;
  } else if (App.filters.status) {
    currentFilter = `status:${App.filters.status}`;
  }

  // Determine current sort (first criterion)
  const sortArray = App.sorts.current;
  let currentSort = sortArray.length > 0 ? sortArray[0] : null;

  // Apply 'selected' class to filter options
  document.querySelectorAll('.filter-option').forEach(opt => {
    if (opt.dataset.filter === currentFilter) {
      opt.classList.add('selected');
    } else {
      opt.classList.remove('selected');
    }
  });

  // Apply 'selected' class to sort options
  document.querySelectorAll('.sort-option').forEach(opt => {
    if (opt.dataset.sort === currentSort) {
      opt.classList.add('selected');
    } else {
      opt.classList.remove('selected');
    }
  });
}

export function initFilterSort() {
  // Handle filter option clicks
  document.addEventListener('click', (e) => {
    const filterOption = e.target.closest('.filter-option');
    if (filterOption) {
      e.preventDefault();
      const filterValue = filterOption.dataset.filter;
      if (filterValue) {
        App.setFilter(filterValue);
        renderBoard();  // Re-render board -> syncFilterSortUI will be called inside renderBoard
      }
    }

    // Handle sort option clicks
    const sortOption = e.target.closest('.sort-option');
    if (sortOption) {
      e.preventDefault();
      const sortValue = sortOption.dataset.sort;
      if (sortValue) {
        App.setSort(sortValue);
        renderBoard();
      }
    }

    // Handle "Clear Filters" button
    const clearFiltersBtn = e.target.closest('#clearFiltersBtn');
    if (clearFiltersBtn) {
      e.preventDefault();
      App.filters.clear();
      const searchInput = document.querySelector('.search-box input');
      if (searchInput) searchInput.value = '';
      renderBoard();
    }

    // Handle "Reset Sort" button
    const resetSortBtn = e.target.closest('#resetSortBtn');
    if (resetSortBtn) {
      e.preventDefault();
      App.sorts.clear();
      renderBoard();
    }
  });
}