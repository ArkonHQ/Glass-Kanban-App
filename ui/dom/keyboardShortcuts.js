import { showAddTaskForm } from "../components/Board/addTaskModal.js";
import { hideModal, showModal, setFormValues } from "../components/Board/modalUI.js";
import { closeSidePanel } from "../panel/sidePanel.js";


export function initKeyboardShortcuts() {

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'j' || e.key === 'J') {
      e.preventDefault()
      setFormValues ('doing', 'low')
      showModal()
    }
    if (e.key === 'Escape'){
      e.preventDefault()
      hideModal ()
    }
    if (e.key === 'Escape') {
      e.preventDefault ()
      closeSidePanel ()
    }
  });
}