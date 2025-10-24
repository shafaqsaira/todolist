import React, { useState, useMemo } from 'react';
import TodoInput from './Components/TodoInput';
import TodoList from './Components/TodoList';
import Filters from './Components/Filters';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');

  // ✅ Add Todo Function
  const addTodo = (text) => {
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
  };

  // ✅ Update Todo Function
  const updateTodo = (id, newText) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
    setEditingId(null);
  };

  const filtered = useMemo(() => {
    let arr = todos;
    if (filter === 'active') arr = arr.filter((t) => !t.completed);
    if (filter === 'completed') arr = arr.filter((t) => t.completed);
    if (query.trim()) arr = arr.filter((t) => t.text.toLowerCase().includes(query.trim().toLowerCase()));
    return arr;
  }, [todos, filter, query]);

  function deleteAll() {
    if (!todos.length) return;
    const ok = confirm('Are you sure you want to delete ALL tasks?');
    if (ok) setTodos([]);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-800 to-indigo-50 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-gray-100 p-6">
        <header className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-extrabold text-slate-700 italic">Beautiful Todo App</h1>
          <button onClick={deleteAll} className="px-3 py-1 rounded-md  hover:bg-green-400 bg-green-300 border border-emerald-200 text-black shadow-sm">Delete All</button>
        </header>

        {/* ✅ Correct Props Pass */}
        <TodoInput
          addTodo={addTodo}
          updateTodo={updateTodo}
          editingId={editingId}
          setEditingId={setEditingId}
          todos={todos}
        />

        <Filters filter={filter} setFilter={setFilter} query={query} setQuery={setQuery} todos={todos} />
        <TodoList todos={filtered} setTodos={setTodos} setEditingId={setEditingId} />
      </div>
    </div>
  );
}
