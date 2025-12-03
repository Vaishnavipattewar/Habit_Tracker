import React, { useEffect, useMemo, useState } from 'react';
import api from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';
import HabitForm from '../components/HabitForm.jsx';
import HabitList from '../components/HabitList.jsx';
import StatsCards from '../components/StatsCards.jsx';
import ChartsSection from '../components/ChartsSection.jsx';
import PointsPopup from '../components/PointsPopup.jsx';

const Dashboard = () => {
  const { user, setUser } = useAuth();
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [popup, setPopup] = useState(null);
  const [notificationsEnabled, setNotificationsEnabled] = useState(
    localStorage.getItem('habitNotifications') === 'on'
  );

  useEffect(() => {
    api
      .get('/habits')
      .then((res) => setHabits(res.data))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    localStorage.setItem('habitNotifications', notificationsEnabled ? 'on' : 'off');
  }, [notificationsEnabled]);

  const handleCreateHabit = async (payload) => {
    const res = await api.post('/habits', payload);
    setHabits((prev) => [res.data, ...prev]);
  };

  const handleUpdateHabit = async (id, updates) => {
    const res = await api.put(`/habits/${id}`, updates);
    setHabits((prev) => prev.map((h) => (h._id === id ? res.data : h)));
  };

  const handleDeleteHabit = async (id) => {
    await api.delete(`/habits/${id}`);
    setHabits((prev) => prev.filter((h) => h._id !== id));
  };

  const handleCompleteHabit = async (id) => {
    const res = await api.post(`/habits/${id}/complete`);
    const { habit, user: updatedUser } = res.data;
    setHabits((prev) => prev.map((h) => (h._id === id ? habit : h)));
    setUser(updatedUser);
    setPopup({
      points: habit.pointsPerCompletion,
      streak: habit.currentStreak,
      habitName: habit.name,
    });
    setTimeout(() => setPopup(null), 2000);
  };

  const totalPoints = useMemo(
    () => habits.reduce((sum, h) => sum + (h.totalPoints || 0), 0),
    [habits]
  );

  const activeHabits = habits.length;

  const incompleteToday = useMemo(() => {
    const today = new Date();
    return habits.filter((h) => {
      if (!h.lastCompletedAt) return true;
      const last = new Date(h.lastCompletedAt);
      return !(
        last.getFullYear() === today.getFullYear() &&
        last.getMonth() === today.getMonth() &&
        last.getDate() === today.getDate()
      );
    });
  }, [habits]);

  return (
    <div className="space-y-6">
      {notificationsEnabled && incompleteToday.length > 0 && (
        <div className="rounded-lg border border-amber-500/50 bg-amber-500/10 px-4 py-3 text-sm flex items-start justify-between gap-4">
          <div>
            <p className="font-medium">Daily reminder</p>
            <p className="text-amber-100/80">
              You still have {incompleteToday.length} incomplete habit
              {incompleteToday.length > 1 ? 's' : ''} today.
            </p>
          </div>
          <button
            onClick={() => setNotificationsEnabled(false)}
            className="text-xs text-amber-100 underline underline-offset-2"
          >
            Dismiss
          </button>
        </div>
      )}

      <StatsCards
        user={user}
        totalPoints={totalPoints}
        activeHabits={activeHabits}
        longestStreak={Math.max(...habits.map((h) => h.longestStreak || 0), 0)}
      />

      <div className="grid md:grid-cols-[2fr,3fr] gap-6 items-start">
        <div className="space-y-4">
          <HabitForm onCreate={handleCreateHabit} />
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-sm">Your habits</h2>
              <label className="flex items-center gap-2 text-xs text-slate-400">
                <input
                  type="checkbox"
                  checked={notificationsEnabled}
                  onChange={(e) => setNotificationsEnabled(e.target.checked)}
                  className="rounded border-slate-700 bg-slate-900 text-emerald-500 focus:ring-emerald-500"
                />
                Daily reminder
              </label>
            </div>
            <HabitList
              habits={habits}
              onUpdate={handleUpdateHabit}
              onDelete={handleDeleteHabit}
              onComplete={handleCompleteHabit}
            />
          </div>
        </div>
        <ChartsSection habits={habits} />
      </div>

      {popup && <PointsPopup {...popup} />}
    </div>
  );
};

export default Dashboard;
