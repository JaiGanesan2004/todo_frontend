// // Shared script for login, register, and todos pages
// const SERVER_URL = "http://localhost:8080";
// const token = localStorage.getItem("token");

// // Login page logic
// function login() {
//         const email = document.getElementById("email").value;
//     const password = document.getElementById("password").value;

//     fetch(`${SERVER_URL}/auth/login`,{
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json"
//         },
//         body: JSON.stringify({ email, password })
//     })
//     .then(respose => {
//         if(!respose.ok){
//             throw new Error(data.message || "Login failed!");
//         }
//         return response.json();
//     })
//     .then(data => {
//         localStorage.setItem("token", data.token);
//         window.location.href = "todos.html";
//     })
//     .catch(error => {
//         alert(error.message);
//     });

// }

// // Register page logic
// function register() {
//     const email = document.getElementById("email").value;
//     const password = document.getElementById("password").value;

//     fetch(`${SERVER_URL}/auth/register`,{
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json"
//         },
//         body: JSON.stringify({ email, password })
//     })
//     .then(respose => {
//         if(respose.ok){
//             alert("Registration successful! Please log in.");
//             window.location.href = "login.html";
//         }

//         else{
//             return resposese.JSON().then(data => {throw new Error(data.message || "Refistration failed!")});
//         }
//     }).catch(error => {
//         alert(error.message);
//     });
// }

// // Todos page logic
// function createTodoCard(todo) {
//     const card = document.createElement("div");
//     card.className = "todo-card";

//     const checkbox = document.createElement("input");
//     checkbox.type = "checkbox"
//     checkbox.checked = todo.isCompleted;
//     checkbox.addEventListener("change", function (){
//         const updatedTodo = {...todo, isCompleted: checkbox.checked}
//         updateTodoStatus(updatedTodo);
//     });

//     const span = document.createElement("span");
//     span.textContent = todo.title;

//     if(todo.isCompleted){
//         span.style.textDecoration = "line-through"; 
//         span.style.color = "gray";
//     }

//     const deleteBtn = document.creayeElement("button");
//     deleteBtn.textContent = "Delete";
//     deleteBtn.onclick = function () {deleteTodo(todo.id);};

//     card.appendChild(checkbox);
//     card.appendChild(span);
//     card.appendChild(deleteBtn);
//     return card;
// }

// function loadTodos() {
//     if(!token){
//         alert("Please login first!");
//         window.location.href="login.html";
//         return;
//     }

//     fetch(`${SERVER_URL}/todo`,{
//         method:"GET",
//         headers: {Authorization: `Bearer ${token}`
//     }
//     })
//     .then(respose => {
//         if(!respose.ok){
//             throw new Error(data.message || "Failed to load todos!");
//         }
//         return respose.json();
//     })
//     .then((todos) => {
//         const todoList = document.getElementById("todo-list");
//         todoList.innerHTML = "";

//         if(!todos || todos.length === 0){
//             todoList.innerHTML = `<p id="empty-message"> No Todos pageYOffset.Add one below!</p>`;
//         }
//         else{
//             todos.forEach(todo => {
//                 todoList.appendChild(createTodoCard(todo));                
//             });
//         }
//     })
//     .catch(error => {
//         document.getElementById("todo-list").innerHTML = `<p style="color:red" id="empty-message">Failed to load Todos!</p>`;
//     })
// }

// function addTodo() {
//     if(!todoText) return;

//     const input = document.getElementById("new-todo").value;
//     const todoText = input.value.trim();
//     fetch(`${SERVER_URL}/todo/create`,{
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`},
//             body: JSON.stringify({title: todoText, isCompleted: false})
//     })
//     .then(respose => {
//         if(!respose.ok){
//             throw new Error(data.message || "Failed to delete todo!");
//         }
//         return respose.json();
//     })
//     .then((newTodo) => {
//         input.value = "";
//         loadTodos();
// })
//     .catch(error => {
//         alert(error.message);
//     });

// }

// function updateTodoStatus(todo) {
//     fetch(`${SERVER_URL}/todo/create`,{
//         method: "PUT",
//         headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`
//         },
//         body: JSON.stringify(todo)
//     })
//     .then(respose => {
//         if(!respose.ok){
//             throw new Error(data.message || "Failed to update todo!");
//         }
//         return respose.json();
//     })
//     .then(() => loadTodos())
//     .catch(error => {
//         alert(error.message);
//     });

// }

