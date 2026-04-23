import "./styles.css";
import { createTodo, filterTodos, type Todo, type TodoFilter } from "./todo";

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("App root not found");
}

const state = {
  todos: [
    createTodo("Ship the app"),
    createTodo("Write tests"),
  ] as Todo[],
  filter: "all" as TodoFilter,
};

app.innerHTML = `
  <main class="app-shell">
    <section class="hero">
      <p class="eyebrow">TypeScript Todo</p>
      <h1>Stay on top of the small stuff.</h1>
      <p class="subtitle">A focused todo app with filtering, completion toggles, and delete actions.</p>
    </section>
    <section class="card" aria-label="Todo app">
      <form class="composer" id="todo-form">
        <input id="todo-input" name="todo" placeholder="Add a new task" autocomplete="off" />
        <button type="submit">Add</button>
      </form>
      <div class="filters" role="toolbar" aria-label="Todo filters">
        <button type="button" data-filter="all" aria-pressed="true">All</button>
        <button type="button" data-filter="active" aria-pressed="false">Active</button>
        <button type="button" data-filter="completed" aria-pressed="false">Completed</button>
      </div>
      <div id="summary" class="subtitle"></div>
      <ul class="todo-list" id="todo-list"></ul>
    </section>
  </main>
`;

const form = document.querySelector<HTMLFormElement>("#todo-form")!;
const input = document.querySelector<HTMLInputElement>("#todo-input")!;
const list = document.querySelector<HTMLUListElement>("#todo-list")!;
const summary = document.querySelector<HTMLDivElement>("#summary")!;
const filterButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-filter]"));

function render() {
  const visibleTodos = filterTodos(state.todos, state.filter);
  summary.textContent = `${state.todos.length} total, ${state.todos.filter((todo) => !todo.completed).length} active`;

  list.innerHTML = "";

  if (visibleTodos.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "Nothing to show here.";
    list.append(empty);
    return;
  }

  for (const todo of visibleTodos) {
    const li = document.createElement("li");
    li.className = "todo";
    li.dataset.complete = String(todo.completed);

    const label = document.createElement("label");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", () => {
      todo.completed = checkbox.checked;
      render();
    });

    const title = document.createElement("span");
    title.className = "title";
    title.textContent = todo.title;

    label.append(checkbox, title);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "danger";
    remove.textContent = "Delete";
    remove.addEventListener("click", () => {
      state.todos = state.todos.filter((item) => item.id !== todo.id);
      render();
    });

    li.append(label, remove);
    list.append(li);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = input.value;
  state.todos = [createTodo(title), ...state.todos];
  input.value = "";
  render();
});

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    state.filter = button.dataset.filter as TodoFilter;
    for (const item of filterButtons) {
      item.setAttribute("aria-pressed", String(item === button));
    }
    render();
  });
}

render();
