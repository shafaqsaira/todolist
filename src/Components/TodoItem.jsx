import React from 'react';

export default function TodoItem({ todo, setTodos, setEditingId }) {
  function toggleComplete() {
    setTodos((prev) => prev.map((t) => (t.id === todo.id ? { ...t, completed: !t.completed } : t)));
  }

  function deleteTodo() {
    setTodos((prev) => prev.filter((t) => t.id !== todo.id));
  }

  function unmark() {
    setTodos((prev) => prev.map((t) => (t.id === todo.id ? { ...t, completed: false } : t)));
  }

  return (
    <article
      className={`flex items-center gap-3 p-3 rounded-2xl border ${todo.completed ? 'bg-green-50/60 border-green-100' : 'bg-white border-slate-100'} shadow-sm`}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={toggleComplete}
        className="w-5 h-5 rounded-md accent-indigo-600"
      />
      <div className="w-full flex flex-col">
        <div className="flex items-center justify-between">
          <div className={`text-sm font-medium ${todo.completed ? 'line-through text-slate-400' : 'text-slate-700'}`}>{todo.text}</div>
          <div className="text-xs text-slate-400">{new Date(todo.createdAt).toLocaleString()}</div>
        </div>
        <div className="flex gap-2 mt-2">
          <button onClick={() => setEditingId(todo.id)} className="text-sm px-2 py-1 rounded-md bg-indigo-50 border border-indigo-100 text-indigo-700">Edit</button>
          <button onClick={deleteTodo} className="text-sm px-2 py-1 rounded-md bg-rose-50 border border-rose-100 text-rose-700">Delete</button>
          {todo.completed && (
            <button onClick={unmark} className="text-sm px-2 py-1 rounded-md bg-gray-50 border border-gray-100 text-gray-700">Unmark</button>
          )}
        </div>
      </div>
    </article>
  );
}