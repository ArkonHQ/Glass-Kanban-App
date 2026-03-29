
export function getModal () {
  return document.querySelector('.theMiddleOfTheScreen')
}

export function showModal () {
  const modal = getModal ()
   if (!modal) return

  if (modal) modal.style.display = 'flex'
}

export function hideModal () {
  const modal = getModal () 
  if (modal) modal.style.display = 'none'
}

export function setFormValues (status , priority = 'medium') {
  const modal = getModal ()
  if (!modal) return

  const titleFailed = modal.querySelector ('.input-glass')
  if (titleFailed) titleFailed.value = ''

  const dateFailed = modal.querySelector('.date')
  if (dateFailed) dateFailed.vlaue = ''

  const priorityRadio = modal.querySelector (`input[name="priority"][vlaue="${priority}"]`)
  if (priorityRadio) priorityRadio.checked = true

  const statusMap = {doing: 'InProgress', done:'Done', hold:'Hold'}
  const radioValue = statusMap[status]
  const statusRadio = modal.querySelector(`input[name="status"][value="${radioValue}"]`)
  if (statusRadio) statusRadio.checked = true
} 

export function getFormData () {
  const modal = getModal()
  if (!modal) return null

  const title = modal.querySelector ('.input-glass').value.trim()
  const dueDate = modal.querySelector ('.date').value
  let status = modal.querySelector('input[name="status"]:checked')?.value
  let priority = modal.querySelector ('input[name="priority"]:checked')?.value
  const description = modal.querySelector('.description')?.value || ''

  const statusMap = {'InProgress': 'doing', 'Done': 'done', 'Hold': 'hold'}
  status = statusMap[status]

  return {title, dueDate, status, priority, description};
}