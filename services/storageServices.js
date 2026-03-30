const STORAGE_KEY = 'kanban_state'
const VERSION = 1

export function save (state) {
  try {
    const data = {
      version: VERSION,
      state: state,
      savedAt: new Date().toISOString(),
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    return true
  } catch (error) {
    console.error('Failed to save state:', error)
    return false
  }
}

export function load () {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null

    const data = JSON.parse(raw)
    if(data.version !== VERSION){
      console.warn('Storage version mismatch. Data may be incompatible.')
      return null
    }
    return data.state
  }catch (error) {
    console.error('Failed to load state:', error)
    return null
  }
}

export function clear () {
  try {
    localStorage.removeItem (STORAGE_KEY)
    return true
  } catch (error) {
    console.error('Failed to clear state:', error)
    return false
  }
}

export function saveSidebarState (isCollapased) {
  try {
    localStorage.setItem('sidebarCollapased', JSON.stringify(isCollapased))
    return true
  }catch (error) {
    console.error('Failed to save sidebar:', error)
    return false
  }
}

export function loadSidebarState () {
  try {
    const raw = localStorage.getItem('sidebarCollpased')
    if (!raw) return null
    
    try {
      return JSON.parse (raw)
    }catch (parseError) {
      console.war ('Invalid sidebar state in storage, removing it.')
      localStorage.removeItem('sidebarCollpased')
      return null
    }
  }
  catch (error) {
    console.error ('Failed to load sidebar:', error)
    return null
  }
}


