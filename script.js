const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');

// Ładowanie zadań z localStorage
function loadTodos() {
  const todos = JSON.parse(localStorage.getItem('todos')) || [];
  todos.forEach(todo => addTodoToDOM(todo.text, todo.completed));
}

// Zapisywanie zadań do localStorage
function saveTodos() {
  const todos = [];
  document.querySelectorAll('#todo-list li').forEach(li => {
    todos.push({
      text: li.querySelector('span').textContent,
      completed: li.classList.contains('completed')
    });
  });
  localStorage.setItem('todos', JSON.stringify(todos));
}

// Dodawanie zadania do DOM
function addTodoToDOM(text, completed = false) {
  const li = document.createElement('li');
  if (completed) li.classList.add('completed');
  
  const span = document.createElement('span');
  span.textContent = text;
  span.addEventListener('click', () => {
    li.classList.toggle('completed');
    saveTodos();
  });

  const button = document.createElement('button');
  button.textContent = '🗑️';
  button.addEventListener('click', () => {
    li.remove();
    saveTodos();
  });

  li.appendChild(span);
  li.appendChild(button);
  list.appendChild(li);
}

// Obsługa formularza
form.addEventListener('submit', e => {
  e.preventDefault();
  const text = input.value.trim();
  if (text) {
    addTodoToDOM(text);
    saveTodos();
    input.value = '';
    input.focus();
  }
});

// Inicjalizacja
loadTodos();