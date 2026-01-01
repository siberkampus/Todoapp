let newId = parseInt(localStorage.getItem("todoIdCounter")) || 0;
let todos = JSON.parse(localStorage.getItem("todos")) || [];

RenderTodos()
function OpenPopup() {
    document.getElementById("taskname").value = "";
    document.getElementById("popup").style.display = "block"
}
function ClosePopup() {
    document.getElementById("taskname").value = "";
    document.getElementById("popup").style.display = "none";
}
function AddTask() {
    let taskname = document.getElementById("taskname").value;
    if (taskname.trim() === "") {
        alert("Task Name cannot be empty");
        return;
    }
    const newTodo = {
        id: newId + 1,
        taskname: taskname,
        status: "In Progress"
    }
    newId++;
    todos.push(newTodo);
    SaveTodo();
    ClosePopup();
    RenderTodos()
}
function SaveTodo() {
    localStorage.setItem("todos", JSON.stringify(todos));
    localStorage.setItem("todoIdCounter", newId);

}
function RenderTodos() {
    const tableBody = document.getElementById("todoTableBody");
    tableBody.innerHTML = "";
    let statusClass = "";


    todos.forEach(element => {
        if (element.status === "In Progress") {
            statusClass = "status-progress";
        } else if (element.status === "Todo") {
            statusClass = "status-todo";
        } else if (element.status === "Complete") {
            statusClass = "status-complete";
        }
        tableBody.innerHTML += `
                  <tr>
                    <td>${element.id}</td>
                    <td>${element.taskname}</td>
                    <td><button  class="${statusClass}">${element.status}</button>  </td>
                    <td><button class="edit-button" onclick="editPopup(${element.id})"><i class="bi bi-pencil"></i>Edit</button></td>
                    <td><button class="remove-button" onclick="removeTodo(${element.id})"><i class="bi bi-trash"></i>Remove</button></td>
                </tr>
                    `
    });
}
function removeTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    localStorage.setItem("todos", JSON.stringify(todos));
    RenderTodos();
}
let currentEditId = null;
function editPopup(id) {
    let todo = todos.find(t => t.id === id);
    if (!todo) return;
    currentEditId = id;
    document.getElementById("editedtaskname").value = todo.taskname;
    document.getElementById("editPopup").style.display = "block";
}
function editTask() {
    let todo = todos.find(t => t.id === currentEditId);
    if (!todo) return;
    let newTaskName = document.getElementById("editedtaskname").value;
    let status = document.getElementById("status").value;
    if (newTaskName && newTaskName.trim() !== "") {
        todo.taskname = newTaskName;
        todo.status = status;
        SaveTodo();
        closeEditPopup();
        RenderTodos();
    }
}
function closeEditPopup() {
    document.getElementById("editPopup").style.display = "none";

}
document.getElementById("search").addEventListener("input", function () {
    if (this.value!==""){
            renderFilteredTodos(this.value);
    }
});
function filterTodos(status) {
    const tableBody = document.getElementById("todoTableBody");
    tableBody.innerHTML = "";
    let filteredTodos = todos;
    if (status !== "All") {
        filteredTodos = todos.filter(todo => todo.status === status);
    }
    filteredTodos.forEach(element => {
        if (element.status === "In Progress") {
            statusClass = "status-progress";
        } else if (element.status === "Todo") {
            statusClass = "status-todo";
        } else if (element.status === "Complete") {
            statusClass = "status-complete";
        }
        tableBody.innerHTML += `
                    <tr>
                    <td>${element.id}</td>
                    <td>${element.taskname}</td>
                    <td><button class="${statusClass}">${element.status}</button></td>
                    <td><button class="edit-button" onclick="editPopup(${element.id})"><i class="bi bi-pencil"></i>Edit</button></td>
                    <td><button class="remove-button" onclick="removeTodo(${element.id})"><i class="bi bi-trash"></i>Remove</button></td>
                </tr>
                `
    })
}


function renderFilteredTodos(searchText = "", status = "All") {
    const tableBody = document.getElementById("todoTableBody");
    tableBody.innerHTML = "";

    let filteredTodos = todos;

    if (status !== "All") {
        filteredTodos = filteredTodos.filter(todo => todo.status === status);
    }

    if (searchText) {
        filteredTodos = filteredTodos.filter(todo =>
            todo.taskname.toLowerCase().includes(searchText.toLowerCase())
        );
    }

    filteredTodos.forEach(element => {
        let statusClass = "";
        if (element.status === "In Progress") statusClass = "status-progress";
        else if (element.status === "Todo") statusClass = "status-todo";
        else if (element.status === "Complete") statusClass = "status-complete";

        tableBody.innerHTML += `
                    <tr>
                    <td>${element.id}</td>
                    <td>${element.taskname}</td>
                    <td><button class="${statusClass}">${element.status}</button></td>
                    <td><button class="edit-button" onclick="editPopup(${element.id})"><i class="bi bi-pencil"></i>Edit</button></td>
                    <td><button class="remove-button" onclick="removeTodo(${element.id})"><i class="bi bi-trash"></i>Remove</button></td>
                </tr>
                `;
    });
}

