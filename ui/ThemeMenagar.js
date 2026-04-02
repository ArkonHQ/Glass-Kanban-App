
const STORAGE_KEY = 'glass-theme'  
const DEFAULT_THEME = 'dark'  

let currentTheme = DEFAULT_THEME  
let toastTimeout = null  

export function showToast(message, duration = 1800) {
  try {
    const existingToast = document.querySelector('#themeToast')  
    if (existingToast) existingToast.remove()  

    const toast = document.createElement('div')  
    toast.id = 'themeToast'  
    toast.className = 'theme-toast'  
    toast.innerHTML = `
      <i class="fas ${message.includes('Light') ? 'fa-sun' : 'fa-moon'}"></i>
      <span>${message}</span>
    `  
    document.body.appendChild(toast)  

    setTimeout(() => toast.classList.add('show'), 10)  

    if (toastTimeout) clearTimeout(toastTimeout)  
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show')  
      setTimeout(() => toast.remove(), 300)  
    }, duration)  
  } catch (error) {
    console.warn('Toast failed:', error)  
  }
}

function applyTheme(theme) {
  try {
    document.documentElement.setAttribute('data-theme', theme)  
    window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }))  
  } catch (error) {
    console.warn('Failed to apply theme:', error)  
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme)  
    return true  
  } catch (error) {
    console.warn('Failed to save theme:', error)  
    if (error.name === 'QuotaExceededError') {
      showToast('Storage full. Theme not saved.', 'warning')  
    }
    return false  
  }
}

function loadTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)  
    if (saved && (saved === 'dark' || saved === 'light')) {
      return saved  
    }
    return null  
  } catch (error) {
    console.warn('Failed to load theme:', error)  
    return null  
  }
}

export function themeToggle() {
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark'  
  currentTheme = newTheme  

  applyTheme(currentTheme)  
  saveTheme(currentTheme)  

  const message = currentTheme === 'dark'
    ? '🌙 Dark mode activated'
    : '☀️ Light mode activated'  
  showToast(message)  

  return currentTheme  
}

export function getCurrentTheme() {
  return currentTheme  
}

export function setTheme(theme) {
  if (theme !== 'dark' && theme !== 'light') return  
  currentTheme = theme  
  applyTheme(theme)  
  saveTheme(theme)  
}

export function initThemeManager() { 
  const savedTheme = loadTheme()  

  if (savedTheme) {
    currentTheme = savedTheme  
    applyTheme(currentTheme)  
  } else {
    currentTheme = DEFAULT_THEME  
    applyTheme(currentTheme)  
  }
  if (window.matchMedia) {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')  
    
    const handleSystemChange = (e) => {
      const hasUserPreference = localStorage.getItem(STORAGE_KEY) !== null  
      if (!hasUserPreference) {
        const systemTheme = e.matches ? 'dark' : 'light'  
        setTheme(systemTheme)  
      }
    }  
    
    mediaQuery.addEventListener('change', handleSystemChange)  
  }
}

export function createThemeSwitcher(containerId) {
  const container = document.querySelector(containerId)  
  if (!container) return  

  const current = getCurrentTheme()  

  container.innerHTML = `
    <button class="theme-switcher-btn" id="themeSwitcherBtn">
      <i class="fas ${current === 'dark' ? 'fa-moon' : 'fa-sun'}"></i>
      <span>${current === 'dark' ? 'Dark' : 'Light'}</span>
    </button>
  `  

  const btn = document.querySelector('#themeSwitcherBtn')  
  if (btn) {
    btn.addEventListener('click', () => {
      themeToggle()  
      const newTheme = getCurrentTheme()  
      btn.innerHTML = `
        <i class="fas ${newTheme === 'dark' ? 'fa-moon' : 'fa-sun'}"></i>
        <span>${newTheme === 'dark' ? 'Dark' : 'Light'}</span>
      `  
    })  
  }
}