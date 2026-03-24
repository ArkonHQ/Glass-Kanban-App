export function getStatusDisplay (status) {
  const map ={
    doing: 'Doing',
    done: 'Done',
    hold: 'Hold',
  }
  return map[status] || status
}

export function getStatusIconColor (status) {
  switch (status) {
    case 'done' : return '#40e0d0'
    case 'doing': return '#a0d8ff'
    case 'hold' : return '#ffd700'
    default: return '#a0d8ff'
    }
}

export function getPriorityDisplay (priority) {
  const map ={
    low: 'Low',
    medium: 'Medium',
    high: 'High'  
  }
  return map[priority] || priority
}

export function getPriorityIconColor (priority) {
  switch (priority){
  case 'low' : return '#63e6be'
  case 'medium': return '#ffd966'
  case 'high': return '#ff8a8a'
  default: return '#ffd966'
  }
}

export function formatDueInfo (dueDate) {
  if(!dueDate) return {dueText: '', dueColor: '#6c757d'}
  
  const today = new Date ();
  const due = new Date (dueDate)
  const diffDays = Math.ceil((due - today) / (1000 * 60 * 60 * 24))

  if (diffDays < 0) {
    return {dueText: 'Overdue', dueColor: '#dc3545'}  // fixed typo
  }else if (diffDays === 0){
    return {dueText: 'Today', dueColor:'rgb(255, 138, 138)'}
  }else if (diffDays === 1){
    return {dueText: 'Tomorrow', dueColor: '#ddc477'}
  }else {
    return {dueText: `${diffDays} days left`, dueColor: '#6c757d'}
  }
}

export function escapeHtml(str) {
  if (!str) return ''
  return str 
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;')
}