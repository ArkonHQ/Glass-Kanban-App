const SortState = { 
  _currentSort: [],
  _weight: {
    low: 1, medium: 2, high: 3 
  },

strategies: {

  'priority:asc': (a, b) => {
    const aWeight = SortState._weight[a.priority?.toLowerCase()] ?? 0 
    const bWeight = SortState._weight[b.priority?.toLowerCase()] ?? 0 
    return aWeight - bWeight 
  },
  'priority:lowToHigh': (a, b) => { // alias for asc
    const aWeight = SortState._weight[a.priority?.toLowerCase()] ?? 0 
    const bWeight = SortState._weight[b.priority?.toLowerCase()] ?? 0 
    return aWeight - bWeight 
  },
  'priority:desc': (a, b) => {
    const aWeight = SortState._weight[a.priority?.toLowerCase()] ?? 0 
    const bWeight = SortState._weight[b.priority?.toLowerCase()] ?? 0 
    return bWeight - aWeight 
  },
  'priority:highToLow': (a, b) => {
    const aWeight = SortState._weight[a.priority?.toLowerCase()] ?? 0 
    const bWeight = SortState._weight[b.priority?.toLowerCase()] ?? 0 
    return bWeight - aWeight 
  },
  'dueDate:asc': (a, b) => {
    const aDate = a.dueDate ? new Date(a.dueDate) : 0 
    const bDate = b.dueDate ? new Date(b.dueDate) : 0 
    return aDate - bDate 
  },
  'dueDate:desc': (a, b) => {
    const aDate = a.dueDate ? new Date(a.dueDate) : 0 
    const bDate = b.dueDate ? new Date(b.dueDate) : 0 
    return bDate - aDate 
  },
  'title:asc': (a, b) => a.title?.localeCompare(b.title) || 0,
  'title:desc': (a, b) => b.title?.localeCompare(a.title) || 0,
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
      .map(key => this.strategies[key])
      .filter(Boolean) 

    return [...tasks].sort(this.compose(...fns)) 
  },
} 

export default SortState 