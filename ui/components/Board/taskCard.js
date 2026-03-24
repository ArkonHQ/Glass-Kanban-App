import { renderTaskCardHtml } from './cardRerender.js';

export function createTaskCard(task) {
  const html = renderTaskCardHtml(task);
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = html;
  return tempDiv.firstElementChild;
}