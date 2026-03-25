import { COLORS, STATUS_MAP,} from "./constants.js"


export function getPriorityIconColor (priority) {
  const key = (priority || '').toLowerCase()
  return COLORS.priority[key] || COLORS.priority.low
}

export function getStatusIconColor (status) {
  const mapped = STATUS_MAP [(status || '').toLowerCase()] || 'doing'
  return COLORS.status[mapped] || COLORS.status.doing
}

export function getStatusDisplay (status) {
  const map ={
    doing: 'Doing',
    done: 'Done',
    hold: 'Hold',
  }
  return map[status] || status
}

export function getPriorityDisplay (priority) {
  const map ={
    low: 'Low',
    medium: 'Medium',
    high: 'High'  
  }
  return map[priority] || priority
}


export function formatDueInfo (dueDate) {
  if(!dueDate) return {dueText: '', dueColor: '#6c757d'}
  
  const today = new Date ();
  const due = new Date (dueDate)
  const diffDays = Math.ceil((due - today) / (1000 * 60 * 60 * 24))

  if (diffDays < 0) {
    return {dueText: 'Overdue', dueColor: '#dc3545'} 
  }else if (diffDays === 0){
    return {dueText: 'Today', dueColor: COLORS.remainDate.today ||'rgb(255, 138, 138)'}
  }else if (diffDays === 1){
    return {dueText: 'Tomorrow', dueColor: COLORS.remainDate.tomorrow||'#ddc477'}
  }else {
    return {dueText: `${diffDays} days left`, dueColor: COLORS.remainDate.overdue ||'#6c757d'}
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