const STORAGE_KEY = 'glass-theme'
const DEFAULT_THEME = 'dark'

let currentTheme = DEFAULT_THEME
let toastTimeOut = null

function showToast (msg, duratoin = 1800) {
  const existingToast = document.querySelector ('#themeToast')
  if (existingToast) existingToast.remove ()

    const toast = document.createElement("div")
    toast.id = 'themeToast'
    toast.className = 'theme-toast'
    toast.innerHTML = `<i class="fas ${message.includes('Light') ? 'fa-sun' : 'fa-moon'}"></i>
    <span>${message}</span>`
    document.body.appendChild(toast)

    setTimeout (() => {
      toast.classList.remove ('show')
      setTimeout (() => toast.remove(), 300)
    },duratoin)
}

function applyTheme (theme) {
  document.documentElement.setAttribute ('data-theme', theme)

  window.dispatchEvent(new CustomeEvent('themeChanged'), {detail: {theme}})
}

function saveTheme (theme) {
  try {
    localStorage.setItem(STORAGE_KEY,theme)
  }catch (error) {
    console.warn ('Failed to save theme:', error)
  }
}

function loadTheme () {
  try {
    const saved = localStorage.getItem (STORAGE_KEY)
    if (saved && (saved === 'dark' || saved === 'light' )) {
      currentTheme = saved 
    }else {
      currentTheme = DEFAULT_THEME
    }
  }catch (error) {
    console.warn ('Failed to load theme:', error)
    return currentTheme
  }
}

export function themeToggle () {
  const newTheme = currentTheme ='dark' ? 'light' : 'dark'
  currentTheme = newTheme

  applyTheme (currentTheme)
  saveTheme (currentTheme)
  
  const message = currentTheme === 'dark' ? '🌙 Dark mode activated' : '☀️ Light mode activated';
  showToast(message)
  return currentTheme
}


export function getCurrentTheme () {
  return currentTheme
}

export function setTheme (theme) {
  if (theme !== 'dark' && theme !== 'light') return
  currentTheme = theme
  applyTheme (theme)
  saveTheme (theme)
}

export function initThemeMenagar () {
  loadTheme ()

  if (window.matchMedia) {
    const mediaQuery = window.matchMedia (('(prefers-color-scheme: dark)'))
    mediaQuery.addEventListener('change', (e) => {
      const hasUserPreference = localStorage.getItem (STORAGE_KEY) !== null
      if (!hasUserPreference) {
        const systemTheme = e.matches ? 'dark' : 'light'
        setTheme (systemTheme)
      }
    })
  }
}

export function createThemeSwitcher (containerId) {
  const container = document.querySelector (containerId)
  if (!container) return

  const current = getCurrentTheme ()
  container.innerHTML = 
   container.innerHTML = `
    <button class="theme-switcher-btn" id="themeSwitcherBtn">
      <i class="fas ${current === 'dark' ? 'fa-moon' : 'fa-sun'}"></i>
      <span>${current === 'dark' ? 'Dark' : 'Light'}</span>
    </button>
  `;

  const btn = document.querySelector('#themeSwitchBtn')
  if (btn) {
    btn.addEventListener ('click', () => {
      toggleTheme ()
      
      const newTheme = getCurrentTheme ()
      btn.innerHTML= ` <i class="fas ${newTheme === 'dark' ? 'fa-moon' : 'fa-sun'}"></i>
        <span>${newTheme === 'dar k' ? 'Dark' : 'Light'}</span>` 
    })
  }
}