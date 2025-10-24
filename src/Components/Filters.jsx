import React from 'react';

export default function Filters({ filter, setFilter, query, setQuery, todos }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
      <div className="flex gap-2 items-center">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1 rounded-lg text-sm ${filter === 'all' ? 'bg-green-300 text-black' : 'bg-white border'}`}
        >
          All
        </button>
        <button
          onClick={() => setFilter('active')}
          className={`px-3 py-1 rounded-lg text-sm ${filter === 'active' ? 'bg-green-300 text-black' : 'bg-white border'}`}
        >
          Active
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={`px-3 py-1 rounded-lg text-sm ${filter === 'completed' ? 'bg-green-300 text-black' : 'bg-white border'}`}
        >
          Completed
        </button>
      </div>

      <div className="flex gap-2 items-center w-full sm:w-auto">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search tasks..."
          className="px-3 py-2 rounded-lg border border-slate-500 focus:ring-1 focus:ring-indigo-200 flex-1"
        />
        <div className="text-sm text-slate-500 whitespace-nowrap">{todos.length} Tasks</div>
      </div>
    </div>
  );
}