// function deleteTodo(id) {
//     fetch(`${SERVER_URL}/todo/delete/${id}`,{
//         method: "DELETE",
//         headers: {Authorization: `Bearer ${token}`},

//     })
//     .then(respose => {
//         if(!respose.ok){
//             throw new Error(data.message || "Failed to delete todo!");
//         }
//         return respose.json();
//     })
//     .then(() => loadTodos())
//     .catch(error => {
//         alert(error.message);
//     });

// }

// // Page-specific initializations
// document.addEventListener("DOMContentLoaded", function () {
//     if (document.getElementById("todo-list")) {
//         loadTodos();
//     }
// });
const API_BASE_URL = "https://your-backend.onrender.com";


const SERVER_URL = "http://localhost:8080";
const token = localStorage.getItem("token");

// ---------- LOGIN ----------
function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    fetch(`${SERVER_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    })
        .then(response => {
            if (!response.ok) {
                return response.json().then(err => { throw new Error(err.message || "Login failed"); });
            }
            return response.json();
        })
        .then(data => {
            localStorage.setItem("token", data.token);
            window.location.href = "todos.html";
        })
        .catch(error => alert(error.message));
}

// ---------- REGISTER ----------
function register() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    fetch(`${SERVER_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    })
        .then(response => {
            if (!response.ok) {
                return response.json().then(err => { throw new Error(err.message || "Registration failed"); });
            }
            alert("Registration successful! Please log in.");
            window.location.href = "login.html";
        })
        .catch(error => alert(error.message));
}

// ---------- TODO CARD ----------
function createTodoCard(todo) {
    const card = document.createElement("div");
    card.className = "todo-card";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.isCompleted;
    checkbox.addEventListener("change", () => {
        updateTodoStatus({ ...todo, isCompleted: checkbox.checked });
    });

    const span = document.createElement("span");
    span.textContent = todo.title;

    if (todo.isCompleted) {
        span.style.textDecoration = "line-through";
        span.style.color = "gray";
    }

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => deleteTodo(todo.id);

    card.appendChild(checkbox);
    card.appendChild(span);
    card.appendChild(deleteBtn);
    return card;
}

// ---------- LOAD TODOS ----------
function loadTodos() {
    if (!token) {
        alert("Please login first!");
        window.location.href = "login.html";
        return;
    }

    fetch(`${SERVER_URL}/todo`, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` }
    })
        .then(response => {
            if (!response.ok) {
                return response.json().then(err => { throw new Error(err.message || "Failed to load todos"); });
            }
            return response.json();
        })
        .then(todos => {
            const todoList = document.getElementById("todo-list");
            todoList.innerHTML = "";

            if (!todos || todos.length === 0) {
                todoList.innerHTML = `<p id="empty-message">No todos yet. Add one below!</p>`;
            } else {
                todos.forEach(todo => todoList.appendChild(createTodoCard(todo)));
            }
        })
        .catch(() => {
            document.getElementById("todo-list").innerHTML =
                `<p style="color:red" id="empty-message">Failed to load todos!</p>`;
        });
}

// ---------- ADD TODO ----------
function addTodo() {
    const input = document.getElementById("new-todo");
    const todoText = input.value.trim();

    if (!todoText) return;

    fetch(`${SERVER_URL}/todo/create`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ title: todoText, isCompleted: false })
    })
        .then(response => {
            if (!response.ok) {
                return response.json().then(err => { throw new Error(err.message || "Failed to add todo"); });
            }
            return response.json();
        })
        .then(() => {
            input.value = "";
            loadTodos();
        })
        .catch(error => alert(error.message));
}

// ---------- UPDATE TODO ----------
function updateTodoStatus(todo) {
    fetch(`${SERVER_URL}/todo/update`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(todo)
    })
        .then(response => {
            if (!response.ok) {
                return response.json().then(err => { throw new Error(err.message || "Failed to update"); });
            }
            return response.json();
        })
        .then(() => loadTodos())
        .catch(error => alert(error.message));
}

// ---------- DELETE TODO ----------
function deleteTodo(id) {
    fetch(`${SERVER_URL}/todo/delete/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
    })
        .then(response => {
            if (!response.ok) {
                return response.text().then(err => { throw new Error(err || "Failed to delete"); });
            }
            return response.text();
        })
        .then(() => loadTodos())
        .catch(error => alert(error.message));
}

// ---------- ON PAGE LOAD ----------
document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("todo-list")) loadTodos();
});

