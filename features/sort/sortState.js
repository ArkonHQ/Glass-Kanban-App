

const SortState = { 
  _currentSort: [],
  _weight: {
    low: 1, medium: 2, high: 3 
  },

  strategies :{
    'priority:desc': (a, b) => SortState._weight[b.priority] - SortState._weight[a.priority],
    'priority:asc':  (a, b) => SortState._weight[a.priority] - SortState._weight[b.priority],
    'date:asc': (a,b) => new Date(a.date) - new Date(b.date),
    'date:desc': (a,b) => new Date (b.date) - new Date(a.date),
    'title:asc': (a,b) => a.title?.localeCompare(b.title) || 0,
    'title:desc': (a,b) => b.title?.localeCompare(a.title) || 0, 
  },

  compose (...fns) {
  return (a,b) =>{
    for (const fn of fns) {
      const result = fn(a,b)
      if (result !== 0) return result
      }
    return 0
  }
  },

  setSort(...criteria) {
    this._currentSort = criteria.flat()
    return this
  },
  addSort (criteria) {
      this._currentSort.push(criteria)
      return this
  },
  removeSort (criteria) {
    this._currentSort = this._currentSort.filter(c => c !== criteria)
    return this
  },

  clear (){
    this._currentSort = []
    return this
  },

  replaceState (sortCriteria) {
    this._currentSort = sortCriteria
    return this
  },

  get current () {
    return [...this._currentSort]
  },

  apply (tasks) {
      if (!tasks?.length) return []
      if (this._currentSort.length === 0 ) return [...tasks]

      const fns = this._currentSort
      .map (key => this.strategies[key]).
      filter(Boolean)

      return [...tasks].sort(this.compose(...fns))
  },
}

export default SortState 