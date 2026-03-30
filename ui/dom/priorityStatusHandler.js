import App from "../../app.js";
import { renderBoard } from "../components/Board/render.js";
import { renderTaskCardHtml } from "../components/Board/cardRerender.js";

// priorityStatusHandler.js
export function setupPriorityStatusHandler() {
  const permanentParent = document.querySelector('#board-container')
  if (!permanentParent) return;

  permanentParent.addEventListener('click', (e) => {
    // Status change
    const statusItem = e.target.closest('.status-item');
    if (statusItem) {
      e.preventDefault();
      const newStatus = statusItem.dataset.value;
      const card = statusItem.closest('.card');
      if (!card) return;
      const taskId = parseInt(card.dataset.id);
      const currentTask = App.rawTasks.find(t => t.id === taskId);
      if (!currentTask || currentTask.status === newStatus) return;
      
      const targetTasks = App.columns[newStatus] || [];
      const targetIndex = targetTasks.length;

      App.moveTask(taskId, targetIndex, newStatus);
      renderBoard();
      return;
    }

    const priorityItem = e.target.closest('.priority-item');
    if (priorityItem) {
      e.preventDefault();
      const newPriority = priorityItem.dataset.value;
      const card = priorityItem.closest('.card');
      if (!card) return;
      const taskId = parseInt(card.dataset.id);
      const currentTask = App.rawTasks.find(t => t.id === taskId);
      if (!currentTask || currentTask.priority === newPriority) return;

      App.updateTask(taskId, { priority: newPriority });
      renderBoard();
    }
  });
}