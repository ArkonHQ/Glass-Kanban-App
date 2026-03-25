import { getModal, hideModal } from '../components/Board/modalUI.js';
import { createTaskFromModal } from '../../services/taskCreationService.js';
import TaskFeatures from '../../features/tasks/tasks.js';
import TasksStore from '../../core/store/taskStore.js';

export function setupModalHandler() {
  const modal = getModal();
  if (!modal) return;

  const doneBtn = modal.querySelector('.done-btn');
  const cancelBtn = modal.querySelector('.cancel-btn');

  doneBtn.addEventListener('click', async () => {
    const success = await createTaskFromModal();
    if (success) {
      new Date () 
      hideModal()
    }
  });

  if (cancelBtn) {
    cancelBtn.addEventListener('click', () => hideModal());
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) hideModal();
  });
}
