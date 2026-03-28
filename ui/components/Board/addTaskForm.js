

export function showAddTaskForm () {
  return `
  <div class="card form-card">

  <!-- priority badge – exactly as you wanted: just the circle -->
  <div class="priority">
    <i class="fa-solid fa-circle lowIcon" style="color: rgb(99, 230, 190);"></i>
  </div>

  <!-- title textarea -->
  <div class="title">
    <textarea class="input-glass" data-id="input-glass" placeholder="Task title" rows="2"></textarea>
  </div>

  <div class="description">
    <textarea class="input-glass" id="description" placeholder="Add a description... (optional)" rows="3"></textarea>
  </div>

  <!-- date picker with calendar icon -->
  <div class="dateParent date">
    <div class="date-picker-combo">
      <div class="date-header">
        <i class="fa-regular fa-calendar dateIcon" style="color:rgb(99, 230, 190)"></i>
        <span>Due date</span>
      </div>
      <div class="quick-presets">
        <button class="preset-chip" data-days="0">Today</button>
        <button class="preset-chip" data-days="1">Tomorrow</button>
        <button class="preset-chip" data-days="7">Next week</button>
      </div>
      <div class="date-group">
        <select class="month-select month">
          <option value="">Month</option>
          <option value="1">Jan</option>
          <option value="2">Feb</option>
          <option value="3">Mar</option>
          <option value="4">Apr</option>
          <option value="5">May</option>
          <option value="6">Jun</option>
          <option value="7">Jul</option>
          <option value="8">Aug</option>
          <option value="9">Sep</option>
          <option value="10">Oct</option>
          <option value="11">Nov</option>
          <option value="12">Dec</option>
        </select>
        
        <select class="day-select day">
          <option value="">Day</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
          <option value="7">7</option>
          <option value="8">8</option>
          <option value="9">9</option>
          <option value="10">10</option>
          <option value="11">11</option>
          <option value="12">12</option>
          <option value="13">13</option>
          <option value="14">14</option>
          <option value="15">15</option>
          <option value="16">16</option>
          <option value="17">17</option>
          <option value="18">18</option>
          <option value="19">19</option>
          <option value="20">20</option>
          <option value="21">21</option>
          <option value="22">22</option>
          <option value="23">23</option>
          <option value="24">24</option>
          <option value="25">25</option>
          <option value="26">26</option>
          <option value="27">27</option>
          <option value="28">28</option>
          <option value="29">29</option>
          <option value="30">30</option>
          <option value="31">31</option>
        </select>
        
        <select class="year-select year">
          <option value="">Year</option>
          <option value="2026">2026</option>
          <option value="2027">2027</option>
          <option value="2028">2028</option>
          <option value="2029">2029</option>
          <option value="2030">2030</option>
          <option value="2031">2031</option>
          <option value="2032">2032</option>
          <option value="2033">2033</option>
          <option value="2034">2034</option>
          <option value="2035">2035</option>
          <option value="2036">2036</option>
          <option value="2037">2037</option>
          <option value="2038">2038</option>
          <option value="2039">2039</option>
          <option value="2040">2040</option>
        </select>
      </div>
    </div>
  </div>

  <!-- priority selector (radio) -->
  <div class="priority-selector">
    <input type="radio" name="priority" id="priority-low" value="low" checked>
    <label for="priority-low" class="priority-option">
      <i class="fa-solid fa-circle" style="color: rgb(99, 230, 190);"></i>
      <span class="priority-label">Low</span>
    </label>
    <input type="radio" name="priority" id="priority-medium" value="medium">
    <label for="priority-medium" class="priority-option">
      <i class="fa-solid fa-circle" style="color: rgb(255, 217, 102);"></i>
      <span class="priority-label">Medium</span>
    </label>
    <input type="radio" name="priority" id="priority-high" value="high">
    <label for="priority-high" class="priority-option">
      <i class="fa-solid fa-circle" style="color: rgb(255, 138, 138);"></i>
      <span class="priority-label">High</span>
    </label>
    <div class="priority-glider"></div>
  </div>

  <!-- status radio group -->
  <div class="radio-for-card">
    <div class="status-radio-group">
      <input type="radio" name="status" id="glass-done" value="Done"/>
      <label for="glass-done">Done</label>
      <input type="radio" name="status" id="glass-in-progress" value="InProgress" checked/>
      <label for="glass-in-progress">Doing</label>
      <input type="radio" name="status" id="glass-hold" value="Hold"/>
      <label for="glass-hold">Hold</label>
      <div class="glass-glider"></div>
    </div>
    <div class="form-actions">
      <button class="done-btn">
        <i class="fa-solid fa-check"></i>
        <span>Done</span>
        <i class="fa-solid fa-circle-check"></i>
      </button>
      <button class="cancel-btn">
        <i class="fa-solid fa-times"></i>
        <span>Cancel</span>
      </button>
    </div>
  </div>
</div>`

}