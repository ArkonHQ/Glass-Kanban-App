import { showAddTaskForm as formHtml } from "./addTaskForm.js";
import TaskFeatures from "../../../features/tasks/tasks.js";
import { renderBoard } from './render.js';

export function showAddTaskForm (defaultStatus = 'doing') {
  const modal = document.querySelector('.theMiddleOfTheScreen') 
  if (modal){
    modal.innerHTML = formHtml()
  }
  const titleField = modal.querySelector('.input-glass')
  if (titleField) titleField.value = ''

  const defaultPriorityRadio = modal.querySelector('input[name="priority"][value="medium"]')
  if (defaultPriorityRadio) defaultPriorityRadio.checked = true

  const statusMap ={
    doing: 'InProgress',
    done: 'Done',
    hold: 'Hold'
  }

  const radioValue = statusMap[defaultStatus]
  const statusRadio = modal.querySelector(`input[name="status"][value="${radioValue}"]`)
  if (statusRadio) statusRadio.checked = true;

  modal.style.display = 'flex'


}