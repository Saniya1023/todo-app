const input = document.querySelector("#todo-input");
const btn = document.querySelector("#btn");
const list = document.querySelector("#todo-list");

const saved = localStorage.getItem("key");
const todos = saved ? JSON.parse(saved) : [];

function saveTodos() {
  localStorage.setItem("key", JSON.stringify(todos));
}

function createTodoNode(todo, index) {
  const li = document.createElement("li");

  const textspan = document.createElement("span");
  textspan.textContent = todo.text;

  // const ele = `<li><span>${todo.text}</span></li>`;
  // list.insertAdjacentHTML("beforeend",ele);

  if (todo.completed) {
    textspan.style.textDecoration = "line-through";
  }

  // checkbox
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = !!todo.completed;

  checkbox.addEventListener("change", () => {
    todo.completed = checkbox.checked;
    textspan.style.textDecoration = todo.completed ? "line-through" : "";
    saveTodos();
  });

  //  EDIT
  const editBtn = document.createElement("button");
  editBtn.textContent = "edit";

  editBtn.addEventListener("click", () => {
    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.value = todo.text;

    // span → input
    li.replaceChild(editInput, textspan);
    editInput.focus();

    function save() {
      const newText = editInput.value.trim();

      if (newText !== "") {
        todo.text = newText;
        textspan.textContent = newText;
      }

      // input to  span conversion
      li.replaceChild(textspan, editInput);
      saveTodos();
    }

    // Enter to save
    editInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        save();
      }
    });

    // click outside → save
    editInput.addEventListener("blur", save);
  });

  // delete
  const delbtn = document.createElement("button");
  delbtn.textContent = "delete";

  delbtn.addEventListener("click", () => {
    todos.splice(index, 1);
    render();
    saveTodos();
  });

  li.appendChild(checkbox);
  li.appendChild(textspan);
  li.appendChild(editBtn);
  li.appendChild(delbtn);

  return li;
}

function render() {
  list.innerHTML = "";

  todos.forEach((todo, index) => {
    const node = createTodoNode(todo, index);
    list.appendChild(node);
  });
}

function addTodo() {
  const text = input.value.trim();
  if (!text) return;

  todos.push({ text: text, completed: false });

  input.value = "";
  render();
  saveTodos();
}

btn.addEventListener("click", addTodo);

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTodo();
  }
});

render();
