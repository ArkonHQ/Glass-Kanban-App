

export let tasks = []

export const columns = {
  doing: [],
  done: [],
  hold: []
}

export function updateColumns () {
  columns.doing = tasks.filter (t => t.status === 'doing')
  columns.done = tasks.filter (t => t.status === 'done')
  columns.hold = tasks.filter (t => t.status === 'hold')
}