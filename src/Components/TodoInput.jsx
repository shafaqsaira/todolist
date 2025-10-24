import React, { useState, useEffect } from 'react';

export default function TodoInput({ addTodo, updateTodo, editingId, setEditingId, todos }) {
  const [input, setInput] = useState('');

  useEffect(() => {
    if (editingId) {
      const editingTask = todos.find((todo) => todo.id === editingId);
      if (editingTask) {
        setInput(editingTask.text);
      }
    }
  }, [editingId, todos]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    if (editingId) {
      updateTodo(editingId, input);
      setEditingId(null); // ✅ Exit edit mode
    } else {
      addTodo(input);
    }
    setInput('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 mb-6">
      <input
        type="text"
        placeholder="Add your task here..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="flex-1 p-2 border border-slate-600 rounded-lg focus:outline-none focus:ring focus:ring-indigo-300"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-green-300 text-black'  rounded-lg hover:bg-green-400 transition"
      >
        {editingId ? 'Update' : 'Add'}
      </button>
    </form>
  );
}
