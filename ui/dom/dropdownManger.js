
export function initDropdowns () {
  const buttonToDropdown = {
    '.options-btn': '.options-dropdown',
    '.status-btn': '.status-dropdown',
    '.priority-btn': '.priority-dropdown',
    '.filter-btn': '#filterDropdown',
    '.sort-btn': '#sortDropdown',
  };

  function closeAllDropdowns() {
    const allDropdowns = document.querySelectorAll(
      '.options-dropdown.show, .status-dropdown.active, .priority-dropdown.active, #filterDropdown.open, #sortDropdown.open'
    );
    allDropdowns.forEach(drop => drop.classList.remove('show'));
    allDropdowns.forEach(drop => drop.classList.remove('active'));
    allDropdowns.forEach(drop => drop.classList.remove('open'));
  }

  document.addEventListener('click', (e) => {
    let clickedButton = null;
    let dropdownSelector = null;
    for (const [btnClass, dropSelector] of Object.entries(buttonToDropdown)) {
      const btn = e.target.closest(btnClass);
      if (btn) {
        clickedButton = btn;
        dropdownSelector = dropSelector;
        break;
      }
    }

    if (clickedButton && dropdownSelector) {
      e.preventDefault();
      e.stopPropagation();

      let dropdown = null;
      if (clickedButton.closest('.card')) {
        dropdown = clickedButton.closest('.card').querySelector(dropdownSelector);
      }
      else if (clickedButton.closest('.app-header')) {
        dropdown = clickedButton.closest('.app-header').querySelector(dropdownSelector);
      }

      if (dropdown) {
        closeAllDropdowns();
        
        dropdown.classList.toggle('show');
        dropdown.classList.toggle('active');
        dropdown.classList.toggle('open');
      }
      return;
    }

    const anyOpen = document.querySelector(
      '.options-dropdown.show, .status-dropdown.active, .priority-dropdown.active, #filterDropdown.open, #sortDropdown.open'
    );
    if (anyOpen && !anyOpen.contains(e.target)) {
      closeAllDropdowns();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllDropdowns();
    }
  });
}