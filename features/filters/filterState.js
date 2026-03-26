const FilterState = {
  priority: null,
  status: null,
  search: '',

  setPriority(p) {
    this.priority = p
    return this
  },
  
  setStatus(s) {
    this.status = s
    return this
  },

  setSearch(query) {
    this.search = (query || '').toLowerCase()
    return this
  },

  apply(tasks) {
    if (!tasks || !Array.isArray(tasks)) return []
    
    let filtered = [...tasks]

    if (this.priority) {
      filtered = filtered.filter(t => t.priority === this.priority)
    }

    if (this.status) {
      filtered = filtered.filter(t => t.status === this.status)
    }

    if (this.search) {
      filtered = filtered.filter(t => t.title?.toLowerCase().includes(this.search))
    }

    return filtered
  },

  set active ({priority, status, search}) {
    this.priority = priority ?? null
    this.status = status ?? null
    this.search = search?.toLowerCase() ?? ''
  },

  replaceState (activeFilter) {
    this.active = activeFilter
    return this
  },

  get active() {
    return {
      priority: this.priority,
      status: this.status,
      search: this.search,
    }
  },

  hasActive() {
    return this.priority !== null || this.status !== null || this.search !== ''
  },

  clear() {
    this.priority = null
    this.status = null
    this.search = ''
    return this 
  }
}

export default FilterState