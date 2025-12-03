import React, { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

const COLORS = ['#34d399', '#38bdf8', '#f97316', '#a855f7'];

const ChartsSection = ({ habits }) => {
  const streakData = useMemo(() => {
    const entries = [];
    habits.forEach((habit) => {
      habit.history?.forEach((h) => {
        const date = new Date(h.date).toLocaleDateString();
        const key = `${habit._id}-${date}`;
        entries.push({ key, date, habit: habit.name, points: h.pointsEarned || 0 });
      });
    });
    return entries;
  }, [habits]);

  const pointsPerHabit = useMemo(
    () =>
      habits.map((h) => ({
        name: h.name,
        points: h.totalPoints || 0,
      })),
    [habits]
  );

  const completionFrequency = useMemo(() => {
    return habits.map((h) => ({ name: h.name, value: h.history?.length || 0 }));
  }, [habits]);

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-4">
      <h2 className="font-semibold text-sm mb-1">Progress charts</h2>
      <div className="space-y-4">
        <div className="h-40">
          <p className="text-xs text-slate-400 mb-1">Points earned over time</p>
          {streakData.length ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={streakData}>
                <XAxis dataKey="date" hide tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip contentStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="points" stroke="#34d399" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-[11px] text-slate-500">Complete habits to see your streak chart.</p>
          )}
        </div>

        <div className="h-40">
          <p className="text-xs text-slate-400 mb-1">Total points per habit</p>
          {pointsPerHabit.length ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pointsPerHabit}>
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip contentStyle={{ fontSize: 11 }} />
                <Bar dataKey="points" fill="#38bdf8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-[11px] text-slate-500">Add habits to see per-habit points.</p>
          )}
        </div>

        <div className="h-40">
          <p className="text-xs text-slate-400 mb-1">Completion frequency</p>
          {completionFrequency.length && completionFrequency.some((d) => d.value > 0) ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={completionFrequency}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={30}
                  outerRadius={50}
                  paddingAngle={3}
                >
                  {completionFrequency.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ fontSize: 11 }} />
                <Legend layout="vertical" align="right" verticalAlign="middle" wrapperStyle={{ fontSize: 10 }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-[11px] text-slate-500">Complete habits to see frequency breakdown.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChartsSection;
