export type Todo = {
  id: string;
  title: string;
  completed: boolean;
};

export type TodoFilter = "all" | "active" | "completed";

export function createTodo(title: string): Todo {
  const trimmed = title.trim();

  if (!trimmed) {
    throw new Error("Todo title is required");
  }

  return {
    id: crypto.randomUUID(),
    title: trimmed,
    completed: false,
  };
}

export function filterTodos(todos: Todo[], filter: TodoFilter): Todo[] {
  switch (filter) {
    case "active":
      return todos.filter((todo) => !todo.completed);
    case "completed":
      return todos.filter((todo) => todo.completed);
    default:
      return todos;
  }
}
