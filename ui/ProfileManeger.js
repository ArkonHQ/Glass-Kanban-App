import App from "../app.js";
import { renderProfile } from "./pages/Profile.js";
import { themeToggle } from "./ThemeMenagar.js"; 
let clockInterval = null;

export function initProfileManager() {
  updateClock();
  if (clockInterval) clearInterval(clockInterval);
  clockInterval = setInterval(updateClock, 1000);
  attachProfileEvents();
}

function updateClock() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const dateStr = now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const clockEl = document.querySelector('#liveClock');
  const dateEl = document.querySelector('#liveDate');
  if (clockEl) clockEl.textContent = timeStr;
  if (dateEl) dateEl.textContent = dateStr;
}

function attachProfileEvents() {
  // ✅ FIX: Use #profileView instead of #page-content
  const container = document.querySelector('#profileView');
  if (!container) {
    console.warn('Profile container not found');
    return;
  }

  const slider = document.querySelector('#glassSlider');
  const glassValue = document.querySelector('#glassValue');
  if (slider) {
    slider.addEventListener('input', (e) => {
      const val = e.target.value;
      if (glassValue) glassValue.textContent = val + 'px';
      App.updateProfile({ glassPercentage: parseInt(val) });
    });
  }

  const saveBtn = document.querySelector('#saveProfileBtn');
  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      const nameInput = document.querySelector('#profileNameInput');
      const bioInput = document.querySelector('#profileBioInput');
      const updates = {};
      if (nameInput) updates.name = nameInput.value.trim();
      if (bioInput) updates.bio = bioInput.value.trim();
      App.updateProfile(updates);
      refreshProfile();
      showToast('Profile updated');
    });
  }

  const themeBtn = document.querySelector('#themeSwitchInProfile')
  if (!themeBtn) return
  themeBtn?.addEventListener('click', themeToggle)
}

export function refreshProfile() {
  const container = document.querySelector('#profileView');
  if (container) {
    container.innerHTML = renderProfile(App);
    attachProfileEvents();
    updateClock();
  }
}

function showToast(msg) {
  let toast = document.querySelector('#profileToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'profileToast';
    toast.className = 'mac-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2000);
}

