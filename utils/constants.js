
export const COLORS = {
  priority: {
    low: 'rgb(99, 230, 190)',
    medium: 'rgb(255, 217, 102)',
    high: 'rgb(255, 138, 138)'
  },
  status: {
    done: '#40e0d0',
    doing: '#a0d8ff',
    hold: '#ffd700'
  },
  remainDate: {
    today: 'rgb(255, 138, 138)',
    tomorrow: 'rgb(255, 217, 102)',
    overdue: '#a0d8ff'
  }
}

export const STATUS_MAP = {
  done: 'done',
  doing: 'doing',
  hold: 'hold',
  inprogress: 'doing',
  scheduled : 'scheduled'
}

export const COLUMNS_CONFIG = [
  {
    status: 'doing',
    cssClass: 'column-in-Progress',
    icon: 'fa-solid fa-spinner',
    displayName: 'Doing',
    countClass: 'doing-count'
  },
  {
    status: 'done',
    cssClass: 'column-Done',
    icon: 'fa-solid fa-circle-check',
    displayName: 'Done',
    countClass: 'done-count',
  },
  {
     status: 'hold',
    cssClass: 'column-Hold',
    icon: 'fa-regular fa-pause-circle',
    displayName: 'Hold',
    countClass: 'hold-count',
  }
]