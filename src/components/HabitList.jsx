import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const HabitItem = ({ habit, onUpdate, onDelete, onComplete }) => {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(habit.name);
  const [description, setDescription] = useState(habit.description || '');

  const handleSave = async () => {
    await onUpdate(habit._id, { name, description });
    setEditing(false);
  };

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2"
    >
      <div className="flex-1">
        {editing ? (
          <>
            <input
              className="w-full rounded-md bg-slate-800 border border-slate-700 px-2 py-1 text-xs mb-1"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <textarea
              className="w-full rounded-md bg-slate-800 border border-slate-700 px-2 py-1 text-xs"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
            />
          </>
        ) : (
          <>
            <p className="text-sm font-medium">{habit.name}</p>
            {habit.description && (
              <p className="text-xs text-slate-400 truncate max-w-xs">{habit.description}</p>
            )}
            <p className="mt-1 text-[11px] text-slate-500">
              Streak: <span className="text-emerald-400">{habit.currentStreak}</span> · Longest:{' '}
              <span className="text-emerald-400">{habit.longestStreak}</span> · Points:{' '}
              <span className="text-sky-400">{habit.totalPoints}</span>
            </p>
          </>
        )}
      </div>
      <div className="flex items-center gap-2 text-[11px]">
        {editing ? (
          <>
            <button
              onClick={handleSave}
              className="px-2 py-1 rounded bg-emerald-600 hover:bg-emerald-500"
            >
              Save
            </button>
            <button
              onClick={() => setEditing(false)}
              className="px-2 py-1 rounded border border-slate-600 hover:border-slate-300"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => onComplete(habit._id)}
              className="px-2 py-1 rounded bg-sky-600 hover:bg-sky-500"
            >
              Complete
            </button>
            <button
              onClick={() => setEditing(true)}
              className="px-2 py-1 rounded border border-slate-600 hover:border-slate-300"
            >
              Edit
            </button>
          </>
        )}
        <button
          onClick={() => onDelete(habit._id)}
          className="px-2 py-1 rounded bg-rose-600 hover:bg-rose-500"
        >
          Delete
        </button>
      </div>
    </motion.li>
  );
};

const HabitList = ({ habits, onUpdate, onDelete, onComplete }) => {
  if (!habits.length) {
    return <p className="text-xs text-slate-400">No habits yet. Create one to get started.</p>;
  }

  return (
    <ul className="space-y-2">
      <AnimatePresence initial={false}>
        {habits.map((habit) => (
          <HabitItem
            key={habit._id}
            habit={habit}
            onUpdate={onUpdate}
            onDelete={onDelete}
            onComplete={onComplete}
          />
        ))}
      </AnimatePresence>
    </ul>
  );
};

export default HabitList;
