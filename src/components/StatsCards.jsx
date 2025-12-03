import React from 'react';

const StatCard = ({ label, value, hint }) => (
  <div className="rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3">
    <p className="text-xs text-slate-400">{label}</p>
    <p className="text-xl font-semibold mt-1">{value}</p>
    {hint && <p className="text-[11px] text-slate-500 mt-1">{hint}</p>}
  </div>
);

const StatsCards = ({ user, totalPoints, activeHabits, longestStreak }) => {
  const badges = user?.badges || [];

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <StatCard label="Level" value={user?.level ?? 1} hint="Level up every 100 points." />
      <StatCard label="Total points" value={totalPoints ?? user?.totalPoints ?? 0} />
      <StatCard label="Active habits" value={activeHabits} />
      <StatCard label="Longest streak" value={`${longestStreak} days`} />

      <div className="sm:col-span-2 lg:col-span-4 rounded-xl border border-violet-700/60 bg-violet-900/20 px-4 py-3 flex flex-wrap gap-2 items-center">
        <p className="text-xs font-medium text-violet-100">Badges</p>
        {badges.length ? (
          badges.map((badge) => (
            <span
              key={badge}
              className="text-[11px] px-2 py-1 rounded-full bg-violet-600/40 border border-violet-400/60"
            >
              {badge}
            </span>
          ))
        ) : (
          <p className="text-[11px] text-violet-100/80">Earn your first badge by building a streak.</p>
        )}
      </div>
    </div>
  );
};

export default StatsCards;
