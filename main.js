import App from "./app";

document.addEventListener('DOMContentLoaded', () =>{
  renderBoard()
  setupAddTask()
  setupDelete ()
  setupDragAndDrop ()
});

function renderBoard () {
  const board = document.querySelector('#task-column')
  if (!board) return;

  const columns = App.columns
  const columnNames = ['doing', 'done', 'hold'];
  const columnTitles = {doing: 'Doing', done:'Done', hold:'Hold'}
  
  board.innerHTML = columnNames.map (status => `
    <div `) 
}