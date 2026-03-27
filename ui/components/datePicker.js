




export function initDatePicker(container) {

  const dateInput = container.querySelector('.date');

  const monthSelect = container.querySelector('.month-select') || container.querySelector('.editpanel-month-select');
  const daySelect = container.querySelector('.day-select') || container.querySelector('.editpanel-day-select');
  const yearSelect = container.querySelector('.year-select') || container.querySelector('.editpanel-year-select');

  if (!monthSelect || !daySelect || !yearSelect) return;

  const presetChips = container.querySelectorAll('.preset-chip, .editpanel-preset-chip');

  function updateDateInput(year, month, day) {
    if (dateInput) {
      const formattedDate = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      dateInput.value = formattedDate;
    }
    monthSelect.value = month;
    daySelect.value = day;
    yearSelect.value = year;
  }

  if (monthSelect.options.length === 0) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    monthSelect.innerHTML = '';
    months.forEach((m, idx) => {
      const option = document.createElement('option');
      option.value = idx + 1;
      option.textContent = m;
      monthSelect.appendChild(option);
    });
  }

  if (yearSelect.options.length === 0) {
    const currentYear = new Date().getFullYear();
    yearSelect.innerHTML = '';
    for (let y = currentYear - 5; y <= currentYear + 5; y++) {
      const option = document.createElement('option');
      option.value = y;
      option.textContent = y;
      yearSelect.appendChild(option);
    }
  }

  function updateDays() {
    const year = parseInt(yearSelect.value);
    const month = parseInt(monthSelect.value);
    if (isNaN(year) || isNaN(month)) return;

    const daysInMonth = new Date(year, month, 0).getDate();
    const currentDay = parseInt(daySelect.value) || 1;

    daySelect.innerHTML = '';
    for (let d = 1; d <= daysInMonth; d++) {
      const option = document.createElement('option');
      option.value = d;
      option.textContent = d;
      daySelect.appendChild(option);
    }

    if (currentDay <= daysInMonth) daySelect.value = currentDay;
    else daySelect.value = daysInMonth;

    if (dateInput) {
      const formatted = `${yearSelect.value}-${String(monthSelect.value).padStart(2, '0')}-${String(daySelect.value).padStart(2, '0')}`;
      dateInput.value = formatted;
    }
  }

  monthSelect.addEventListener('change', updateDays);
  yearSelect.addEventListener('change', updateDays);
  presetChips.forEach(chip => {
    chip.addEventListener('click', (e) => {
      const daysOffset = parseInt(chip.getAttribute('data-days'), 10);
      const targetDate = new Date();
      targetDate.setDate(targetDate.getDate() + daysOffset);
      const year = targetDate.getFullYear();
      const month = targetDate.getMonth() + 1;
      const day = targetDate.getDate();

      monthSelect.value = month;
      yearSelect.value = year;
      updateDays(); // this updates the day options
      daySelect.value = day;
      if (dateInput) {
        dateInput.value = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      }
    });
  });

  const today = new Date();
  monthSelect.value = today.getMonth() + 1;
  yearSelect.value = today.getFullYear();
  updateDays();
  daySelect.value = today.getDate();
  if (dateInput) {
    dateInput.value = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  }
}