const todoInput = document.getElementById('todo-input');
const dateInput = document.getElementById('date-input');
const addBtn = document.getElementById('add-btn');
const filterBtn = document.getElementById('filter-btn');
const deleteAllBtn = document.getElementById('delete-all-btn');
const todoList = document.getElementById('todo-list');

let todos = [];

function renderTodos(filtered = false) {
  todoList.innerHTML = '';

  const data = filtered
    ? todos.filter(todo => !todo.completed)
    : todos;

  if (data.length === 0) {
    todoList.innerHTML = '<tr><td colspan="4">No task found</td></tr>';
    return;
  }

  data.forEach((todo, index) => {
    const row = document.createElement('tr');

    row.innerHTML = `
      <td>${todo.task}</td>
      <td>${todo.dueDate}</td>
      <td>${todo.completed ? 'Done' : 'Pending'}</td>
      <td>
        <button onclick="toggleStatus(${index})">✔</button>
        <button onclick="deleteTodo(${index})">🗑</button>
      </td>
    `;

    todoList.appendChild(row);
  });
}

function addTodo() {
  const task = todoInput.value.trim();
  const dueDate = dateInput.value;

  if (!task || !dueDate) {
    alert('Please fill in both fields!');
    return;
  }

  todos.push({ task, dueDate, completed: false });
  todoInput.value = '';
  dateInput.value = '';
  renderTodos();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

function deleteAll() {
  if (confirm('Are you sure you want to delete all tasks?')) {
    todos = [];
    renderTodos();
  }
}

function toggleStatus(index) {
  todos[index].completed = !todos[index].completed;
  renderTodos();
}

function filterTodos() {
  renderTodos(true);
}

addBtn.addEventListener('click', addTodo);
filterBtn.addEventListener('click', filterTodos);
deleteAllBtn.addEventListener('click', deleteAll);

renderTodos();
