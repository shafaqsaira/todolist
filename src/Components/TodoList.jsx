import React from 'react';
import TodoItem from './TodoItem';

export default function TodoList({ todos, setTodos, setEditingId }) {
  if (todos.length === 0) {
    return <div className="text-center py-10 text-slate-400">No tasks found — add your first task ✨</div>;
  }

  return (
    <div className="space-y-3">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          setTodos={setTodos}
          setEditingId={setEditingId}
        />
      ))}
    </div>
  );
}
