import { describe, expect, it } from "vitest";
import { createTodo, filterTodos } from "../src/todo";

describe("createTodo", () => {
  it("trims the title and creates a todo", () => {
    const todo = createTodo("  Read docs  ");

    expect(todo.title).toBe("Read docs");
    expect(todo.completed).toBe(false);
    expect(todo.id).toBeTruthy();
  });

  it("rejects empty titles", () => {
    expect(() => createTodo("   ")).toThrow("Todo title is required");
  });
});

describe("filterTodos", () => {
  const todos = [
    { id: "1", title: "A", completed: false },
    { id: "2", title: "B", completed: true },
  ];

  it("returns active todos", () => {
    expect(filterTodos(todos, "active")).toEqual([todos[0]]);
  });

  it("returns completed todos", () => {
    expect(filterTodos(todos, "completed")).toEqual([todos[1]]);
  });
});
