const todoForm = document.getElementById("todoForm");
const agendaInput = document.getElementById("agendaInput");
const dateInput = document.getElementById("dateInput");
const todoBody = document.getElementById("todoBody");
const taskCount = document.getElementById("taskCount");
const resetBtn = document.getElementById("resetBtn");
const filterBtn = document.getElementById("filterBtn");

let todos = [];

// Render table
function renderTable(data = todos) {
  todoBody.innerHTML = "";
  data.forEach((todo, index) => {
    const originalIndex = todos.indexOf(todo);
    const row = document.createElement("tr");
    row.className = "hover:bg-blue-50";
    row.innerHTML = `
      <td class="p-2 border-b border-blue-300">${index + 1}</td>
      <td class="p-2 border-b border-blue-300 ${todo.done ? "line-through text-gray-500" : ""}">
        ${todo.agenda}
      </td>
      <td class="p-2 border-b border-blue-300">${todo.date}</td>
      <td class="p-2 border-b border-blue-300 text-center">
        <button onclick="markDone(${originalIndex})" class="bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded mr-1">Selesai</button>
        <button onclick="deleteTask(${originalIndex})" class="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded">Hapus</button>
      </td>
    `;
    todoBody.appendChild(row);
  });
  taskCount.textContent = data.length;
}

// Tambah task
todoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const agenda = agendaInput.value.trim();
  const date = dateInput.value;
  if (agenda === "" || date === "") {
    alert("Mohon isi agenda dan tanggal!");
    return;
  }
  todos.push({ agenda, date, done: false });
  agendaInput.value = "";
  dateInput.value = "";
  renderTable();
});

// Tandai selesai
window.markDone = function(index) {
  if (todos[index]) {
    todos[index].done = !todos[index].done;
    renderTable();
  }
}

// Hapus task
window.deleteTask = function(index) {
  if (todos[index]) {
    todos.splice(index, 1);
    renderTable();
  }
}


if(resetBtn.addEventListener("click", () =>{
  todos = [];
    renderTable();
}))
// Filter task
if(filterBtn.addEventListener("click", () => {
  const filterDate = dateInput.value;
  if (filterDate === "") {
    renderTable();
  } else {
    const filteredTodos = todos.filter(todo => todo.date === filterDate);
    renderTable(filteredTodos);
  }
}));

// Awal render
renderTable();
