

export function initDatePicker (modalElement) {
  const dateInput = modalElement.querySelector ('.date')
  const monthSelect = modalElement.querySelector ('.month-select')
  const daySelect = modalElement.querySelector ('.day-select')
  const yearSelect = modalElement.querySelector ('.year-select')
  const presetChips = modalElement.querySelectorAll ('.preset-chip')

  if (!dateInput) return 

  function updateDateInput (year, month, day) {
    const formattedDate = `${year}-${String(month).padStart(2,'0')}-${String(day).padStart(2, '0')}`
    
    dateInput.value = formattedDate

    if (monthSelect) monthSelect.value = month
    if (daySelect) daySelect.value = day
    if (yearSelect) yearSelect.value = year
  }

  function updateFromSelects () {
    const month = monthSelect?.value
    const day = daySelect?.value
    const year = yearSelect?.value
    if (month && day && year){
      updateDateInput (year, month, day)
    }
  }
   
  presetChips.forEach(chip => {
    chip.addEventListener('click', (e) => {
      const daysOffset = parseInt(chip.dataset.days, 10);
      const date = new Date();
      date.setDate(date.getDate() + daysOffset);
      const year = date.getFullYear();
      const month = date.getMonth() + 1;
      const day = date.getDate();
      updateDateInput(year, month, day);
    });
  });

    if (monthSelect) monthSelect.addEventListener('change', updateFromSelects)
    if (yearSelect) yearSelect.addEventListener('change', updateFromSelects)
    if (daySelect) daySelect.addEventListener('change', updateFromSelects)

      const today = new Date ()
      updateDateInput(today.getFullYear(), today.getMonth()+1, today.getDate()) 
  
}